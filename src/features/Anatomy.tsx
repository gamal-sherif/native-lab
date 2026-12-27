import { lessonRoute } from "../content/v7/catalog";
import { useContext, useState } from "react";
import { Layers, MapPin } from "lucide-react";
import { references, refSlug } from "../content/reference";
import { Code } from "../simulations/Labs";
import { byId, modules } from "../content/catalog";
import { Language } from "../locales/Translation";
import { IphonePreview, type AnatomyCallbackEvent } from "./AnatomyPreview";
import { AnatomyIcon } from "./AnatomyPixel";
import {
  PropInspector,
  defaultPropValue,
  initialDraft,
  type PropDraft,
} from "./AnatomyInspector";
import { buildScreenCode } from "../engines/anatomyCode";
import { InlineCode } from "../components/InlineCode";

const COMPARISONS = [
  [
    "ScrollView",
    "FlatList",
    "Mounts all children; good for a small static form.",
    "Virtualized rows; better for long lists.",
  ],
  [
    "Button",
    "Pressable",
    "Platform-styled and simple to configure.",
    "Custom children, touch feedback and flexible layout.",
  ],
  [
    "Text",
    "TextInput",
    "Displays read-only text.",
    "Controlled editable value and change events.",
  ],
  [
    "ActivityIndicator",
    "RefreshControl",
    "Shows busy state anywhere.",
    "Connects refresh state to a scrollable list.",
  ],
  [
    "FlatList",
    "SectionList",
    "Single sequence and optional columns.",
    "Grouped data with section headers.",
  ],
  [
    "KeyboardAvoidingView",
    "SafeAreaView",
    "Moves content away from the on-screen keyboard.",
    "Pads content around notches, status bars and gestures.",
  ],
];

function componentEntries() {
  return references.map((item, i) => {
    const lesson = byId(item.lesson);
    const module = lesson
      ? modules.find((mod) => mod.id === lesson.moduleId)
      : undefined;
    return { item, i, lesson, module };
  });
}

export function Anatomy({
  id,
  compact = false,
}: {
  id?: string;
  compact?: boolean;
}) {
  const entries = componentEntries();
  const initialIndex = Math.max(
    0,
    references.findIndex((item) => refSlug(item.name) === id),
  );
  const [query, Q] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [index, I] = useState(initialIndex);
  const [field, F] = useState(0);
  const [draft, setDraft] = useState<PropDraft>(() =>
    initialDraft(references[initialIndex]),
  );
  const [previewKey, setPreviewKey] = useState(0);
  const [events, setEvents] = useState<AnatomyCallbackEvent[]>([]);
  const r = references[index];
  const meta = entries[index];
  const relatedLesson = meta.lesson;
  const relatedModule = meta.module;
  const f = r.props[field];
  const choice = draft[f.name] ?? defaultPropValue(f);
  const screenCode = buildScreenCode(r, draft, initialDraft(r));
  const lang = useContext(Language);
  const [comparison, C] = useState(0);

  const moduleOptions = modules
    .map((module) => ({
      module,
      count: entries.filter((entry) => entry.module?.id === module.id).length,
    }))
    .filter((option) => option.count > 0);
  const matchesQuery = (item: (typeof references)[number]) =>
    !query ||
    [item.name, item.purpose, ...item.props.map((prop) => prop.name)]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase());
  const visible = entries.filter(
    (entry) =>
      (moduleFilter === "all" || entry.module?.id === moduleFilter) &&
      matchesQuery(entry.item),
  );

  function updateProp(name: string, next: string) {
    setDraft((prev) => ({ ...prev, [name]: next }));
  }
  function resetProps() {
    setDraft(initialDraft(r));
    setEvents([]);
  }
  function resetPreview() {
    setPreviewKey((value) => value + 1);
    setEvents([]);
  }
  function choose(i: number) {
    I(i);
    F(0);
    setDraft(initialDraft(references[i]));
    setEvents([]);
    setPreviewKey((value) => value + 1);
  }
  function pickModule(moduleId: string) {
    setModuleFilter(moduleId);
    const current = entries[index];
    if (moduleId === "all" || current.module?.id === moduleId) return;
    const first =
      entries.find(
        (entry) => entry.module?.id === moduleId && matchesQuery(entry.item),
      ) ?? entries.find((entry) => entry.module?.id === moduleId);
    if (first) choose(first.i);
  }

  return (
    <div className="stack anatomy">
      <div className="panel padded stack anatomyToolbar">
        <div className="flex wrap anatomyToolbarTop">
          {!compact && (
            <input
              type="search"
              aria-label="Find component"
              placeholder="Find a component, module or property"
              value={query}
              onChange={(e) => Q(e.target.value)}
            />
          )}
          <small className="anatomyShowing" role="status">
            Showing {visible.length} of {references.length} components
            {moduleFilter !== "all"
              ? " · " +
                (moduleOptions.find(
                  (option) => option.module.id === moduleFilter,
                )?.module.title ?? moduleFilter)
              : ""}
            {query ? " · matching “" + query.trim() + "”" : ""}
          </small>
        </div>
        <div
          className="flex wrap anatomyModuleFilters"
          role="group"
          aria-label="Filter components by module"
        >
          <button
            type="button"
            className={moduleFilter === "all" ? "selected" : "sub"}
            aria-pressed={moduleFilter === "all"}
            onClick={() => pickModule("all")}
          >
            All modules <small>{references.length}</small>
          </button>
          {moduleOptions.map(({ module, count }) => (
            <button
              key={module.id}
              type="button"
              className={moduleFilter === module.id ? "selected" : "sub"}
              aria-pressed={moduleFilter === module.id}
              onClick={() => pickModule(module.id)}
            >
              {module.title} <small>{count}</small>
            </button>
          ))}
        </div>
        <div className="flex wrap anatomyTabs">
          {visible.map(({ item, i }) => (
            <button
              key={item.name}
              aria-pressed={index === i}
              className={"anatomyTab" + (index === i ? " selected" : " sub")}
              onClick={() => choose(i)}
            >
              <AnatomyIcon name={item.name} size={18} />
              <span>
                <InlineCode text={item.name} />
              </span>
            </button>
          ))}
          {!visible.length && (
            <small className="anatomyNoMatches">
              No components match this module and search.
            </small>
          )}
        </div>
      </div>

      <div className="panel anatomyWorkbench">
        <section className="stack anatomyLeft">
          <div className="anatomyComponentHead">
            <div className="flex wrap anatomyTitle">
              <AnatomyIcon name={r.name} size={24} />
              <h2>
                <InlineCode text={r.name} />
              </h2>
              {relatedModule && (
                <span className="anatomyModulePill">
                  <Layers size={13} aria-hidden="true" />
                  {relatedModule.phaseTitle} · {relatedModule.title}
                </span>
              )}
            </div>
            <p
              lang={lang === "ar" ? "ar" : "en"}
              dir={lang === "ar" ? "rtl" : "ltr"}
            >
              {lang === "ar" ? r.ar : <InlineCode text={r.purpose} />}
            </p>
            {relatedLesson && relatedModule && (
              <div className="flex wrap anatomyV7Links">
                <a className="sub" href={"#path/" + relatedModule.id}>
                  <Layers size={14} aria-hidden="true" /> Module{" "}
                  {relatedModule.number} · {relatedModule.title}
                </a>
                <a
                  className="sub"
                  href={"#roadmap/" + lessonRoute(relatedLesson.id)}
                >
                  <MapPin size={14} aria-hidden="true" /> Roadmap node
                </a>
              </div>
            )}
          </div>

          <div className="anatomySelectedCard" aria-live="polite">
            <div className="flex wrap anatomySelectedHead">
              <h3>
                <InlineCode text={f.name} />
              </h3>
              {f.native && <span className="tag">Native behavior</span>}
              <span className="anatomyTypePill">
                Type <code className="inlineCode">{f.type}</code>
              </span>
              <span className="anatomyTypePill">
                Default <code className="inlineCode">{f.fallback}</code>
              </span>
            </div>
            <p>
              <InlineCode text={f.detail} />
            </p>
          </div>

          <section
            className="stack anatomyInspector"
            aria-label="Interactive properties inspector"
          >
            <div className="flex wrap anatomyInspectorHead">
              <div className="grow">
                <strong>Properties</strong>
                <small>
                  {r.props.length} props · edit any value and the preview,
                  screen code and callback log update live.
                </small>
              </div>
              <button type="button" className="sub" onClick={resetProps}>
                Reset props
              </button>
              <button type="button" className="sub" onClick={resetPreview}>
                Reset preview
              </button>
            </div>
            <PropInspector
              reference={r}
              draft={draft}
              selected={f.name}
              onSelect={(name) => {
                const next = r.props.findIndex((prop) => prop.name === name);
                if (next >= 0) F(next);
              }}
              onChange={updateProp}
            />
          </section>

          <div className="anatomyLinks flex wrap">
            <small>Related lesson</small>
            {relatedLesson && (
              <a
                className="link"
                href={"#lesson/" + lessonRoute(relatedLesson.id)}
              >
                <InlineCode text={relatedLesson.name} />
              </a>
            )}
            {relatedModule && (
              <a className="link" href={"#path/" + relatedModule.id}>
                {relatedModule.title} syllabus
              </a>
            )}
            <a
              href={"https://reactnative.dev/docs/" + r.name.toLowerCase()}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              React Native reference
            </a>
          </div>
        </section>

        <aside
          className="stack anatomyRight"
          aria-label="Live preview and screen code"
        >
          <div className="anatomyPreviewBlock">
            <div className="flex wrap anatomyPreviewHead">
              <small className="anatomyTryLabel">Live iPhone preview</small>
              <small className="anatomyPreviewState">
                {r.name} · {f.name}: {choice}
              </small>
            </div>
            <IphonePreview
              key={r.name + ":" + previewKey}
              reference={r}
              property={f}
              value={choice}
              draft={draft}
              onEvent={(event) =>
                setEvents((prev) => [event, ...prev].slice(0, 8))
              }
            />
          </div>

          <div className="anatomyCodeBlock stack">
            <Code code={screenCode} label="Screen code · TSX" />
            <small className="anatomyNote">
              Preview is an iPhone-style illustration rendered in the browser.
              The screen code reflects your current props; callbacks, imports
              and other required props belong in the related lessons.
            </small>
          </div>

          <div className="anatomyEventLog" role="status" aria-live="polite">
            <div className="flex wrap">
              <strong className="grow">Callback events</strong>
              <small>{events.length ? events.length + " recent" : ""}</small>
              <button
                type="button"
                className="sub"
                disabled={!events.length}
                onClick={() => setEvents([])}
              >
                Clear
              </button>
            </div>
            {events.length ? (
              <ul>
                {events.map((event, i) => (
                  <li key={i}>
                    <code>{event.name}</code>
                    <span>{event.detail}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <small>
                Tap buttons, type in inputs or toggle switches inside the iPhone
                preview to see callback events here.
              </small>
            )}
          </div>
        </aside>
      </div>

      <section
        className="panel padded stack anatomyPropTable"
        aria-label={`${r.name} props quick reference`}
      >
        <div className="flex wrap">
          <div className="grow">
            <h2>Props at a glance</h2>
            <small>
              Every {r.name} property in this reference. Select a prop to edit
              it in the inspector above.
            </small>
          </div>
          <small>{r.props.length} props</small>
        </div>
        <div className="anatomyTableScroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {r.props.map((prop, i) => (
                <tr key={prop.name} className={i === field ? "selected" : ""}>
                  <td>
                    <button
                      type="button"
                      className="link"
                      aria-label={"Select " + prop.name + " in inspector"}
                      aria-pressed={i === field}
                      onClick={() => F(i)}
                    >
                      <InlineCode text={prop.name} />
                    </button>
                  </td>
                  <td>
                    <code className="inlineCode">{prop.type}</code>
                  </td>
                  <td>
                    <code className="inlineCode">{prop.fallback}</code>
                  </td>
                  <td>
                    <InlineCode text={prop.detail} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="panel padded stack anatomyComparePanel">
        <h2>Component comparison</h2>
        <label>
          Compare
          <select value={comparison} onChange={(e) => C(+e.target.value)}>
            {COMPARISONS.map((x, j) => (
              <option value={j} key={j}>
                {x[0]} vs {x[1]}
              </option>
            ))}
          </select>
        </label>
        <div className="cards pair">
          {[0, 1].map((j) => (
            <div className="contrast stack" key={j}>
              <strong>{COMPARISONS[comparison][j]}</strong>
              <p>
                <InlineCode text={COMPARISONS[comparison][j + 2]} />
              </p>
              <a
                className="link"
                href={"#anatomy/" + refSlug(COMPARISONS[comparison][j])}
              >
                Inspect component
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
