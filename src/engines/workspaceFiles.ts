export type WorkspaceFiles = Record<string,string>;
export const WORKSPACE_ENTRY = "App.tsx";
export const WORKSPACE_KEY = "lab-draft:playground-files";
export const workspaceStarter:WorkspaceFiles = {
  "App.tsx": 'import React, { useState } from "react";\nimport { View, Text, Button, StyleSheet } from "react-native";\nimport { increment } from "./logic/counter";\nimport { countLabel } from "./components/label";\n\nexport default function App() {\n  const [count,setCount] = useState(0);\n  return (\n    <View style={styles.screen}>\n      <Text style={styles.title}>{countLabel(count)}</Text>\n      <Button title="Add one" onPress={() => setCount(increment)} />\n      <Button title="Reset" onPress={() => setCount(0)} />\n    </View>\n  );\n}\nconst styles = StyleSheet.create({screen:{padding:20,gap:12},title:{fontSize:26,fontWeight:"bold"}});\n',
  "logic/counter.ts": 'export function increment(value: number): number {\n  const next = value + 1;\n  return next;\n}\n',
  "components/label.ts": 'export function countLabel(count: number): string {\n  return "Count: " + count;\n}\n'
};
export function validWorkspacePath(path:string) {
  return path.length>0 && path.length<=100 && /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(?:tsx?|jsx?)$/.test(path) && !path.split("/").some(p=>p===".."||p===".");
}
export function validateWorkspace(raw:unknown):WorkspaceFiles {
  if(!raw||typeof raw!=="object"||Array.isArray(raw)) throw Error("Choose a valid workspace.");
  const entries=Object.entries(raw);
  if(entries.length<1||entries.length>16||!Object.hasOwn(raw,WORKSPACE_ENTRY)) throw Error("Keep App.tsx and at most 16 files.");
  let size=0;
  for(const [path,source] of entries){
    if(!validWorkspacePath(path)||typeof source!=="string"||source.length>30000) throw Error("Use relative JS/TS paths and files under 30,000 characters.");
    size+=source.length;
  }
  if(size>100000) throw Error("Keep the workspace under 100,000 characters.");
  return Object.fromEntries(entries) as WorkspaceFiles;
}
export function loadWorkspace(storage:Pick<Storage,"getItem">):WorkspaceFiles {
  try {const value=storage.getItem(WORKSPACE_KEY);if(value) return validateWorkspace(JSON.parse(value));}catch{}
  return {...workspaceStarter};
}
