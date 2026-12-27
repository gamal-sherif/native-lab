import ts from "typescript";
import { validateWorkspace, type WorkspaceFiles } from "./workspaceFiles";
const bundled = import.meta.glob<string>([
  "/node_modules/typescript/lib/lib.es5.d.ts",
  "/node_modules/typescript/lib/lib.es201*.d.ts",
  "/node_modules/typescript/lib/lib.es202[012]*.d.ts",
  "/node_modules/typescript/lib/lib.decorators*.d.ts"
], { eager:true, query:"?raw", import:"default" });
const library: Record<string,string> = Object.fromEntries(Object.entries(bundled).map(([name,text])=>["/"+name.split("/").at(-1),text]));
// The preview implements only this local subset of React Native. These types describe
// that teaching surface, not the complete published React Native declarations.
const previewTypes = ''
+ 'declare const console: {log(...args:unknown[]):void};\n'
+ 'declare function setTimeout(fn:()=>void,ms:number):number;\n'
+ 'declare namespace JSX { interface Element {} interface ElementChildrenAttribute { children:unknown; } interface IntrinsicAttributes { key?: string|number; } }\n'
+ 'declare module "react" { export type ReactNode = JSX.Element | string | number | boolean | null | undefined | ReactNode[]; export function useState<T>(initial:T|(()=>T)): [T,(next:T|((previous:T)=>T))=>void]; export function useEffect(effect:()=>void|(()=>void),deps?: readonly unknown[]):void; export function useRef<T>(initial:T):{current:T}; export function useReducer<S,A>(reducer:(s:S,a:A)=>S,initial:S):[S,(a:A)=>void]; export function useMemo<T>(factory:()=>T,deps:readonly unknown[]):T; export function useCallback<T extends (...args:any[])=>any>(fn:T,deps:readonly unknown[]):T; const React:{createElement:(...args:unknown[])=>JSX.Element,Fragment:(p:{children?:ReactNode})=>JSX.Element}; export default React; }\n'
+ 'declare module "react-native" { import type {ReactNode} from "react"; type Style=Record<string,string|number|boolean>; type Props={children?:ReactNode;style?:Style;accessibilityLabel?:string;accessibilityRole?:string;key?:string|number;testID?:string}; export function View(p:Props):JSX.Element; export function SafeAreaView(p:Props):JSX.Element; export function Text(p:Props):JSX.Element; export function ScrollView(p:Props):JSX.Element; export function Button(p:Props&{title:string;onPress:()=>void;disabled?:boolean}):JSX.Element; export function Pressable(p:Props&{onPress?:()=>void;disabled?:boolean}):JSX.Element; export function TextInput(p:Props&{value?:string;placeholder?:string;onChangeText?:(text:string)=>void;maxLength?:number;editable?:boolean}):JSX.Element; export function Switch(p:Props&{value:boolean;onValueChange?:(value:boolean)=>void;disabled?:boolean}):JSX.Element; export function ActivityIndicator(p:Props&{size?:string|number;color?:string}):JSX.Element; export function Image(p:Props&{source:{uri:string}|number;resizeMode?:string}):JSX.Element; export function FlatList<T>(p:Props&{data:T[];renderItem:(item:{item:T;index:number})=>ReactNode;keyExtractor?:(item:T,index:number)=>string}):JSX.Element; export const StyleSheet:{create<T extends Record<string,Style>>(styles:T):T}; }\n'
+ 'declare module "@react-native-async-storage/async-storage" {const storage:{getItem(key:string):Promise<string|null>;setItem(key:string,value:string):Promise<void>};export default storage;}';
export type TypeIssue={file:string;line:number;column:number;code:number;message:string};
export function checkWorkspaceTypes(raw:WorkspaceFiles):TypeIssue[] {
  const files=validateWorkspace(raw);
  const contents: Record<string,string>={...library,"/preview.d.ts":previewTypes,...Object.fromEntries(Object.entries(files).map(([path,source])=>["/"+path,source]))};
  const canonical=(name:string)=>name.replace(/\\/g,"/").replace(/^\/+/,"/");
  const options: ts.CompilerOptions={strict:true,noEmit:true,skipLibCheck:true,allowJs:true,checkJs:true,esModuleInterop:true,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.React,module:ts.ModuleKind.ESNext,moduleResolution:ts.ModuleResolutionKind.Bundler,lib:["lib.es2022.d.ts"]};
  const host:ts.CompilerHost={
    getSourceFile:(name,languageVersion)=>{const text=contents[canonical(name)];return text===undefined?undefined:ts.createSourceFile(name,text,languageVersion,true)},
    fileExists:name=>Object.hasOwn(contents,canonical(name)), readFile:name=>contents[canonical(name)],
    directoryExists:path=>Object.keys(contents).some(name=>name.startsWith(canonical(path).replace(/\/$/,"")+"/")),
    getDirectories:()=>[],getDefaultLibFileName:()=>"/lib.es2022.d.ts",getCurrentDirectory:()=>"/",getCanonicalFileName:canonical,
    useCaseSensitiveFileNames:()=>true,getNewLine:()=>"\n",writeFile:()=>{}
  };
  const program=ts.createProgram([...Object.keys(files).map(name=>"/"+name),"/preview.d.ts"],options,host);
  return ts.getPreEmitDiagnostics(program).filter(d=>!d.file||Object.hasOwn(files,d.file.fileName.replace(/^\//,""))).slice(0,100).map(d=>{
    const p=d.file&&d.start!==undefined?d.file.getLineAndCharacterOfPosition(d.start):{line:0,character:0};
    return {file:d.file?.fileName.replace(/^\//,"")??"",line:p.line+1,column:p.character+1,code:d.code,message:ts.flattenDiagnosticMessageText(d.messageText,"\n")};
  });
}
export const typecheckVersion=ts.version;
