export const starters: Record<number, string> = {
  1: "const price = 10;\nlet quantity = 2;\nconsole.log(price * quantity);",
  2: "function double(n: number) {\n  return n * 2;\n}\nconsole.log(double(4));",
  3: 'const cities = ["Cairo", "Riyadh", "Dubai"];\nconsole.log(cities[1]);',
  4: 'const user = {name:"Omar", city:"Cairo", age:24};\nconsole.log(user.name);',
  5: "const nums = [1,2,3,4];\nconst values = nums.map(n => n * 2);\nconsole.log(values);",
  6: 'async function load() {\n  console.log("Waiting");\n  const result = await new Promise(resolve =>\n    setTimeout(() => resolve("Done"), 1200)\n  );\n  console.log(result);\n}\nload();',
  7: "const age: number = 24;\nconsole.log(typeof age);",
  8: "function Greeting(){return <Text>Hello</Text>}\nexport default function App(){\n  return <View><Greeting /><Greeting /></View>\n}",
  9: 'function Hello({name}: {name:string}){return <Text>Hello {name}</Text>}\nexport default function App(){return <Hello name="Omar"/>}',
  10: 'export default function App(){\n  const [count,setCount] = useState(0);\n  return <View>\n    <Text>{count}</Text>\n    <Button title="Add" onPress={() => setCount(c => c+1)} />\n  </View>\n}',
  11: 'export default function App(){\n  const [room,join]=useState("General");\n  useEffect(()=>{\n    console.log("Joined",room);\n    return ()=>console.log("Left",room);\n  },[room]);\n  return <Button title={room} onPress={()=>join(room==="Tech"?"General":"Tech")}/>\n}',
  12: "export default function App(){return <View style={{padding:16}}><Text>Hello world</Text></View>}",
  13: 'export default function App(){\n  const [value,setValue]=useState("");\n  return <View>\n    <TextInput value={value} maxLength={20} placeholder="Type here" onChangeText={setValue}/>\n    <Text>{value}</Text>\n  </View>\n}',
  14: 'export default function App(){\n  const [on,setOn]=useState(false);\n  return <Pressable onPress={()=>setOn(!on)}>\n    <Text>{on?"On":"Off"}</Text>\n  </Pressable>\n}',
  15: 'export default function App(){\n  const data = ["Read","Practice","Build"];\n  return <FlatList data={data} keyExtractor={x=>x} renderItem={({item})=><Text>{item}</Text>}/>\n}',
  16: 'export default function App(){\n  return <View style={{\n    height:180, flexDirection:"row",\n    justifyContent:"center", alignItems:"center", gap:8\n  }}>\n    {[1,2,3].map(n=><Text key={n} style={{padding:12,backgroundColor:"#7252db",color:"white"}}>{n}</Text>)}\n  </View>\n}',
  17: 'export default function App(){return <View style={{margin:12,padding:16,backgroundColor:"#6855c9"}}><Text style={{color:"white"}}>Hello</Text></View>}',
  18: 'export default function App(){return <View style={{width:128,height:128,borderRadius:24,backgroundColor:"#8364ff"}}/>}',
  19: 'async function load(){\n  const response = await fetch("https://example.org/city");\n  if(!response.ok)throw Error("Request failed");\n  console.log(await response.json());\n}\nload();',
  20: 'export default function App(){\n  const cities=["Cairo"];\n  return <Text>{cities.length ? cities.join(", ") : "No cities found"}</Text>\n}',
  21: "let sum=0;\nfor(let i=1;i<=3;i++){\n  sum+=i;\n  console.log(i,sum);\n}",
  22: 'export default function App(){\n  const [stack,set]=useState(["Home"]);\n  return <View>\n    <Text>{stack.join(" / ")}</Text>\n    <Button title="Push" onPress={()=>set([...stack,"Details"])}/>\n    <Button title="Back" disabled={stack.length===1} onPress={()=>set(stack.slice(0,-1))}/>\n  </View>\n}',
  23: 'import Storage from "@react-native-async-storage/async-storage";\nasync function restore(){\n  await Storage.setItem("tasks",JSON.stringify(["Read"]));\n  const raw=await Storage.getItem("tasks");\n  console.log(JSON.parse(raw || "[]"));\n}\nrestore();',
  24: 'const service = () => ({ amount: 25 });\nconst format = (n:number) => n + " EGP";\nexport default function App(){\n  const invoice = service();\n  return <Text>{format(invoice.amount)}</Text>\n}',
};
for (const [key, source] of Object.entries(starters))
  if (source.includes("export default"))
    starters[+key] =
      'import React, {useState, useEffect} from "react";\nimport {View, Text, Button, Pressable, FlatList, TextInput} from "react-native";\n\n' +
      source;
import { course } from "./course";
for (const row of course) starters[row.id] = row.starter;
