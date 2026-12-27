import {describe,expect,test} from "vitest";
import {lessons,lessonRoute,lessonFromRoute} from "../src/content/v7/catalog";
import {legacyCodePracticeFor} from "../src/content/v7/content";
import {deeperLabs} from "../src/content/deeperLabs";
import {labData} from "../src/content/labData";
import {caseStudies} from "../src/content/cases";
import {gradePractice} from "../src/engines/grading";
import {additionalPracticeChecks} from "../src/content/practiceChecks";
import {createRunner} from "../src/engines/runtime";
import {workspaceStarter,validateWorkspace,WORKSPACE_ENTRY} from "../src/engines/workspaceFiles";
import {checkWorkspaceTypes} from "../src/engines/typecheck";
import {buildExamBank} from "../src/engines/exam";

describe("v13 learning and verification",()=>{
 test("all 255 lesson routes remain sequential and unique, even with content extensions",()=>{
   const positions=new Map<string,number>(),seen=new Set<string>();
   for(const l of lessons){
     const m=l.moduleId,count=(positions.get(m)??0)+1;positions.set(m,count);
     const route=lessonRoute(l.id);expect(route.endsWith("-l"+String(count).padStart(2,"0"))).toBe(true);
     expect(lessonFromRoute(route)?.id).toBe(l.id);expect(seen.has(route)).toBe(false);seen.add(route);
   }
   expect(seen.size).toBe(255);
 });
 test("113 lesson-specific mechanisms, real-project exercises and relevant distractors",()=>{
   expect(Object.keys(deeperLabs).sort()).toEqual(Object.keys(labData).sort());
   expect(new Set(Object.values(deeperLabs).map(x=>x.concept)).size).toBe(113);
   for(const [id,deep] of Object.entries(deeperLabs)){
     expect(deep.concept.length).toBeGreaterThan(80);expect(deep.exercise.length).toBeGreaterThan(45);
     expect(deep.conceptAr).toMatch(/[\u0600-\u06ff]/);expect(deep.exerciseAr).toMatch(/[\u0600-\u06ff]/);
     expect(new Set([caseStudies[id].fix,caseStudies[id].trap,...deep.distractors]).size).toBe(4);
   }
   const cases=buildExamBank(()=>0.4).filter(q=>q.source==="case");
   expect(cases).toHaveLength(113);expect(cases.every(q=>q.options.length===4)).toBe(true);
 });
 const runnable=lessons.flatMap(l=>{const task=legacyCodePracticeFor(l);return task?[{l,task}]:[]});
 test("241 coding tasks",()=>expect(runnable.length).toBe(241));
 for(const {l,task} of runnable) test(lessonRoute(l.id)+" grades the reference and rejects the starter or forged logs",async()=>{
   const checks=additionalPracticeChecks(l,()=>0.37);
   const solved=await gradePractice(task.solution,task,checks);
   expect(solved.checks.filter(c=>!c.ok),l.title).toEqual([]);
   expect(solved.ok).toBe(true);
   // Keep the original incorrect starter, override its console, and print the expected answer.
   // A passing grade must come from the trusted evaluator.
   const forged=task.starter+"\nconsole.log("+JSON.stringify(task.expected)+");\nconsole.log=()=>{};";
   const bad=await gradePractice(forged,task,checks);
   expect(bad.ok,l.title).toBe(false);
 },10000);
 test("workspace modules resolve relative imports and track executed files",async()=>{
   const r=await createRunner(workspaceStarter[WORKSPACE_ENTRY],workspaceStarter);
   try{
     expect(JSON.stringify(r.initial.root)).toContain("Count: 0");
     const after=r.refresh({h:0});expect(JSON.stringify(after.root)).toContain("Count: 1");
     expect(after.frames.some(f=>f.file==="logic/counter.ts"&&f.line>0)).toBe(true);
     expect(r.refresh({h:1}).root?.c).toBeTruthy();
   }finally{r.dispose();}
 });
 test("missing and out-of-workspace modules fail clearly",async()=>{
   const files={...workspaceStarter,[WORKSPACE_ENTRY]:'import { missing } from "./missing";console.log(missing);'};
   await expect(createRunner(files[WORKSPACE_ENTRY],files)).rejects.toThrow("Cannot resolve ./missing");
   expect(()=>validateWorkspace({...workspaceStarter,"../escape.ts":"x"})).toThrow();
 });
 test("real TypeScript semantics and cross-file imports",()=>{
   expect(checkWorkspaceTypes(workspaceStarter)).toEqual([]);
   const broken={...workspaceStarter,"logic/counter.ts":'export function increment(x:number):number {return "bad"}'};
   expect(checkWorkspaceTypes(broken)).toEqual(expect.arrayContaining([expect.objectContaining({file:"logic/counter.ts",code:2322})]));
   expect(checkWorkspaceTypes({...workspaceStarter,[WORKSPACE_ENTRY]:'import { missing } from "./logic/counter"; console.log(missing)'})).toEqual(expect.arrayContaining([expect.objectContaining({code:2305})]));
 });
});
test("preview keeps function-component hook state attached to stable keys",async()=>{
 const source='import React,{useState} from "react"; import {View,Text,Button} from "react-native"; function Counter({name}){const [n,S]=useState(0);return <Button title={name+":"+n} onPress={()=>S(n+1)}/>;} export default function App(){const [rev,R]=useState(false);const ids=rev?["B","A"]:["A","B"];return <View>{ids.map(name=><Counter key={name} name={name}/>)}<Button title="Reverse" onPress={()=>R(!rev)}/></View>}';
 const r=await createRunner(source);
 try{expect(JSON.stringify(r.refresh({h:0}).root)).toContain('A:1'); const after=r.refresh({h:2}); const flat=JSON.stringify(after.root);expect(flat).toContain('A:1');expect(flat).toContain('B:0');expect(flat.indexOf('B:0')).toBeLessThan(flat.indexOf('A:1'));}finally{r.dispose()}
});
