import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import {
  applyCompletion,
  getCompletions,
  type CompletionItem,
} from "../engines/codeIntel";

const KIND_LETTER: Record<CompletionItem["kind"], string> = {
  component: "C",
  hook: "H",
  prop: "P",
  style: "P",
  value: "V",
  keyword: "K",
  snippet: "S",
  variable: "X",
};

type PopupPosition = { left: number; top: number; width: number };

function copyTextareaStyles(source: HTMLTextAreaElement, mirror: HTMLDivElement) {
  const cs = getComputedStyle(source);
  const props = [
    "boxSizing",
    "width",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "borderTopWidth",
    "borderRightWidth",
    "borderBottomWidth",
    "borderLeftWidth",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "lineHeight",
    "letterSpacing",
    "tabSize",
    "whiteSpace",
    "overflowWrap",
    "wordBreak",
  ] as const;
  for (const prop of props) {
    mirror.style[prop] = cs[prop];
  }
  mirror.style.whiteSpace = "pre-wrap";
  mirror.style.overflowWrap = "break-word";
  mirror.style.wordBreak = "break-word";
}

function caretPosition(textarea: HTMLTextAreaElement, position: number): PopupPosition {
  const mirror = document.createElement("div");
  mirror.setAttribute("aria-hidden", "true");
  mirror.style.position = "fixed";
  mirror.style.left = "-9999px";
  mirror.style.top = "0";
  mirror.style.visibility = "hidden";
  mirror.style.height = "auto";
  mirror.style.pointerEvents = "none";
  copyTextareaStyles(textarea, mirror);
  const text = textarea.value.slice(0, position);
  mirror.textContent = text;
  const marker = document.createElement("span");
  marker.textContent = "\u200b";
  mirror.appendChild(marker);
  document.body.appendChild(mirror);
  const mirrorRect = mirror.getBoundingClientRect();
  const markerRect = marker.getBoundingClientRect();
  document.body.removeChild(mirror);
  const rect = textarea.getBoundingClientRect();
  const lineHeight =
    Number.parseFloat(getComputedStyle(textarea).lineHeight) ||
    Number.parseFloat(getComputedStyle(textarea).fontSize) * 1.5 ||
    20;
  const relativeTop = markerRect.top - mirrorRect.top;
  const relativeLeft = markerRect.left - mirrorRect.left;
  const viewportWidth = window.innerWidth || 1024;
  const viewportHeight = window.innerHeight || 768;
  const width = Math.min(390, viewportWidth - 16);
  let left = rect.left + relativeLeft - textarea.scrollLeft;
  let top = rect.top + relativeTop - textarea.scrollTop + lineHeight + 4;
  left = Math.max(8, Math.min(left, viewportWidth - width - 8));
  if (top + 230 > viewportHeight) {
    top = Math.max(8, rect.top + relativeTop - textarea.scrollTop - 220);
  }
  return { left, top, width };
}

export function CodeEditor({
  value,
  onChange,
  label,
  disabled = false,
  placeholder,
  spellCheck = false,
  onFormat,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  disabled?: boolean;
  placeholder?: string;
  spellCheck?: boolean;
  onFormat?: () => void;
  className?: string;
}) {
  const listId = useId().replace(/:/g, "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const [items, setItems] = useState<CompletionItem[]>([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<PopupPosition | null>(null);

  useEffect(() => {
    if (pendingCaret.current !== null && textareaRef.current) {
      const pos = pendingCaret.current;
      pendingCaret.current = null;
      textareaRef.current.setSelectionRange(pos, pos);
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [value]);

  function closeSuggestions() {
    setOpen(false);
    setItems([]);
  }

  function updateSuggestions(nextValue: string, cursor: number, explicit = false) {
    if (disabled) return;
    const result = getCompletions(nextValue, cursor, explicit);
    if (!result.items.length) {
      setOpen(false);
      setItems([]);
      return;
    }
    const textarea = textareaRef.current;
    setItems(result.items);
    setActive(0);
    setOpen(true);
    if (textarea) setPosition(caretPosition(textarea, cursor));
  }

  function accept(item: CompletionItem) {
    const textarea = textareaRef.current;
    const cursor = textarea?.selectionStart ?? value.length;
    const applied = applyCompletion(value, cursor, item);
    pendingCaret.current = applied.cursor;
    onChange(applied.text);
    closeSuggestions();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => textarea?.focus());
    } else textarea?.focus();
  }

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    const next = e.target.value;
    onChange(next);
    updateSuggestions(next, e.target.selectionStart ?? next.length);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (onFormat && e.altKey && e.shiftKey && e.key.toLowerCase() === "f") {
      e.preventDefault();
      onFormat();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === " ") {
      e.preventDefault();
      const target = e.currentTarget;
      updateSuggestions(value, target.selectionStart ?? value.length, true);
      return;
    }
    if (open && items.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((index) => (index + 1) % items.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((index) => (index - 1 + items.length) % items.length);
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        accept(items[active] ?? items[0]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        closeSuggestions();
        return;
      }
    }
    if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = value.slice(0, start) + "  " + value.slice(end);
      pendingCaret.current = start + 2;
      onChange(next);
      closeSuggestions();
    }
  }

  function handleBlur() {
    closeSuggestions();
  }

  function handleSelect(e: SyntheticEvent<HTMLTextAreaElement>) {
    const target = e.currentTarget;
    if (open && items.length) {
      const result = getCompletions(
        value,
        target.selectionStart ?? value.length,
      );
      if (result.items.length) {
        setItems(result.items);
        setPosition(caretPosition(target, target.selectionStart ?? 0));
      } else closeSuggestions();
    }
  }

  const activeItem = open ? items[active] : undefined;
  return (
    <div className={"codeEditor " + className}>
      <textarea
        ref={textareaRef}
        aria-label={label}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={
          open && activeItem ? `${listId}-option-${active}` : undefined
        }
        aria-multiline="true"
        spellCheck={spellCheck}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onSelect={handleSelect}
        onClick={(e) => {
          const target = e.currentTarget;
          if (open) {
            const result = getCompletions(
              value,
              target.selectionStart ?? value.length,
            );
            if (result.items.length) {
              setItems(result.items);
              setPosition(caretPosition(target, target.selectionStart ?? 0));
            } else closeSuggestions();
          }
        }}
      />
      {open && items.length > 0 && position && (
        <div
          className="codeSuggestPanel"
          style={{
            position: "fixed",
            left: position.left,
            top: position.top,
            width: position.width,
            zIndex: 999,
          }}
        >
          <ul
            id={listId}
            className="codeSuggestList"
            role="listbox"
            aria-label="Code suggestions"
          >
            {items.map((item, index) => (
              <li
                key={item.kind + ":" + item.label}
                id={`${listId}-option-${index}`}
                role="option"
                aria-selected={index === active}
                className={
                  "codeSuggestOption" + (index === active ? " active" : "")
                }
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => accept(item)}
              >
                <span className={"codeSuggestKind " + item.kind}>
                  {KIND_LETTER[item.kind]}
                </span>
                <span className="codeSuggestText">
                  <strong>{item.label}</strong>
                  <small>{item.detail}</small>
                </span>
              </li>
            ))}
          </ul>
          <div className="codeSuggestDoc" aria-live="polite">
            <strong>{activeItem?.label}</strong>
            <span>{activeItem?.doc ?? activeItem?.detail}</span>
            <small>↑↓ navigate · Enter/Tab insert · Esc close</small>
          </div>
        </div>
      )}
    </div>
  );
}
