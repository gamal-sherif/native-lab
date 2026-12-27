import { validateWorkspace, WORKSPACE_ENTRY, type WorkspaceFiles } from "./workspaceFiles";
import { parse } from "@babel/parser";
// Instrument statements in place. Preserve line numbers, directives and conditional bodies.
function instrument(source: string, file = "") {
  const tree = parse(source, {
    sourceType: "module",
    plugins: ["typescript", "jsx"],
  });
  const marks = new Map<number, string>();
  const patternNames = (n: any): string[] => {
    if (!n) return [];
    if (n.type === "Identifier") return [n.name];
    if (n.type === "AssignmentPattern") return patternNames(n.left);
    if (n.type === "RestElement") return patternNames(n.argument);
    if (n.type === "ObjectPattern")
      return n.properties.flatMap((p: any) =>
        patternNames(p.value || p.argument),
      );
    if (n.type === "ArrayPattern") return n.elements.flatMap(patternNames);
    return [];
  };
  const add = (pos: number, code: string) =>
    marks.set(pos, (marks.get(pos) || "") + code);
  function walk(n: any, outer: string[] = []) {
    if (!n || typeof n !== "object" || /^(TS|Import)/.test(n.type || ""))
      return;
    let scope = outer;
    if (/Function|Method/.test(n.type) && Array.isArray(n.params))
      scope = [...outer, ...n.params.flatMap(patternNames)];
    if (["ForStatement", "ForOfStatement", "ForInStatement"].includes(n.type))
      scope = [
        ...scope,
        ...((n.init || n.left)?.declarations?.flatMap((d: any) =>
          patternNames(d.id),
        ) || []),
      ];
    if (n.type === "CatchClause") scope = [...scope, ...patternNames(n.param)];
    if (["Program", "BlockStatement"].includes(n.type)) {
      scope = [
        ...scope,
        ...n.body.flatMap((s: any) =>
          s.type === "VariableDeclaration"
            ? s.declarations.flatMap((d: any) => patternNames(d.id))
            : [],
        ),
      ];
      const names = [...new Set(scope)]
        .filter((x) => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(x))
        .slice(-14);
      for (const s of n.body) {
        if (
          /^(Import|Export|TS|FunctionDeclaration|EmptyStatement)/.test(s.type)
        )
          continue;
        add(
          s.start,
          ";__labTraceLine(" +
            JSON.stringify(
              "L" +
                s.loc.start.line +
                " · " +
                s.type.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase(),
            ) +
            "," +
            s.loc.start.line +
            ",{" +
            names.map((x) => JSON.stringify(x) + ":()=>" + x).join(",") +
            "}," + JSON.stringify(file) + ");",
        );
      }
    }
    if (
      n.type === "JSXOpeningElement" &&
      n.name?.type === "JSXIdentifier" &&
      [
        "View",
        "Text",
        "TextInput",
        "Button",
        "FlatList",
        "Pressable",
        "ScrollView",
        "Image", "Switch", "ActivityIndicator", "SafeAreaView",
      ].includes(n.name.name)
    )
      add(n.name.end, " __labLine={" + n.loc.start.line + "} __labFile={"+JSON.stringify(file)+"}");
    for (const v of Object.values(n))
      if (Array.isArray(v)) v.forEach((x) => walk(x, scope));
      else if (v && typeof v === "object" && "type" in v) walk(v, scope);
  }
  walk(tree.program);
  let result = "",
    cursor = 0;
  for (const [offset, text] of [...marks].sort((a, b) => a[0] - b[0])) {
    result += source.slice(cursor, offset) + text;
    cursor = offset;
  }
  return result + source.slice(cursor);
}
import variant from "@jitl/quickjs-singlefile-cjs-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";
import { transform } from "sucrase";
const modulePromise = newQuickJSWASMModuleFromVariant(
  "default" in variant ? (variant as any).default : variant,
);
// Only data crosses the VM boundary. UI elements are rendered from a fixed allowlist.
const prelude = `
const events=[],frames=[];let lastLine=0,lastVars={},lastFile="";
function shortValue(v){try{if(typeof v==='function')return '[function]';if(v===undefined)return 'undefined';const str=JSON.stringify(v);return String(str===undefined?v:str).slice(0,90)}catch{return '[unavailable]'}}
function trace(text){const message=String(text).slice(0,220);events.push(message);const stack=String(new Error().stack||'').split('\\n').filter(x=>!/(trace|__labTraceLine|shortValue)/.test(x)).slice(0,8).map(x=>x.trim().slice(0,120));frames.push({message,line:lastLine,file:lastFile,variables:lastVars,state:hookValues().slice(0,14).map(shortValue),stack});if(events.length>60){events.shift();frames.shift()}}
function __labTraceLine(message,line,getters,file){lastLine=line;lastFile=file;lastVars={};for(const [name,get] of Object.entries(getters)){try{lastVars[name]=shortValue(get())}catch{lastVars[name]='<not initialized>'}}trace(message)}
let states=[],cursor=0,handlers=[],effects=[],timers=[],logs=[],store=new Map(),dirty=false;
const hookScopes=new Map(), componentTypes=new WeakMap();let nextType=1,owner="root",childPosition=0,visited=new Set();
function hookValues(){return Array.from(hookScopes.values()).flat()}
function inScope(key,fn){
 const saved=[states,cursor,owner,childPosition];owner=key;childPosition=0;cursor=0;
 if(!hookScopes.has(key))hookScopes.set(key,[]);states=hookScopes.get(key);visited.add(key);
 try{return fn()}finally{[states,cursor,owner,childPosition]=saved}
}
function componentScope(component,props){
 if(!componentTypes.has(component))componentTypes.set(component,nextType++);
 const position=childPosition++;
 return owner+"/"+componentTypes.get(component)+":"+(props.key==null?"slot"+position:"key"+JSON.stringify(props.key));
}
function sameDeps(a,b){return !!a&&!!b&&a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]))}
function flattenStyle(value){return Array.isArray(value)?Object.assign({},...value.filter(Boolean).map(flattenStyle)):value||{}}

const exports={},console={log:(...args)=>{trace("Log · "+args.map(String).join(" ").slice(0,150));logs.push(args.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));if(logs.length>50)logs.shift()}};
function setTimeout(fn,ms){trace("Schedule timer · "+ms+"ms");timers.push(()=>{trace("Resolve timer");fn()})}
const fetch=async url=>{trace("GET "+url);trace("Response · 200");return {ok:true,status:200,json:async()=>{trace("Read JSON");return {city:"Cairo",temperature:25}}}};
const native={};for(const name of ['View','Text','TextInput','Button','FlatList','Pressable','ScrollView','Image','Switch','ActivityIndicator','SafeAreaView'])native[name]=name;
native.StyleSheet={create:styles=>styles};
function useState(initial){
 const slots=states,i=cursor++;if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial;
 return [slots[i],v=>{const before=slots[i],next=typeof v==='function'?v(before):v;if(Object.is(before,next))return;slots[i]=next;trace("State "+i+" · "+JSON.stringify(before)+" → "+JSON.stringify(slots[i]));dirty=true}];
}
function useRef(v){return useState({current:v})[0]}
function useReducer(reducer,initial){const [value,set]=useState(initial);return [value,action=>set(old=>reducer(old,action))]}
function useMemo(fn,deps){const slots=states,i=cursor++,old=slots[i];if(!old||!sameDeps(deps,old.deps))slots[i]={deps,value:fn()};return slots[i].value}
function useCallback(fn,deps){return useMemo(()=>fn,deps)}
function useEffect(fn,deps){
 const slots=states,i=cursor++,old=slots[i];
 if(!old||!sameDeps(deps,old.deps)){
  effects.push(()=>{if(old&&typeof old.off==='function')old.off();slots[i]={tag:"effect",deps,off:fn()}})
 }
}
const React={useState,useEffect,useRef,useReducer,useMemo,useCallback,Fragment:'View',createElement(t,p,...children){
 p=p||{};
 if(typeof t==='function')return inScope(componentScope(t,p),()=>t({...p,children}));
 const component=t;
 if(t==='FlatList'){children=p.data.map((item,index)=>p.renderItem({item,index}));t='View'}
 if(!native[t])throw Error('Unsupported preview component: '+String(t));
 const h=p.onPress||p.onChangeText||p.onValueChange;
 const props={};for(const k of Object.keys(p).slice(0,22)){if(k!=='__labLine'&&k!=='__labFile'&&k!=='children')props[k]=shortValue(p[k])}
 return {t,component,line:p.__labLine,file:p.__labFile,props,s:flattenStyle(p.style),label:p.title,v:p.value,disabled:p.disabled||p.editable===false,placeholder:p.placeholder,max:p.maxLength,source:p.source,alt:p.accessibilityLabel,h:h?handlers.push(h)-1:null,c:children.flat(5)};
}};
const Storage={getItem:async k=>store.get(k)||null,setItem:async(k,v)=>store.set(k,v)};
function require(id){
 if(id==='react')return React;
 if(id==='react-native')return native;
 if(id==='@react-native-async-storage/async-storage')return Storage;
 throw Error('Unsupported preview import: '+id)
}
let root;
function paint(){
 dirty=false;cursor=0;handlers=[];visited=new Set();
 if(typeof exports.default==='function'){trace('Render App');root=inScope("root",()=>exports.default());trace('Commit preview')}
 for(const [key,slots] of hookScopes)if(!visited.has(key)){for(const slot of slots)if(slot?.tag==="effect"&&typeof slot.off==="function")slot.off();hookScopes.delete(key)}
 while(effects.length)effects.shift()();
}
`;
export type TraceFrame = {
  message: string;
  line: number;
  file?: string;
  variables: Record<string, string>;
  state: string[];
  stack: string[];
};
export type ViewNode = {
  component?: string;
  line?: number;
  file?: string;
  props?: Record<string, string>;
  t: string;
  s?: Record<string, unknown>;
  label?: string;
  v?: string | boolean;
  disabled?: boolean;
  placeholder?: string;
  max?: number;
  source?: unknown;
  alt?: string;
  h: number | null;
  c: (ViewNode | string | number)[];
};
/** Each workspace file executes in its own CommonJS scope in the isolated VM.
 * Only relative source imports and the preview's bundled mock modules are available. */
function bundleWorkspace(files:WorkspaceFiles, compile:(text:string,file:string)=>string){
  const modules=Object.entries(files).map(([path,source])=>{
    try {return JSON.stringify(path)+":function(module,exports,require){\n"+compile(source,path)+"\n}";}
    catch(error){throw Error(path+": "+(error instanceof Error?error.message:String(error)),{cause:error});}
  }).join(",");
  return [
    "const __workspaceModules={"+modules+"};",
    "const __workspaceCache=Object.create(null);",
    "function __workspaceLoad(path){",
    " if(__workspaceCache[path])return __workspaceCache[path].exports;",
    " if(!Object.hasOwn(__workspaceModules,path))throw Error('Module not found: '+path);",
    " const module={exports:{}};__workspaceCache[path]=module;",
    " function localRequire(id){",
    "  if(!id.startsWith('.'))return require(id);",
    "  const parts=path.split('/');parts.pop();",
    "  for(const part of id.split('/')){if(!part||part==='.')continue;if(part==='..'){if(!parts.length)throw Error('Import outside workspace: '+id);parts.pop()}else parts.push(part)}",
    "  const stem=parts.join('/');const candidates=[stem,...['.ts','.tsx','.js','.jsx','/index.ts','/index.tsx','/index.js','/index.jsx'].map(ext=>stem+ext)];",
    "  const resolved=candidates.find(name=>Object.hasOwn(__workspaceModules,name));if(!resolved)throw Error(path+': Cannot resolve '+id);return __workspaceLoad(resolved);",
    " }",
    " __workspaceModules[path](module,module.exports,localRequire);return module.exports;",
    "}",
    "Object.assign(exports,__workspaceLoad("+JSON.stringify(WORKSPACE_ENTRY)+"));",
  ].join("\n");
}
export async function createRunner(source: string, files?: WorkspaceFiles) {
  if (source.length > 30000)
    throw Error("Keep the example under 30,000 characters.");
  const compile=(text:string,file="")=>transform(instrument(text,file), {
    transforms: ["typescript", "jsx", "imports"],
    production: true,
  }).code;
  const js = files ? bundleWorkspace(validateWorkspace(files), compile) : compile(source);
  const vm = (await modulePromise).newContext();
  vm.runtime.setMemoryLimit(12 * 1024 * 1024);
  vm.runtime.setMaxStackSize(512 * 1024);
  let until = 0;
  vm.runtime.setInterruptHandler(() => Date.now() > until);
  function run(s: string, output = false) {
    const result = vm.evalCode(s);
    if (result.error) {
      const e = vm.dump(result.error);
      result.error.dispose();
      throw Error(e?.message || String(e));
    }
    const val = output ? vm.getString(result.value) : "";
    result.value.dispose();
    return val;
  }
  function refreshInner(event?: { h: number; v?: string | boolean }) {
    until = Date.now() + 450;
    if (event)
      run(
        `trace("Input event");handlers[${event.h}](${JSON.stringify(event.v)})`,
      );
    for (let i = 0; i < 35; i++) {
      const pending = vm.runtime.executePendingJobs(64);
      if (pending.error) {
        const e = vm.dump(pending.error);
        pending.error.dispose();
        throw Error(e.message);
      }
      const state = run("dirty?'paint':timers.length?'timer':'idle'", true);
      if (state === "idle" && pending.value === 0) break;
      if (state === "paint") run("paint()");
      if (state === "timer") run("timers.shift()()");
      if (i === 34)
        throw Error("Too many updates. Check your effect dependencies.");
    }
    const raw = run("JSON.stringify({root,logs,events,frames})", true);
    if (raw.length > 320000) throw Error("Preview output is too large.");
    return JSON.parse(raw) as {
      root?: ViewNode;
      logs: string[];
      events: string[];
      frames: TraceFrame[];
    };
  }
  function failure(e: unknown) {
    const error = e instanceof Error ? e : new Error(String(e));
    try {
      until = Date.now() + 60;
      run("trace(" + JSON.stringify("Error · " + error.message) + ")");
      const data = JSON.parse(run("JSON.stringify({events,frames})", true));
      Object.assign(error, { events: data.events, frames: data.frames });
    } catch {}
    return error;
  }
  function refresh(event?: { h: number; v?: string | boolean }) {
    try {
      return refreshInner(event);
    } catch (e) {
      throw failure(e);
    }
  }
  function evaluate(test: string) {
    if (test.length > 30000) throw Error("Test is too large.");
    // The host captures the value supplied by the trusted test, outside the learner's console.
    // The callback name is fresh on each invocation to avoid colliding with a learner variable.
    const name = "__lab_capture_" + Math.random().toString(36).slice(2);
    const received: string[] = [];
    const handle = vm.newFunction(name, (value) => {
      const output = JSON.stringify(vm.dump(value));
      if (output === undefined || output.length > 100000) throw Error("Invalid test result");
      received.push(output);
      return vm.undefined;
    });
    vm.setProp(vm.global, name, handle);
    handle.dispose();
    try {
      const tree = parse(test, { sourceType: "script", plugins: ["typescript"] });
      const edits: { start: number; end: number; replacement: string }[] = [];
      const visit = (node: any) => {
        if (!node || typeof node !== "object") return;
        if (node.type === "CallExpression" &&
            node.callee?.object?.name === "console" && node.callee?.property?.name === "log") {
          const arg = node.arguments[0];
          if (node.arguments.length !== 1 || arg?.callee?.object?.name !== "JSON" ||
            arg?.callee?.property?.name !== "stringify" || arg.arguments?.length !== 1) {
            throw Error("Invalid trusted test format.");
          }
          edits.push({ start: node.start, end: node.end, replacement: name+"("+test.slice(arg.arguments[0].start,arg.arguments[0].end)+")" });
          return;
        }
        for (const child of Object.values(node)) {
          if (Array.isArray(child)) child.forEach(visit);
          else if (child && typeof child === "object") visit(child);
        }
      };
      visit(tree.program);
      if (edits.length !== 1) throw Error("A test must return exactly one result.");
      let check = test;
      for (const edit of edits.sort((a,b)=>b.start-a.start)) check = check.slice(0,edit.start)+edit.replacement+check.slice(edit.end);
      until = Date.now()+450;
      run(transform(check, {transforms:["typescript"], production:true}).code);
      const packet = refresh();
      if (received.length !== 1) throw Error("The test did not return a result.");
      return {value:received[0], packet};
    } finally {
      vm.setProp(vm.global, name, vm.undefined);
    }
  }
  try {
    until = Date.now() + 450;
    run(prelude);
    run(js);
    run("paint()");
    return { initial: refresh(), refresh, evaluate, dispose: () => vm.dispose() };
  } catch (e) {
    const error = failure(e);
    vm.dispose();
    throw error;
  }
}
