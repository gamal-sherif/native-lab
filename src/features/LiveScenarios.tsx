import {useState} from "react";
import {RotateCcw,ChevronRight} from "lucide-react";

type Props={ar:boolean};
const tr=(ar:boolean,en:string,arabic:string)=>ar?arabic:en;
function Shell({ar,title,arabic,children,reset}:{ar:boolean;title:string;arabic:string;children:React.ReactNode;reset:()=>void}){
 return <section className="panel padded stack liveScenario" lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"}>
  <div className="flex wrap"><div className="grow"><small>{tr(ar,"Interactive experiment","تجربة تفاعلية")}</small><h3>{tr(ar,title,arabic)}</h3></div><button type="button" className="sub" onClick={reset} aria-label="Reset experiment"><RotateCcw size={16}/></button></div>{children}
 </section>;
}
function Chip({label,active=false}:{label:string;active?:boolean}){return <span className={"scenarioChip"+(active?" live":"")}>{label}</span>}
function Ownership({ar}:Props){
 const [shared,setShared]=useState(true),[a,A]=useState(0),[b,B]=useState(0);
 const reset=()=>{A(0);B(0)};
 function increment(side:number){if(shared||side===0)A(x=>x+1);if(!shared&&side===1)B(x=>x+1);}
 return <Shell ar={ar} title="Who owns the count?" arabic="من يملك العداد؟" reset={reset}>
  <label className="inline"><input type="checkbox" checked={shared} onChange={e=>{setShared(e.target.checked);reset()}}/>{tr(ar,"Share one parent state","شارك حالة الأب الواحدة")}</label>
  <svg viewBox="0 0 320 116" width="100%" role="img" aria-label={shared?"Shared state in parent":"Separate child states"}>
   <rect width="320" height="116" rx="10" fill="#172437"/>
   <path d="M160 35V51H80V72M160 51H240V72" stroke={shared?"#5eead4":"#64748b"} strokeWidth="2" fill="none"/>
   <rect x="104" y="9" width="112" height="29" rx="7" fill="#253952" stroke="#507694"/>
   <text x="160" y="28" fontSize="12" textAnchor="middle" fill="#fff">{shared?"Parent: "+a:"Parent"}</text>
   {[[12,"A",a],[172,"B",shared?a:b]].map(([x,label,count])=><g key={String(label)}><rect x={Number(x)} y="72" width="136" height="33" rx="8" fill="#253952" stroke="#507694"/><text x={Number(x)+68} y="93" textAnchor="middle" fontSize="13" fill="#fff">{label}: {count}</text></g>)}
  </svg>
  <div className="scenarioButtons"><button className="primary" onClick={()=>increment(0)}>A +1 · {a}</button><button className="primary" onClick={()=>increment(1)}>B +1 · {shared?a:b}</button></div>
  <small>{tr(ar,shared?"Both controls update the same owner.":"Each call updates its own state.",shared?"كلا الزرين يحدثان مالكًا واحدًا.":"كل استدعاء يحدث حالته الخاصة.")}</small>
 </Shell>;
}
function Reconciliation({ar}:Props){
 const [stable,S]=useState(true),[ids,I]=useState(["A","B","C"]),[draft,D]=useState<Record<string,string>>({});
 const reset=()=>{I(["A","B","C"]);D({})};
 return <Shell ar={ar} title="Keys and moving rows" arabic="المفاتيح وتحريك الصفوف" reset={reset}>
  <label className="inline"><input type="checkbox" checked={stable} onChange={e=>{S(e.target.checked);reset()}}/>{tr(ar,"Use contact ID as key","استخدم معرف جهة الاتصال كمفتاح")}</label>
  {ids.map((id,i)=>{const key=stable?id:String(i);return <label className="scenarioRow" key={id}><Chip label={id} active/><input aria-label={"Draft "+id} value={draft[key]??""} placeholder={tr(ar,"Type a draft","اكتب مسودة")} onChange={e=>D(d=>({...d,[key]:e.target.value}))}/><button type="button" className="sub" aria-label={"Remove "+id} onClick={()=>I(old=>old.filter(x=>x!==id))}>×</button></label>})}
  <button className="sub" onClick={()=>I(old=>[...old].reverse())}>{tr(ar,"Reverse rows","اعكس ترتيب الصفوف")}</button>
  <small>{tr(ar,"Type different drafts, reverse or remove a row, and compare the two key strategies.","اكتب مسودات مختلفة ثم اعكس الترتيب أو احذف صفًا وقارن استراتيجيتي المفتاح.")}</small>
 </Shell>;
}
function Race({ar}:Props){
 const [guard,G]=useState(true),[issued,J]=useState<string[]>([]),[arrived,A]=useState<string[]>([]),[display,D]=useState("—");
 const reset=()=>{J([]);A([]);D("—")};
 const finish=(id:string)=>{if(arrived.includes(id))return;A(s=>[...s,id]);if(!guard||issued.at(-1)===id)D(id);};
 return <Shell ar={ar} title="Network response race" arabic="سباق استجابات الشبكة" reset={reset}>
  <label className="inline"><input checked={guard} type="checkbox" onChange={e=>{G(e.target.checked);reset()}}/>{tr(ar,"Ignore stale responses","تجاهل الاستجابات القديمة")}</label>
  <div className="scenarioButtons"><button className="sub" disabled={issued.includes("A")} onClick={()=>J(x=>[...x,"A"])}>{tr(ar,"Request A","الطلب A")}</button><button className="sub" disabled={!issued.includes("A")||issued.includes("B")} onClick={()=>J(x=>[...x,"B"])}>{tr(ar,"Request B","الطلب B")}</button></div>
  <svg viewBox="0 0 320 130" role="img" aria-label={"Latest committed result "+display} width="100%">
   <rect width="320" height="130" rx="10" fill="#172437"/>
   {["A","B"].map((id,i)=><g key={id}><text x="18" y={34+i*40} fill="#f1f5f9" fontSize="12">{id}</text><path d={"M43 "+(30+i*40)+"H194"} stroke={arrived.includes(id)?"#5eead4":issued.includes(id)?"#fbbf24":"#536479"} strokeWidth="3" strokeDasharray={arrived.includes(id)?undefined:"6 5"}/><circle cx={arrived.includes(id)?192:issued.includes(id)?110:43} cy={30+i*40} r="7" fill={arrived.includes(id)?"#5eead4":"#fbbf24"}/></g>)}
   <rect x="205" y="18" width="102" height="76" rx="9" fill="#253952" stroke="#507694"/><text x="256" y="37" textAnchor="middle" fontSize="11" fill="#bcd0e4">Screen</text><text x="256" y="67" textAnchor="middle" fontSize="25" fill="#fff">{display}</text><text x="16" y="116" fontSize="11" fill="#bcd0e4">{arrived.length?"Arrived: "+arrived.join(" → "):"No responses yet"}</text>
  </svg>
  <div className="scenarioButtons">{issued.map(id=><button className="primary" key={id} disabled={arrived.includes(id)} onClick={()=>finish(id)}>{tr(ar,"Complete ","أكمل ")}{id}</button>)}</div>
  <small>{tr(ar,"Issue A then B. Complete B first and A last. Toggle the guard and reproduce the stale overwrite.","ابدأ A ثم B وأكمل B أولًا ثم A. بدّل الحماية وأعد إنتاج الكتابة القديمة.")}</small>
 </Shell>;
}
function Navigation({ar,focusOnly=false}:Props&{focusOnly?:boolean}){
 const [stack,S]=useState(["Home"]),[tab,T]=useState("Orders"),[camera,C]=useState(false);
 const reset=()=>{S(["Home"]);T("Orders");C(false)};
 const focused=stack.at(-1)==="Camera"&&tab==="Orders";
 const mounted=stack.includes("Camera");
 return <Shell ar={ar} title={focusOnly?"Mount vs focus":"Tab stack and Back"} arabic={focusOnly?"الإنشاء مقابل التركيز":"مكدس التبويب والرجوع"} reset={reset}>
   <label className="inline"><input type="checkbox" checked={camera} onChange={e=>C(e.target.checked)}/>{tr(ar,"Stop camera only on unmount (bug)","إيقاف الكاميرا عند الإزالة فقط (خطأ)")}</label>
   <div className="scenarioButtons">{["Orders","Settings"].map(x=><button key={x} className={x===tab?"selected":"sub"} onClick={()=>T(x)}>{x}</button>)}</div>
   <div className="scenarioPhone"><div>{tab==="Orders"?stack.at(-1):"Settings"}</div><small>{tr(ar,"Camera","الكاميرا")}: {(camera?mounted:focused)?tr(ar,"Running","تعمل"):tr(ar,"Stopped","متوقفة")}</small></div>
   <div className="scenarioChain">{stack.map((x,i)=><span key={i}>{i>0&&<ChevronRight size={13}/>}<Chip label={x} active={focused&&x==="Camera"}/></span>)}</div>
   <div className="scenarioButtons"><button className="primary" disabled={tab!=="Orders"||mounted} onClick={()=>S(s=>[...s,"Camera"])}>{tr(ar,"Push camera","افتح الكاميرا")}</button><button className="sub" disabled={tab!=="Orders"||stack.at(-1)==="Detail"} onClick={()=>S(s=>[...s,"Detail"])}>{tr(ar,"Push detail","افتح التفاصيل")}</button><button className="sub" disabled={tab!=="Orders"||stack.length===1} onClick={()=>S(s=>s.slice(0,-1))}>{tr(ar,"Back","رجوع")}</button></div>
   <small>{tr(ar,"Open the camera and push a detail screen. The camera is mounted but no longer focused.","افتح الكاميرا ثم شاشة التفاصيل. تبقى الكاميرا منشأة لكنها تفقد التركيز.")}</small>
 </Shell>;
}
function Refresh({ar}:Props){
 const [shared,S]=useState(true),[waiting,W]=useState(0),[renew,R]=useState(0),[pending,P]=useState(false),[done,D]=useState(0);
 const reset=()=>{W(0);R(0);P(false);D(0)};
 function fail(){W(x=>x+1);if(!shared||!pending)R(x=>x+1);P(true);}
 return <Shell ar={ar} title="Shared token renewal" arabic="تجديد الرمز المشترك" reset={reset}>
  <label className="inline"><input type="checkbox" checked={shared} onChange={e=>{S(e.target.checked);reset()}}/>{tr(ar,"Share the refresh operation","شارك عملية التجديد")}</label>
  <div className="scenarioMetrics"><div><small>{tr(ar,"Waiters","المنتظرون")}</small><strong>{waiting}</strong></div><div><small>{tr(ar,"Refresh calls","طلبات التجديد")}</small><strong>{renew}</strong></div><div><small>{tr(ar,"Retried","أعيدت")}</small><strong>{done}</strong></div></div>
  <div className="scenarioButtons"><button className="primary" onClick={fail} disabled={waiting>=20}>{tr(ar,"Receive 401","استقبل 401")}</button><button className="sub" disabled={!pending} onClick={()=>{D(x=>x+waiting);W(0);P(false)}}>{tr(ar,"Renew succeeds","نجح التجديد")}</button><button className="sub" disabled={!pending} onClick={()=>{W(0);P(false)}}>{tr(ar,"Renew fails","فشل التجديد")}</button></div>
  <small>{tr(ar,"Trigger several 401s before resolving renewal. Compare the refresh count when the guard is disabled.","افتعل عدة حالات 401 قبل إنهاء التجديد وقارن عدد الطلبات بعد تعطيل المشاركة.")}</small>
 </Shell>;
}
function Conflict({ar}:Props){
 const [guard,G]=useState(true),[revision,R]=useState(4),[value,V]=useState("original"),[status,S]=useState("—"),[sent,E]=useState<string[]>([]);
 function reset(){R(4);V("original");S("—");E([]);}
 function send(edit:string){E(old=>[...old,edit]);if(guard&&revision!==4){S("Conflict · "+edit);return;}R(x=>x+1);V(edit);S("Saved · "+edit);}
 return <Shell ar={ar} title="Two devices, one revision" arabic="جهازان وإصدار واحد" reset={reset}>
  <label className="inline"><input checked={guard} type="checkbox" onChange={e=>{G(e.target.checked);reset()}}/>{tr(ar,"Require matching base revision","اشترط تطابق الإصدار الأساسي")}</label>
  <div className="scenarioMetrics"><div><small>{tr(ar,"Server revision","إصدار الخادم")}</small><strong>{revision}</strong></div><div><small>{tr(ar,"Value","القيمة")}</small><strong>{value}</strong></div></div>
  <div className="scenarioButtons">{["A","B"].map(x=><button key={x} className="primary" disabled={sent.includes(x)} onClick={()=>send(x)}>{tr(ar,"Send edit ","أرسل تعديل ")}{x} · base 4</button>)}</div><small role="status">{status}</small>
  <small>{tr(ar,"Both devices edited revision 4. Compare what happens after the first device commits.","عدّل الجهازان الإصدار 4. قارن ما يحدث بعد اعتماد الجهاز الأول.")}</small>
 </Shell>;
}
export function LiveScenarios({id,ar=false}:{id:string;ar?:boolean}){
 switch(id){
 case "m04-l17":return <Ownership ar={ar}/>;
 case "m04-l21":return <Reconciliation ar={ar}/>;
 case "m08-l21":return <Race ar={ar}/>;
 case "m07-l02":return <Navigation ar={ar}/>;
 case "m07-v3-02":return <Navigation ar={ar} focusOnly/>;
 case "m08-l16":
 case "m08-l22":return <Refresh ar={ar}/>;
 case "m13-v3-02":return <Conflict ar={ar}/>;
 default:return null;
 }
}
