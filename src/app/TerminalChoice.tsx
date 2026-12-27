import { createContext, useContext } from "react";
import { terminals, isTerminal, type TerminalId } from "../engines/terminals";
export const TerminalContext = createContext<TerminalId>("cmd");
export function TerminalChoice({
  change,
  ar,
}: {
  change: (v: TerminalId) => void;
  ar: boolean;
}) {
  const current = useContext(TerminalContext);
  return (
    <label className="stack terminalChoice">
      {ar ? "الطرفية" : "Terminal"}
      <select
        dir="ltr"
        value={current}
        aria-label={ar ? "الطرفية" : "Terminal"}
        onChange={(e) => {
          if (isTerminal(e.target.value)) change(e.target.value);
        }}
      >
        {Object.entries(terminals).map(([id, s]) => (
          <option key={id} value={id}>
            {s.label}
          </option>
        ))}
      </select>
      <small>
        {current === "cmd" && <span dir="ltr">Command Prompt · </span>}
        {ar
          ? "يحدّد الأوامر المعروضة في الدروس والمعامل."
          : "Sets the commands shown in lessons and labs."}
      </small>
    </label>
  );
}
