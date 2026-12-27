function page(title: string, state: string, body: string) {
  return `import React, {useState, useRef} from "react";
import {ScrollView, View, Text, TextInput, Button, Pressable} from "react-native";

export default function App() {
  ${state}
  return <ScrollView style={{padding:14, paddingTop:42, backgroundColor:"#f6f6ff"}}>
    <View style={{gap:12, padding:12}}>
      <Text style={{fontSize:24, fontWeight:"700",color:"#232044"}}>${title}</Text>
      ${body}
    </View>
  </ScrollView>
}`;
}
const field =
  'style={{backgroundColor:"#ffffff",borderRadius:10,padding:12,color:"#252443"}}';
export function login(n: number) {
  return page(
    "Welcome back",
    `const [user,setUser] = useState("");
  ${
    n
      ? `const [pin,setPin] = useState("");
  const valid = user.trim().length > 0 && /^\\d{4}$/.test(pin);`
      : ""
  }
  ${
    n >= 2
      ? `const [status,setStatus] = useState("");
  function submit(){
    setStatus(pin === "2468" ? "Welcome " + user.trim() : "Try again");
  }`
      : ""
  }`,
    `${n === 3 ? ' {status.startsWith("Welcome") ? <View><Text>{status}</Text><Button title="Sign out" onPress={()=>{setUser("");setPin("");setStatus("")}} /></View> : <View style={{gap:12}}>' : ""}
      <Text>Demo only · use fictional values</Text>
      <TextInput ${field} placeholder="Nickname" value={user} onChangeText={setUser}/>
      ${
        n
          ? `<TextInput ${field} placeholder="Demo PIN · 2468" maxLength={4} value={pin} onChangeText={setPin}/>
      <Button title="Sign in" disabled={!valid} onPress={${n >= 2 ? "submit" : "()=>{}"}}/>
      <Text>{${n >= 2 ? "status" : 'valid ? "Ready" : "Enter a name and four digits"'}}</Text>`
          : '<Text>Hello {user.trim() || "guest"}</Text>'
      }
      ${n === 3 ? "</View>}" : ""}`,
  );
}
export function notes(n: number) {
  return page(
    "My notes",
    `const [draft,setDraft] = useState("");
  ${
    n
      ? `const [notes,setNotes] = useState<{id:number,text:string}[]>([]);
  const serial = useRef(1);
  ${n >= 2 ? 'const [query,setQuery] = useState("");' : ""}
  ${n === 3 ? "const [editing,setEditing] = useState<number|null>(null);" : ""}
  function save(){
    const text = draft.trim();
    if(!text) return;
    ${n === 3 ? "if(editing !== null){ setNotes(notes.map(a=>a.id===editing?{...a,text}:a)); setEditing(null); } else " : ""}setNotes([{id:serial.current++,text},...notes]);
    setDraft("");
  }`
      : ""
  }`,
    `<TextInput ${field} placeholder="New note" value={draft} onChangeText={setDraft}/>
      <Text>{draft.length} characters</Text>
      ${
        n
          ? `<Button title="Save note" onPress={save}/>
      ${n >= 2 ? `<TextInput ${field} placeholder="Find notes" value={query} onChangeText={setQuery}/>` : ""}
      {notes${n >= 2 ? ".filter(a=>a.text.toLowerCase().includes(query.trim().toLowerCase()))" : ""}.map(note=>
        <View key={note.id} style={{gap:6,padding:12,backgroundColor:"#fff2ce"}}>
          <Text>{note.text}</Text>
          ${
            n === 3
              ? `<Button title="Edit" onPress={()=>{setEditing(note.id);setDraft(note.text)}}/>
          <Button title="Delete" onPress={()=>{
            setNotes(notes.filter(a=>a.id!==note.id));
            if(editing===note.id){setEditing(null);setDraft("")}
          }}/>`
              : ""
          }
        </View>)}`
          : ""
      }`,
  );
}
export function movies(n: number) {
  return page(
    "Movie night",
    `const catalog = [
    {id:1,title:"Quiet Sky",stars:5,story:"A pilot maps a hidden island."},
    {id:2,title:"Last Tram",stars:4,story:"Two strangers race across Cairo."},
    {id:3,title:"Blue Orbit",stars:3,story:"A gardener lands on a distant moon."}
  ];
  ${n ? 'const [query,setQuery] = useState("");' : ""}
  ${
    n >= 2
      ? `const [selected,setSelected] = useState<number|null>(null);
  const chosen = catalog.find(m=>m.id===selected);`
      : ""
  }
  ${
    n === 3
      ? `const [favorites,setFavorites] = useState<number[]>([]);
  const [only,showOnly] = useState(false);
  function toggle(id:number){
    setFavorites(favorites.includes(id) ? favorites.filter(v=>v!==id) : [...favorites,id]);
  }`
      : ""
  }
  const visible = catalog${n ? ".filter(movie=>movie.title.toLowerCase().includes(query.trim().toLowerCase()))" : ""}${n === 3 ? ".filter(m=>!only || favorites.includes(m.id))" : ""};`,
    `${
      n >= 2
        ? `{chosen ? <View><Text>{chosen.title}</Text><Text>{chosen.story}</Text>
        <Button title="Back" onPress={()=>setSelected(null)}/></View> : <View style={{gap:12}}>`
        : ""
    }
      ${n ? `<TextInput ${field} placeholder="Search titles" value={query} onChangeText={setQuery}/>` : ""}
      ${n === 3 ? '<Button title={only?"Show all":"Show saved"} onPress={()=>showOnly(!only)}/>' : ""}
      {!visible.length && <Text>No movies found</Text>}
      {visible.map(movie=><View key={movie.id} style={{padding:14,gap:6,borderRadius:14,backgroundColor:"#302b5b"}}>
        <Text style={{color:"white"}}>{movie.title}</Text>
        <Text style={{color:"#ffe56c"}}>{"★".repeat(movie.stars)}</Text>
        ${n >= 2 ? '<Button title="Details" onPress={()=>setSelected(movie.id)}/>' : ""}
        ${n === 3 ? '<Button title={favorites.includes(movie.id)?"Remove":"Save"} onPress={()=>toggle(movie.id)}/>' : ""}
      </View>)}
      ${n >= 2 ? "</View>}" : ""}`,
  );
}
export function chat(n: number) {
  return page(
    "Studio chat",
    `const [items,setItems] = useState([
    {mine:true,text:"Hi!"},
    {mine:false,text:"What shall we build?"}
  ]);
  ${n ? 'const [draft,setDraft] = useState("");' : ""}
  ${n >= 2 ? "const [pending,setPending] = useState(false);" : ""}
  ${
    n
      ? `function send(){
    if(!draft.trim())return;
    setItems([...items,{mine:true,text:draft.trim()}]);
    setDraft("");
    ${
      n >= 2
        ? `setPending(true);
    setTimeout(()=>{
      setItems(prev=>[...prev,{mine:false,text:"Let's try a component!"}]);
      setPending(false);
    },650);`
        : ""
    }
  }`
      : ""
  }`,
    `<Text>Local demo · scripted replies</Text>
      {!items.length && <Text>Start a conversation</Text>}
      {items.map((item,i)=><View key={i} style={{alignItems:item.mine ? "flex-end" : "flex-start"}}>
        <Text style={{color:"#22213f",padding:12,borderRadius:14,backgroundColor:item.mine?"#dcd3ff":"#d1f7eb"}}>{item.text}</Text>
      </View>)}
      ${n >= 2 ? "{pending && <Text>Typing…</Text>}" : ""}
      ${
        n
          ? `<TextInput ${field} placeholder="Message" value={draft} onChangeText={setDraft}/>
      <Button title="Send" ${n >= 2 ? "disabled={pending}" : ""} onPress={send}/>`
          : ""
      }
      ${n === 3 ? '<Button title="Clear" disabled={pending} onPress={()=>setItems([])}/>' : ""}`,
  );
}
