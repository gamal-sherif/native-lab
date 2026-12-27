import type { Prop, Reference } from "../content/reference";
import { InlineCode } from "../components/InlineCode";

export type PropDraft = Record<string, string>;

const PLACEHOLDER_VALUES = new Set([
  "unset",
  "required",
  "platform default",
  "platform dependent",
  "derived",
  "device dependent",
  "undocumented",
]);

export function defaultPropValue(p: Prop) {
  if (p.values?.length) {
    if (
      p.native &&
      p.fallback &&
      !PLACEHOLDER_VALUES.has(p.fallback) &&
      p.fallback !== "required"
    ) {
      return p.fallback;
    }
    if (!p.native) return p.values[0];
    const fallback = p.fallback;
    if (fallback && !PLACEHOLDER_VALUES.has(fallback) && p.values.includes(fallback))
      return fallback;
    return p.values[0];
  }
  if (p.type.includes("boolean")) return p.fallback === "true" ? "true" : "false";
  if (p.type.includes("number")) {
    return /^-?\d+(\.\d+)?$/.test(p.fallback)
      ? p.fallback
      : p.name === "keyboardVerticalOffset"
        ? "0"
        : "1";
  }
  if (p.type.includes("string")) {
    return PLACEHOLDER_VALUES.has(p.fallback) ? "" : p.fallback;
  }
  return p.fallback;
}

export function initialDraft(reference: Reference): PropDraft {
  return Object.fromEntries(
    reference.props.map((prop) => [prop.name, defaultPropValue(prop)]),
  );
}

export function isEventProp(p: Prop) {
  return /^on[A-Z]/.test(p.name) || p.type.includes("=>");
}

function isBooleanProp(p: Prop) {
  return (
    p.type.includes("boolean") ||
    (p.values?.length === 2 &&
      p.values.includes("true") &&
      p.values.includes("false"))
  );
}

type ControlKind = "toggle" | "select" | "number" | "color" | "text" | "event" | "readonly";

function controlKind(p: Prop): ControlKind {
  if (isEventProp(p)) return "event";
  if (isBooleanProp(p)) return "toggle";
  if (p.values?.length) return "select";
  if (
    p.name === "style" ||
    p.name === "source" ||
    p.name === "data" ||
    p.name === "sections" ||
    p.type.includes("StyleProp") ||
    p.type.includes("ArrayLike") ||
    p.type.includes("ImageSource") ||
    p.type.includes("component") ||
    p.type.includes("<T>")
  )
    return "readonly";
  if (p.type.includes("number")) return "number";
  if (p.type.toLowerCase().includes("color")) return "color";
  if (p.type.includes("string")) return "text";
  return "readonly";
}

function propValueCode(raw: string, prop: Prop) {
  if (
    prop.values?.every((x) => /^-?\d+(\.\d+)?$/.test(x)) &&
    !prop.type.includes("string")
  )
    return "{" + raw + "}";
  if (raw === "true" || raw === "false") return "{" + raw + "}";
  if (
    prop.type.includes("boolean") ||
    prop.type.includes("number") ||
    prop.name === "style"
  ) {
    if (/^-?\d+(\.\d+)?$/.test(raw)) return "{" + raw + "}";
    if (raw === "true" || raw === "false") return "{" + raw + "}";
  }
  return JSON.stringify(raw);
}

export function buildCompositeSnippet(
  reference: Reference,
  draft: PropDraft,
) {
  const changed = reference.props.filter(
    (prop) =>
      prop.name in draft &&
      draft[prop.name] !== defaultPropValue(prop) &&
      !isEventProp(prop),
  );
  const lines = changed.map((prop) => {
    const raw = draft[prop.name];
    if (
      prop.type.includes("boolean") ||
      prop.name === "numberOfLines" ||
      prop.name === "maxLength" ||
      prop.name === "numColumns" ||
      prop.name === "fontSize" ||
      prop.name === "activeOpacity"
    ) {
      return `${prop.name}={${raw}}`;
    }
    return `${prop.name}=${propValueCode(raw, prop)}`;
  });
  if (reference.name === "Button") {
    if (!changed.some((p) => p.name === "title"))
      lines.unshift('title="Continue"');
    if (!changed.some((p) => p.name === "disabled"))
      lines.push("onPress={handlePress}");
  }
  if (reference.name === "Switch") {
    if (!changed.some((p) => p.name === "value"))
      lines.unshift("value={enabled}");
    if (!changed.some((p) => p.name === "onValueChange"))
      lines.push("onValueChange={setEnabled}");
  }
  const attrs = lines.length
    ? "\n" + lines.map((line) => `  ${line}`).join("\n")
    : "";
  const content =
    reference.name === "View"
      ? "<Text>First</Text><Text>Second</Text>"
      : reference.name === "Text"
        ? "Hello Native Lab"
        : ["Pressable", "TouchableOpacity"].includes(reference.name)
          ? "<Text>Continue</Text>"
          : null;
  if (content !== null) {
    return `<${reference.name}${attrs}>\n  ${content}\n</${reference.name}>`;
  }
  return `<${reference.name}${attrs} />`;
}

function PropRow({
  prop,
  value,
  selected,
  onSelect,
  onChange,
}: {
  prop: Prop;
  value: string;
  selected: boolean;
  onSelect: () => void;
  onChange: (value: string) => void;
}) {
  const kind = controlKind(prop);
  const label = `Inspector ${prop.name}`;
  return (
    <div
      className={
        "propInspectorRow" +
        (selected ? " selected" : "") +
        (kind === "readonly" || kind === "event" ? " passive" : "")
      }
      data-selected={selected ? "true" : undefined}
      onClick={onSelect}
    >
      <div className="propInspectorTitle">
        <button
          type="button"
          className="propInspectorName"
          aria-pressed={selected}
          onClick={onSelect}
          title={prop.detail}
        >
          <InlineCode text={prop.name} />
        </button>
        <small>{prop.type}</small>
      </div>
      <div className="propInspectorControl">
        {kind === "toggle" && (
          <button
            type="button"
            role="switch"
            aria-checked={value === "true"}
            aria-label={label}
            className={"propToggle" + (value === "true" ? " on" : "")}
            onClick={() => onChange(value === "true" ? "false" : "true")}
          >
            <span />
          </button>
        )}
        {kind === "select" && (
          <select
            aria-label={label}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          >
            {(prop.values ?? []).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        )}
        {kind === "number" && (
          <input
            type="number"
            aria-label={label}
            value={Number.isFinite(Number(value)) ? value : "0"}
            step={prop.name === "activeOpacity" ? "0.05" : "1"}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        {kind === "color" && (
          <div className="propColorControl">
            <input
              type="color"
              aria-label={`${label} picker`}
              value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#6844d8"}
              onChange={(e) => onChange(e.target.value)}
            />
            <input
              type="text"
              aria-label={label}
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
        )}
        {kind === "text" && (
          <input
            type="text"
            aria-label={label}
            value={value}
            maxLength={120}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        {kind === "event" && (
          <small className="propPassiveText">
            Fires in the iPhone preview — check the event log.
          </small>
        )}
        {kind === "readonly" && (
          <small className="propPassiveText">
            {prop.name === "style"
              ? "Style object — preview uses a built-in layout."
              : `Preview-managed · ${prop.fallback}`}
          </small>
        )}
      </div>
    </div>
  );
}

export function PropInspector({
  reference,
  draft,
  selected,
  onSelect,
  onChange,
}: {
  reference: Reference;
  draft: PropDraft;
  selected: string;
  onSelect: (name: string) => void;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div className="propInspector">
      {reference.props.map((prop) => (
        <PropRow
          key={prop.name}
          prop={prop}
          value={draft[prop.name] ?? defaultPropValue(prop)}
          selected={selected === prop.name}
          onSelect={() => onSelect(prop.name)}
          onChange={(value) => onChange(prop.name, value)}
        />
      ))}
    </div>
  );
}
