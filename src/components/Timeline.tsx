import {ExecutionGraph} from "./ExecutionGraph";
import type {WorkspaceFiles} from "../engines/workspaceFiles";
import type { TraceFrame } from "../engines/runtime";
import { useState, useEffect } from "react";
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react";
export function Timeline({
  frames,
  source,
  title,
  snapshots,
  files,
}: {
  frames: string[];
  source?: string;
  title: string;
  snapshots?: TraceFrame[];
  files?:WorkspaceFiles;
}) {
  const [i, I] = useState(0),
    [playing, P] = useState(false);
  const [breaks,setBreaks]=useState<string[]>([]);
  const frameKey=(frame?:TraceFrame)=>(frame?.file||"")+":"+(frame?.line||0);

  useEffect(() => {
    if (!playing) return;
    if (i === frames.length - 1) {
      P(false);
      return;
    }
    const timer = setTimeout(() => {I(i + 1);if(breaks.includes(frameKey(snapshots?.[i+1])))P(false);}, 1000);
    return () => clearTimeout(timer);
  }, [playing, i, frames,breaks,snapshots]);
  useEffect(() => {
    I((x) => Math.min(x, Math.max(0, frames.length - 1)));
  }, [frames.length]);
  const snapshot = snapshots?.[i],
    prev = snapshots?.[i - 1];
  const activeFile=snapshot?.file||"";
  const lines = ((activeFile&&files?files[activeFile]:source)??"").split("\n");
  const line = snapshot?.line || Number(
    frames
      .slice(0, i + 1)
      .reverse()
      .find((s) => /^L\d+ ·/.test(s))
      ?.match(/^L(\d+)/)?.[1] || 0,
  );
  return (
    <section className="panel padded stack">
      <div className="flex">
        <h3 className="grow">{title}</h3>
        <small>
          {i + 1} / {frames.length}
        </small>
      </div>
      {snapshot && <ExecutionGraph snapshot={snapshot} previous={prev}/>}
      {(source || files) && (
        <div className="replay">
          <div aria-live="polite">{activeFile&&<code>{activeFile} · </code>}{frames[i]}</div>
          {lines.map(
            (s, k) =>
              Math.abs(k + 1 - Math.max(1, line)) <= 3 && (
                <div key={k} className={k + 1 === line ? "activeLine" : ""}>
                  {snapshot?<button type="button" className={"replayBreakpoint"+(breaks.includes(activeFile+":"+(k+1))?" marked":"")} aria-label={"Toggle replay breakpoint at "+(activeFile||"line")+" "+(k+1)} aria-pressed={breaks.includes(activeFile+":"+(k+1))} onClick={()=>{P(false);setBreaks(old=>old.includes(activeFile+":"+(k+1))?old.filter(x=>x!==activeFile+":"+(k+1)):[...old,activeFile+":"+(k+1)])}}>{k+1}</button>:<b>{k+1}</b>}
                  {s}
                </div>
              ),
          )}
        </div>
      )}
      {snapshot && (
        <div className="debugGrid">
          <div>
            <strong>Variables · before statement</strong>
            {Object.entries(snapshot.variables).map(([n, v]) => (
              <div
                key={n}
                className={prev && prev.variables[n] !== v ? "changed" : ""}
              >
                <code>{n}</code>
                <span>{v}</span>
              </div>
            ))}
            {!Object.keys(snapshot.variables).length && (
              <small>No local values captured</small>
            )}
          </div>
          <div>
            <strong>Hook slots</strong>
            {snapshot.state.map((v, j) => (
              <div
                className={prev && prev.state[j] !== v ? "changed" : ""}
                key={j}
              >
                <code>#{j}</code>
                <span>{v}</span>
              </div>
            ))}
            {!snapshot.state.length && <small>No hook state yet</small>}
          </div>
          <div>
            <strong>VM call stack</strong>
            {snapshot.stack.map((v, j) => (
              <code key={j}>{v}</code>
            ))}
            <small>
              Transformed JavaScript frames. Values are bounded snapshots, not a
              full native debugger.
            </small>
          </div>
        </div>
      )}
      {snapshot&&<div className="flex wrap"><small>{breaks.length} replay breakpoint{breaks.length===1?"":"s"} · select a line number to pause playback at a recorded statement.</small><button type="button" className="sub" disabled={!snapshots?.slice(i+1).some(f=>breaks.includes(frameKey(f)))} onClick={()=>{const next=snapshots?.findIndex((f,k)=>k>i&&breaks.includes(frameKey(f)))??-1;if(next>=0){P(false);I(next)}}}>Continue to breakpoint</button><button type="button" className="sub" disabled={!breaks.length} onClick={()=>setBreaks([])}>Clear breakpoints</button></div>}
      <label>
        Replay position
        <input
          type="range"
          min={0}
          max={Math.max(0, frames.length - 1)}
          value={Math.min(i, frames.length - 1)}
          onChange={(e) => {
            P(false);
            I(+e.target.value);
          }}
        />
      </label>
      <div className="timeline">
        {frames.map((s, k) => (
          <button
            key={k}
            ref={(el) => {
              if (source && i === k && el?.parentElement) {
                const box = el.parentElement;
                box.scrollTop =
                  el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
              }
            }}
            className={i === k ? "here" : k < i ? "past" : ""}
            onClick={() => {
              P(false);
              I(k);
            }}
          >
            <span>{k + 1}</span>
            {s}
          </button>
        ))}
      </div>
      <div className="flex wrap">
        <button
          className="primary"
          onClick={() => {
            if (i === frames.length - 1) I(0);
            P(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          className="sub"
          disabled={i === 0}
          onClick={() => {
            P(false);
            I(i - 1);
          }}
        >
          Previous step
        </button>
        <button
          className="sub"
          disabled={i === frames.length - 1}
          onClick={() => {
            P(false);
            I(i + 1);
          }}
        >
          <SkipForward />
          Next step
        </button>
        <button
          className="icon"
          aria-label="Reset steps"
          onClick={() => {
            P(false);
            I(0);
          }}
        >
          <RotateCcw />
        </button>
      </div>
    </section>
  );
}
