import { deeperLabs } from "./deeperLabs";
import { labData } from "./labData";
import { course } from "./course";
import { practiceFunctionName } from "./practiceBetter";
import { extraPracticeInputs } from "./extraPractice";
import type { Lesson } from "./catalog";
import type { ExtraCheck } from "../engines/grading";
function shuffle<T>(list: T[], rng: () => number) {
  const result = [...list];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1)); [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
// These cases exercise the same stated contracts as the introductory tasks.
const legacyChecks: Record<number,string> = {
  2:"[double(-3),double(0),double(11)]",
  3:'[lastCity(["A"]),lastCity(["B","C","D"])]',
  4:'[getCity({city:"Aswan"}),getCity({name:"wrong",city:"Tanta"})]',
  5:"[evenOnly([]),evenOnly([-2,-1,0,4,7])]",
  8:'[Greeting("Nora"),Greeting("")]',
  9:'[Hello({name:"Nada"}),Hello({name:"Omar"})]',
  10:'[bump(-3),bump(21)]',
  11:'[changed(0,-0),changed(NaN,NaN),changed(10,11)]',
  12:'[safeText("  X"),safeText(""),safeText("\\t")]',
  13:'[onType("a",""),onType("old","مرحبا")]',
  14:'[toggle(false),toggle(true),toggle(false)]',
  15:'[keyFor({id:12,title:"B"}),keyFor({id:0,title:"A"})]',
  16:'[isRow("column"),isRow("row")]',
  17:'[boxWidth("Hello",3),boxWidth("",0)]',
  18:'[circleRadius(16),circleRadius(0)]',
  20:'[screenState({loading:true,error:true,count:4}),screenState({loading:false,error:true,count:2})]',
  21:'[sumTo(0),sumTo(8),sumTo(1)]',
  22:'[back(["A","B","C"]),back(["Root"])]',
  23:'[save([]),save(["One","Two"])]',
  24:'[formatAmount(0),formatAmount(137)]'
};
export function additionalPracticeChecks(lesson: Lesson, rng = Math.random): ExtraCheck[] {
  const lab = labData[lesson.id], deep = deeperLabs[lesson.id];
  if(lab && deep){
    const inputs = shuffle([...lab.inputs,deep.challenge],rng);
    return [{name:"Reordered and transfer cases",test:"console.log(JSON.stringify("+JSON.stringify(inputs)+".map(x=>solve(x))))"}];
  }
  if (lesson.legacyId !== undefined) {
    const id=lesson.legacyId;
    if(legacyChecks[id]) return [{name:"Additional inputs",test:"console.log(JSON.stringify("+legacyChecks[id]+"))"}];
    const row=course.find(r=>r.id===id);
    if(row) {
      const fn=practiceFunctionName(row.name);
      const inputs=shuffle(row.cases,rng);
      return [{name:"Reordered cases",test:"console.log(JSON.stringify(["+inputs.map(c=>c.input).join(",")+"].map(x=>{const v="+fn+"(x);return v===undefined?null:v})))",expected:"["+inputs.map(c=>c.output).join(",")+"]"}];
    }
  }
  const inputs=extraPracticeInputs[lesson.id];
  if(inputs) return [{name:"Reordered cases",test:"Promise.all("+JSON.stringify(shuffle(inputs,rng))+".map(x=>solve(Object.freeze(x)))).then(values=>console.log(JSON.stringify(values)))"}];
  return [];
}
