import { Language } from "../../locales/Translation";
import { useState, useContext, type ReactNode } from "react";
import Prism from "../../components/prism";
import { Check, ChevronDown } from "lucide-react";
import { CopyButton } from "../../components/CopyButton";
import { InlineCode } from "../../components/InlineCode";
import type { Bi, CodeSample, TableBlock } from "../../content/authored/types";

/** Reveals the Arabic rendering of a block beneath its English version. */
export function AuthoredTranslation({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const language = useContext(Language);
  const [manual, setOpen] = useState<boolean | null>(null);
  const open = manual ?? language === "ar";
  return (
    <div className="translationControl authoredTranslate">
      <button
        className="translateBtn"
        type="button"
        aria-expanded={open}
        aria-label={"Translate " + label}
        onClick={() => setOpen(!open)}
      >
        {language === "ar"
          ? open
            ? "إخفاء الترجمة"
            : "عرض الترجمة"
          : open
            ? "Hide translation"
            : "Translate"}
      </button>
      {open && (
        <div lang="ar" dir="rtl" className="ar detailArabic authoredArabic">
          {children}
        </div>
      )}
    </div>
  );
}

export function En({ text }: { text: string }) {
  return <InlineCode text={text} />;
}

export function Ar({ text }: { text: string }) {
  return <span>{text}</span>;
}

export function CodeLines({ sample }: { sample: CodeSample }) {
  if (sample.language === "text") {
    return <code>{sample.code}</code>;
  }
  const grammar =
    Prism.languages[sample.language] ?? Prism.languages.typescript;
  const html = Prism.highlight(
    sample.code,
    grammar,
    sample.language === "bash" ? "bash" : sample.language,
  );
  return <code dangerouslySetInnerHTML={{ __html: html }} />;
}

export function CodeSampleView({
  sample,
  tone,
}: {
  sample: CodeSample;
  tone?: "bad" | "good";
}) {
  return (
    <figure
      className={"authoredCode code" + (tone ? " authoredCode-" + tone : "")}
    >
      <div className="bar">
        <span>{sample.label}</span>
        <CopyButton text={sample.code} compact />
      </div>
      <pre tabIndex={0}>
        <CodeLines sample={sample} />
      </pre>
      {sample.explanation && (
        <figcaption className="authoredCodeCaption">
          <En text={sample.explanation.en} />
        </figcaption>
      )}
      {sample.output && (
        <div className="authoredOutput">
          <small>{sample.outputLabel ?? "Expected result"}</small>
          <pre tabIndex={0}>
            <code>{sample.output}</code>
          </pre>
        </div>
      )}
    </figure>
  );
}

export function OutputBox({
  label,
  text,
  tone = "neutral",
}: {
  label: string;
  text: string;
  tone?: "neutral" | "good" | "bad";
}) {
  return (
    <div className={"authoredOutput authoredOutput-" + tone}>
      <small>{label}</small>
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    </div>
  );
}

export function AuthoredTable({ table }: { table: TableBlock }) {
  return (
    <div className="authoredTableWrap">
      <table className="authoredTable">
        {table.caption && <caption>{table.caption.en}</caption>}
        <thead>
          <tr>
            {table.headers.map((header, index) => (
              <th scope="col" key={index}>
                <En text={header.en} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  <En text={cell.en} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArabicTable({ table }: { table: TableBlock }) {
  return (
    <div className="authoredTableWrap">
      <table className="authoredTable">
        <thead>
          <tr>
            {table.headers.map((header, index) => (
              <th scope="col" key={index}>
                {header.ar}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell.ar}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BulletList({
  items,
  arabic = false,
}: {
  items: Bi[];
  arabic?: boolean;
}) {
  return (
    <ul className="plainList authoredList">
      {items.map((item, index) => (
        <li key={index}>
          <Check aria-hidden="true" />
          <span>{arabic ? item.ar : <En text={item.en} />}</span>
        </li>
      ))}
    </ul>
  );
}

export function ExpectedBox({
  title,
  text,
  arabic = false,
}: {
  title: string;
  text: string;
  arabic?: boolean;
}) {
  return (
    <div className="authoredExpect">
      <small>{title}</small>
      <p>{arabic ? text : <En text={text} />}</p>
    </div>
  );
}

export function HintList({ hints }: { hints: Bi[] }) {
  const [open, setOpen] = useState<number[]>([]);
  function toggle(index: number) {
    setOpen((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index],
    );
  }
  return (
    <div className="authoredHints">
      {hints.map((hint, index) => {
        const shown = open.includes(index);
        return (
          <div className="authoredHint" key={index}>
            <button
              type="button"
              className="sub"
              aria-expanded={shown}
              onClick={() => toggle(index)}
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={shown ? "hintChevron open" : "hintChevron"}
              />
              {shown ? "Hide hint" : `Show hint ${index + 1}`}
            </button>
            {shown && (
              <p className="authoredHintText">
                <En text={hint.en} />
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
