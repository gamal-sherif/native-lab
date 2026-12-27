import {useId} from "react";
import type {TraceFrame} from "../engines/runtime";
function trim(s:string,length:number){return s.length>length?s.slice(0,length-1)+"…":s}
export function ExecutionGraph({snapshot,previous}:{snapshot:TraceFrame;previous?:TraceFrame}){
  const uid=useId().replace(/:/g,"");
  const kind=snapshot.message.startsWith("State ")?"state":/Render App|Commit preview|Input event/.test(snapshot.message)?"render":/GET |Response|Read JSON|timer/i.test(snapshot.message)?"async":/Error/.test(snapshot.message)?"error":"line";
  const vars=Object.entries(snapshot.variables).slice(0,3),slots=snapshot.state.slice(0,3);
  const surface="#18263b",stroke="#40536e",text="#f1f5f9",muted="#b9c9dd",accent=kind==="error"?"#fda4af":"#5eead4";
  const stage=[{x:14,label:"Execution",detail:snapshot.line?"Line "+snapshot.line:"VM event",active:kind==="line"||kind==="error"},{x:188,label:"Memory",detail:Object.keys(snapshot.variables).length+" variables",active:kind==="state"},{x:362,label:"Effects / UI",detail:kind==="async"?"Async event":kind==="render"?"Render / event":snapshot.state.length+" hook slots",active:kind==="async"||kind==="render"}];
  return <div className="executionGraph">
    <svg viewBox="0 0 540 248" width="100%" role="img" aria-label={"Execution snapshot: "+snapshot.message}>
      <defs><marker id={uid+"arrow"} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill={accent}/></marker></defs>
      <rect width="540" height="248" rx="14" fill="#101b2c"/>
      <text x="16" y="23" fontSize="12" fontWeight="600" fill={accent}>{trim(snapshot.file||"Active source",48)}</text>
      <text x="16" y="43" fill={text} fontSize="13">{trim(snapshot.message,64)}</text>
      {stage.map((n,i)=><g key={n.x}><rect x={n.x} y="58" width="164" height="58" rx="9" fill={surface} stroke={n.active?accent:stroke} strokeWidth={n.active?2:1}/><text x={n.x+12} y="80" fill={text} fontSize="13" fontWeight="600">{n.label}</text><text x={n.x+12} y="99" fill={muted} fontSize="11">{n.detail}</text>{i<2&&<path className={n.active?"executionPulse":""} d={"M"+(n.x+164)+" 87H"+(n.x+173)} markerEnd={"url(#"+uid+"arrow)"} stroke={accent} strokeWidth="1.5" fill="none"/>}</g>)}
      <rect x="14" y="127" width="250" height="104" rx="8" stroke={stroke} fill={surface}/><text x="25" y="147" fontSize="12" fontWeight="600" fill={muted}>Local variables</text>
      {vars.length?vars.map(([name,value],i)=><g key={name}><text x="26" y={166+i*21} fontSize="11" fontFamily="monospace" fill={previous&&previous.variables[name]!==value?accent:text}>{trim(name,16)}</text><text x="130" y={166+i*21} fontSize="11" fontFamily="monospace" fill={muted}>{trim(value,17)}</text></g>):<text x="26" y="178" fill={muted} fontSize="11">No captured local values</text>}
      <rect x="276" y="127" width="250" height="104" rx="8" stroke={stroke} fill={surface}/><text x="288" y="147" fill={muted} fontSize="12" fontWeight="600">Hook slots</text>
      {slots.length?slots.map((value,i)=><g key={i}><text x="288" y={166+i*21} fontSize="11" fontFamily="monospace" fill={previous&&previous.state[i]!==value?accent:text}>#{i}</text><text x="325" y={166+i*21} fontSize="11" fontFamily="monospace" fill={muted}>{trim(value,27)}</text></g>):<text x="288" y="178" fill={muted} fontSize="11">No hook state in this example</text>}
    </svg>
    <small>Captured VM values · changed values are highlighted at each step.</small>
  </div>;
}
