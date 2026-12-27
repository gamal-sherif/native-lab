import { Fragment } from "react";
import { splitInlineCode } from "../content/inlineCode";

export function InlineCode({ text }: { text: string }) {
  return (
    <span className="inlineCodeText">
      {splitInlineCode(text).map((part, index) =>
        part.code ? (
          <code className="inlineCode" key={index}>
            {part.text}
          </code>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </span>
  );
}
