import { useEffect, useMemo, useRef } from "react";
import { Banner } from "../components/Scenes";
import { find } from "../engines/search";
import { tr } from "../locales/ui";

export function SearchDialog({
  assistant,
  query,
  onQuery,
  close,
  language,
}: {
  assistant: boolean;
  query: string;
  onQuery: (q: string) => void;
  close: () => void;
  language: string;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const results = useMemo(() => find(query), [query]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return (
    <>
      {assistant && (
        <>
          <Banner section="assistant" />
          <small>
            {t(
              "Local learning search · matches course lessons, components and known errors. No external AI service.",
              "بحث محلي في الدروس والمكونات والأخطاء المعروفة. لا توجد خدمة ذكاء اصطناعي خارجية.",
            )}
          </small>
          <div className="flex wrap">
            {[
              "Create a button",
              "Save tasks",
              "Cannot read properties of undefined",
              "KeyboardAvoidingView",
              "find error",
            ].map((v) => (
              <button key={v} className="sub" onClick={() => onQuery(v)}>
                {v}
              </button>
            ))}
          </div>
        </>
      )}
      <input
        type="search"
        ref={inputRef}
        dir="auto"
        placeholder={t("Search the library", "ابحث في المكتبة")}
        aria-label={t("Search library", "ابحث في المكتبة")}
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results.length) {
            location.hash = results[0].url;
            close();
          }
        }}
      />
      {assistant && query.trim() && results[0] && (
        <a
          className="panel padded"
          onClick={() => close()}
          href={"#" + results[0].url}
        >
          <strong>{results[0].name}</strong>
          <p>{results[0].desc}</p>
          <span className="link">
            {t("Open", "افتح")} {results[0].info}
          </span>
        </a>
      )}
      <div className="scroll">
        {results.length ? (
          results.slice(assistant && query.trim() ? 1 : 0).map((r) => (
            <a
              className="result"
              onClick={() => close()}
              href={"#" + r.url}
              key={r.url}
            >
              {r.name}
              <small>{r.info}</small>
            </a>
          ))
        ) : (
          <p>
            {t(
              "No matches. Try “state”, “undefined”, “TextInput” or “storage”.",
              "لا توجد نتائج. جرّب state أو undefined أو TextInput أو storage.",
            )}
          </p>
        )}
      </div>
    </>
  );
}
