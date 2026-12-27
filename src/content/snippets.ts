export function todo(n: number) {
  return `import React, {useState, useRef, useEffect} from 'react';
import {View, Text, Button, TextInput, FlatList, Pressable} from 'react-native';
${n >= 4 ? `import Storage from '@react-native-async-storage/async-storage';` : ""}

type Task = { id: number; title: string; done: boolean };

export default function App() {
  const [title, setTitle] = useState('');
${
  n > 0
    ? `  const [tasks, setTasks] = useState<Task[]>([]);
  const nextId = useRef(1);`
    : ""
}
${
  n >= 3
    ? `  const [edit, setEdit] = useState<number|null>(null);
  const [filter, setFilter] = useState('All');`
    : ""
}
${
  n >= 4
    ? `  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('Loading...');
  useEffect(() => {
    Storage.getItem('lab-tasks').then(raw => {
      const rows: Task[] = JSON.parse(raw || '[]');
      nextId.current = Math.max(0, ...rows.map(t => t.id)) + 1;
      setTasks(rows);
      setReady(true);
    }).catch(() => setStatus('Could not read tasks'));
  }, []);
  useEffect(() => {
    if (!ready) return;
    setStatus('Saving...');
    Storage.setItem('lab-tasks', JSON.stringify(tasks))
      .then(() => setStatus('Saved'))
      .catch(() => setStatus('Save failed'));
  }, [tasks, ready]);
  if (!ready) return <Text style={{margin: 60}}>{status}</Text>;`
    : ""
}
${
  n > 0
    ? `  function save() {
    if (!title.trim()) return;
    ${
      n >= 3
        ? `if (edit !== null) {
      setTasks(tasks.map(t => t.id === edit ? {...t, title: title.trim()} : t));
      setEdit(null);
    } else `
        : ""
    }{
      setTasks([...tasks, {id: nextId.current++, title: title.trim(), done: false}]);
    }
    setTitle('');
  }`
    : ""
}
  return <View style={{flex: 1, padding: 24, paddingTop: 68}}>
    <Text style={{fontSize: 26}}>My tasks</Text>
    <TextInput style={{padding: 12}} value={title}
      onChangeText={setTitle} placeholder="New task" />
    ${
      n === 0
        ? "<Text>{title}</Text>"
        : `<Button title=${n >= 3 ? `{edit === null ? 'Add' : 'Update'}` : '"Add"'} onPress={save} />
    ${n >= 4 ? "<Text>{status}</Text>" : ""}
    ${
      n >= 3
        ? `<View style={{flexDirection:'row'}}>
      {['All','Active','Done'].map(f =>
        <Button key={f} title={f} disabled={filter === f}
          onPress={() => setFilter(f)} />)}
    </View>`
        : ""
    }
    <FlatList data={tasks${n >= 3 ? `.filter(t => filter === 'All' || t.done === (filter === 'Done'))` : ""}}
      keyExtractor={t => String(t.id)}
      renderItem={({item}) => ${
        n < 2
          ? "<Text>{item.title}</Text>"
          : `<View style={{marginTop: 12}}>
        <Pressable onPress={() => setTasks(tasks.map(t =>
          t.id === item.id ? {...t, done: !t.done} : t))}>
          <Text>{item.done ? '✓ ' : '○ '}{item.title}</Text>
        </Pressable>
        ${
          n >= 3
            ? `<Button title="Edit" onPress={() => {
          setEdit(item.id); setTitle(item.title);
        }} />`
            : ""
        }
        <Button title="Delete" onPress={() => {
          setTasks(tasks.filter(t => t.id !== item.id));
          ${n >= 3 ? `if (edit === item.id) { setEdit(null); setTitle(''); }` : ""}
        }} />
      </View>`
      }} />`
    }
  </View>;
}`.replace(/\n +\n/g, "\n");
}
export function weather(n: number) {
  return `import React, {useState} from 'react';
import {View, Text, TextInput, Button} from 'react-native';

function Card({city, temp}: {city: string; temp: number}) {
  return <Text style={{fontSize: 24}}>{city} · {temp}°C</Text>;
}
${n > 0 ? `const forecast: Record<string, number> = {cairo: 25, dubai: 31, riyadh: 28};` : ""}
export default function App() {
  ${
    n > 0
      ? `const [query, setQuery] = useState('Cairo');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('Search for a city');
  const [busy, setBusy] = useState(false);
  ${n >= 3 ? `const [offline, setOffline] = useState(false);` : ""}
  async function search() {
    const key = query.trim().toLowerCase();
    setCity('');
    if (!key) return setMessage('Enter a city');
    ${
      n >= 2
        ? `setBusy(true);
    setMessage('Loading…');`
        : ""
    }
    try {
      ${n >= 2 ? `await new Promise(resolve => setTimeout(resolve, 800));` : ""}
      ${n >= 3 ? `if (offline) throw Error('Offline');` : ""}
      if (typeof forecast[key] !== 'number') return setMessage('No results');
      setCity(key);
      setMessage('');
    } catch {
      ${n >= 3 ? "setOffline(false);" : ""}
      setMessage('Offline');
    } finally { setBusy(false); }
  }`
      : ""
  }
  return <View style={{padding: 32, paddingTop: 72}}>
    <Text>Weather · Demo data</Text>
    ${
      n === 0
        ? '<Card city="Cairo" temp={25} />'
        : `<TextInput value={query} onChangeText={setQuery} editable={!busy} />
    ${
      n >= 3
        ? `<Button title={offline ? 'Offline enabled' : 'Simulate offline'}
      disabled={busy} onPress={() => setOffline(!offline)} />`
        : ""
    }
    <Button title={message === 'Offline' ? 'Retry' : 'Search'}
      disabled={busy} onPress={search} />
    {city ? <Card city={city} temp={forecast[city]} /> : <Text>{message}</Text>}`
    }
  </View>;
}`;
}
import { login, notes, movies, chat } from "./apps";
export const sourceFor = (p: number, n: number) =>
  [todo, weather, login, notes, movies, chat][p](n);
