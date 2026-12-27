import { lessonRoute } from "../content/v7/catalog";
import { Translation } from "../locales/Translation";
import { useState, useEffect, useRef, ReactNode } from "react";
import {
  RotateCcw,
  Plus,
  Minus,
  CloudSun,
  LoaderCircle,
  History,
  Send,
  ShieldCheck,
} from "lucide-react";
import { byId as catalogLesson } from "../content/catalog";
import { CopyButton } from "../components/CopyButton";
import Prism from "../components/prism";
export function Code({
  code,
  full = false,
  label,
}: {
  code: string;
  full?: boolean;
  label?: string;
}) {
  return (
    <div className="code">
      <div className="bar">
        <span>{label ?? (full ? "App.tsx" : "Example · TSX")}</span>
        <CopyButton text={code} compact />
      </div>
      <pre tabIndex={0}>
        <code
          dangerouslySetInnerHTML={{
            __html: Prism.highlight(code, Prism.languages.tsx, "tsx"),
          }}
        />
      </pre>
    </div>
  );
}
function options(values: string[], v: string, change: (v: string) => void) {
  return (
    <div className="flex wrap">
      {values.map((x) => (
        <button
          className={v === x ? "selected" : "sub"}
          key={x}
          onClick={() => change(x)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
function slider(
  title: string,
  val: number,
  set: (n: number) => void,
  min = 0,
  max = 64,
) {
  return (
    <label className="slide">
      {title} <b>{val}</b>
      <input
        type="range"
        min={min}
        max={max}
        value={val}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  );
}
function select(
  name: string,
  values: string[],
  val: string,
  set: (s: string) => void,
) {
  return (
    <label>
      {name}
      <select value={val} onChange={(e) => set(e.target.value)}>
        {values.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export function Demo({ id }: { id: number }) {
  const [key, set] = useState(1);
  return (
    <section className="panel lab">
      <div className="bar">
        <strong>Interactive example</strong>
        <button onClick={() => set((k) => k + 1)}>
          <RotateCcw />
          Reset
        </button>
      </div>
      <Example id={id} key={key} />
    </section>
  );
}
function Example({ id }: { id: number }) {
  const [x, X] = useState(
      (
        { 3: 1, 10: 0, 15: 3, 16: 10, 17: 14, 18: 24 } as Record<number, number>
      )[id] ?? 2,
    ),
    [y, Y] = useState(id === 10 ? 0 : 12),
    [a, A] = useState(
      (
        {
          4: "name",
          5: "map",
          7: "number",
          9: "Omar",
          11: "General",
          12: "Hello world",
          13: "",
          16: "row",
          19: "200",
          20: "Success",
        } as Record<number, string>
      )[id] ?? "",
    ),
    [b, B] = useState("center"),
    [c, C] = useState("center"),
    [on, toggle] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  let controls: ReactNode,
    display: ReactNode,
    code = "";
  const user = { name: "Omar", city: "Cairo", age: 24 },
    list = ["Cairo", "Riyadh", "Dubai"];
  const boxes = (v: (string | number)[]) => (
    <div className="flex wrap">
      {v.map((e, i) => (
        <span
          key={i}
          className={"tile " + (id === 3 && i === x ? "marked" : "")}
        >
          {e}
        </span>
      ))}
    </div>
  );
  const text = (v: string) => (
    <input
      aria-label="Example text"
      value={v}
      placeholder="Type here"
      maxLength={20}
      onChange={(e) => A(e.target.value)}
    />
  );
  switch (id) {
    case 1:
      controls = slider("quantity", x, X, 1, 10);
      display = `10 × ${x} = ${10 * x} EGP`;
      code = `const price = 10;\nlet quantity = ${x};\nconst total = price * quantity;`;
      break;
    case 2:
      controls = slider("n", x, X, 0, 12);
      display = `double(${x}) = ${2 * x}`;
      code = `function double(n: number) {\n  return n * 2;\n}\ndouble(${x});`;
      break;
    case 3:
      controls = slider("index", x, X, 0, 2);
      display = (
        <>
          {boxes(list)}
          <small>
            cities[{x}] = {list[x]}
          </small>
        </>
      );
      code = `const cities = ["Cairo", "Riyadh", "Dubai"];\nconst city = cities[${x}];`;
      break;
    case 4:
      controls = options(Object.keys(user), a, A);
      display = String(user[a as keyof typeof user]);
      code = `const user = { name: "Omar", city: "Cairo", age: 24 };\nconst result = user["${a}"];`;
      break;
    case 5:
      controls = options(["map", "filter"], a, A);
      display = (
        <>
          {boxes([1, 2, 3, 4])}
          <small>{a === "map" ? "Double" : "Even numbers"}</small>
          {boxes(a === "map" ? [2, 4, 6, 8] : [2, 4])}
        </>
      );
      code = `const nums = [1, 2, 3, 4];\nnums.${a}(n => n ${a === "map" ? "* 2" : "% 2 === 0"});`;
      break;
    case 6:
      display = (
        <>
          {a || "Ready"}
          <button
            className="primary"
            disabled={on}
            onClick={() => {
              toggle(true);
              A("Pending…");
              timer.current = window.setTimeout(() => {
                A("Done");
                toggle(false);
              }, 1200);
            }}
          >
            Run
          </button>
        </>
      );
      code = `async function run() {\n  const result = await new Promise(resolve =>\n    setTimeout(() => resolve("Done"), 1200)\n  );\n  console.log(result);\n} \nrun();`;
      break;
    case 7:
      controls = options(["number", "string"], a, A);
      display =
        a === "number" ? "✓ Valid number" : "Type error · expected number";
      code = `const age: number = ${a === "number" ? 24 : '"24"'};`;
      break;
    case 8:
      controls = slider("Components", x, X, 1, 4);
      display = boxes(Array(x).fill("Hello"));
      code = `function Greeting() { return <Text>Hello</Text>; }\n<View>\n${"  <Greeting />\n".repeat(x)}</View>`;
      break;
    case 9:
    case 12:
    case 13:
      controls = id === 13 ? null : text(a);
      display =
        id === 13 ? (
          <>
            {text(a)}
            <small>
              State · {JSON.stringify(a)} ({a.length}/20)
            </small>
          </>
        ) : (
          <span className="tile">
            {id === 9 ? "Hello " : ""}
            {a}
          </span>
        );
      code =
        id === 9
          ? `function Hello({name}: {name: string}) {\n  return <Text>Hello {name}</Text>;\n}\n<Hello name={${JSON.stringify(a)}} />`
          : id === 12
            ? `<View style={{padding: 16}}>\n  <Text>{${JSON.stringify(a)}}</Text>\n</View>`
            : `const [value, setValue] = useState("");\n<TextInput value={value} maxLength={20}\n  onChangeText={setValue} />\n// value = ${JSON.stringify(a)}`;
      break;
    case 10:
      display = (
        <>
          <div className="flex">
            <button
              className="sub"
              aria-label="Decrease"
              onClick={() => {
                Y(x);
                X(x - 1);
              }}
            >
              <Minus />
            </button>
            <b style={{ minWidth: 72 }}>{x}</b>
            <button
              className="primary"
              aria-label="Increase"
              onClick={() => {
                Y(x);
                X(x + 1);
              }}
            >
              <Plus />
            </button>
          </div>
          <small>
            Previous {y} · Current {x}
          </small>
        </>
      );
      code = `const [count, setCount] = useState(0);\n<View>\n  <Button title="−" onPress={() => setCount(c => c - 1)} />\n  <Text>{count}</Text>\n  <Button title="+" onPress={() => setCount(c => c + 1)} />\n</View>`;
      break;
    case 11:
      controls = options(["General", "Tech", "Travel"], a, (v) => {
        if (v !== a) {
          B(a);
          A(v);
        }
      });
      display = (
        <>
          {b !== "center" && <small>Disconnected · {b}</small>}Connected · {a}
        </>
      );
      code = `const room = "${a}";\nuseEffect(() => {\n  connect(room);\n  return () => disconnect(room);\n}, [room]);`;
      break;
    case 14:
      display = (
        <button className={on ? "primary" : "sub"} onClick={() => toggle(!on)}>
          {on ? "On" : "Off"}
        </button>
      );
      code = `const [on, setOn] = useState(false);\n<Pressable onPress={() => setOn(v => !v)}>\n  <Text>{on ? 'On' : 'Off'}</Text>\n</Pressable>`;
      break;
    case 15:
      controls = slider("List size", x, X, 1, 6);
      display = (
        <div className="stack">
          {Array.from({ length: x }, (_, i) => (
            <span className="tile" key={i}>
              Task {i + 1}
            </span>
          ))}
        </div>
      );
      code = `const tasks = Array.from({length: ${x}}, (_, i) => "Task " + (i+1));\n<FlatList data={tasks} keyExtractor={item => item}\n  renderItem={({item}) => <Text>{item}</Text>} />`;
      break;
    case 16:
      controls = (
        <>
          {select(
            "flexDirection",
            ["row", "column", "row-reverse", "column-reverse"],
            a,
            A,
          )}
          {select(
            "justifyContent",
            [
              "flex-start",
              "center",
              "flex-end",
              "space-around",
              "space-between",
            ],
            b,
            B,
          )}
          {select("alignItems", ["flex-start", "center", "flex-end"], c, C)}
          {slider("gap", x, X, 0, 20)}
        </>
      );
      display = (
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 204,
            flexDirection: a as any,
            justifyContent: b,
            alignItems: c,
            gap: x,
          }}
        >
          {[1, 2, 3].map((n) => (
            <span className="tile" key={n}>
              {n}
            </span>
          ))}
        </div>
      );
      code = `<View style={{height: 204, flexDirection: '${a}',\n  justifyContent: '${b}', alignItems: '${c}', gap: ${x}}}>\n  {[1,2,3].map(n => <Text key={n}>{n}</Text>)}\n</View>`;
      break;
    case 17:
      controls = (
        <>
          {slider("margin", x, X, 0, 32)}
          {slider("padding", y, Y, 0, 32)}
        </>
      );
      display = (
        <div style={{ border: "1px dashed var(--muted)" }}>
          <div
            style={{
              margin: x,
              padding: y,
              background: "#6551cf",
              color: "white",
            }}
          >
            Text
          </div>
        </div>
      );
      code = `<View style={{margin: ${x}, padding: ${y}, backgroundColor: '#6551cf'}}>\n  <Text style={{color: 'white'}}>Text</Text>\n</View>`;
      break;
    case 18:
      controls = slider("borderRadius", x, X);
      display = (
        <div
          style={{
            width: 128,
            height: 128,
            background: "#8364ff",
            borderRadius: x,
          }}
        />
      );
      code = `<View style={{width: 128, height: 128,\n  backgroundColor: '#8364ff', borderRadius: ${x}}} />`;
      break;
    case 19:
      controls = options(["200", "404", "Offline"], a, A);
      display =
        a === "200"
          ? '200 · {"city":"Cairo"}'
          : a === "404"
            ? "404 · Not found"
            : "Network error";
      code = `async function load() {\n  try {\n    const response = await fetch("https://example.org/city");\n    if (!response.ok) throw Error(String(response.status));\n    return await response.json();\n  } catch (err) { console.log(err); }\n}\n// Simulated: ${a}`;
      break;
    case 20:
      controls = options(["Loading", "Success", "Empty", "Error"], a, A);
      display =
        a === "Loading" ? (
          <LoaderCircle className="spin" />
        ) : a === "Success" ? (
          boxes(list)
        ) : a === "Empty" ? (
          "No cities found"
        ) : (
          "Could not load"
        );
      code = `const status = '${a}';\nconst labels = { Loading: 'Loading…', Empty: 'No cities found',\n  Error: 'Could not load', Success: 'Cairo, Riyadh, Dubai' };\n<Text>{labels[status]}</Text>`;
      break;
  }
  return (
    <>
      <div className="preview">{display}</div>
      {controls && <div className="controls">{controls}</div>}
      <Code code={code} />
    </>
  );
}
export function Api() {
  const [method, M] = useState("GET");
  const [path, P] = useState("/api/weather");
  const [city, C] = useState("Cairo");
  const [body, B] = useState('{"title":"Learn React"}');
  const [scenario, S] = useState("Automatic");
  const [auth, A] = useState("None");
  const [loading, L] = useState(false);
  const [data, D] = useState<any>(null);
  const [tasks, T] = useState([{ id: 1, title: "Learn JSX" }]);
  const [history, H] = useState<
    { id: string; method: string; path: string; status: string; ms: number }[]
  >([]);
  const timer = useRef(0);
  const sequence = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const weather = path === "/api/weather";
  const profile = path === "/api/profile";
  const query = weather ? "?city=" + encodeURIComponent(city.trim()) : "";
  const resource =
    path === "/api/tasks" && !["GET", "POST"].includes(method) && tasks.length
      ? "/" + tasks[0].id
      : path;
  const urlPath = resource + query;

  function send() {
    L(true);
    D(null);
    let status = "200";
    let result: any;
    let update = tasks;
    if (scenario !== "Automatic") {
      status = scenario;
    } else if (weather) {
      if (method !== "GET") status = "405";
      else if (!city.trim()) status = "400";
      else if (
        !["Cairo", "Riyadh", "Dubai"].some(
          (value) => value.toLowerCase() === city.trim().toLowerCase(),
        )
      )
        status = "404";
      else
        result = {
          city: city.trim(),
          temperature: city.trim().toLowerCase() === "cairo" ? 25 : 31,
          condition: "Sunny",
        };
    } else if (profile) {
      if (method !== "GET") status = "405";
      else if (auth !== "Bearer demo-token") status = "401";
      else
        result = {
          id: "u-001",
          name: "Alex Hassan",
          track: "professional",
          signedIn: true,
        };
    } else if (method === "GET") {
      result = tasks;
    } else if (method === "DELETE") {
      if (!tasks.length) status = "404";
      else {
        result = tasks[0];
        update = tasks.slice(1);
      }
    } else {
      try {
        const { title } = JSON.parse(body);
        if (typeof title !== "string" || !title.trim()) throw Error();
        if (method === "POST") {
          status = "201";
          result = { id: (tasks.at(-1)?.id || 0) + 1, title };
          update = [...tasks, result];
        } else if (tasks.length) {
          result = { ...tasks[0], title };
          update = [result, ...tasks.slice(1)];
        } else status = "404";
      } catch {
        status = "400";
      }
    }
    const error: Record<string, string> = {
      "400": "Bad request",
      "401": "Unauthorized",
      "403": "Forbidden",
      "404": "Not found",
      "405": "Method not allowed",
      "429": "Too many requests",
      "500": "Internal server error",
      Offline: "Network unavailable",
    };
    const reqNumber = ++sequence.current;
    const requestId = "req-" + String(reqNumber).padStart(3, "0");
    const bodyJson = JSON.stringify(
      result ?? { error: error[status] },
      null,
      2,
    );
    const ms = 540 + ((reqNumber * 97) % 260);
    const requestMethod = method;
    const requestPath = path;
    timer.current = window.setTimeout(() => {
      T(update);
      D({
        status,
        result: result ?? { error: error[status] },
        weather,
        profile,
        ms,
        bytes: bodyJson.length,
        requestId,
        method: requestMethod,
        path: requestPath,
      });
      H((prev) =>
        [
          {
            id: requestId,
            method: requestMethod,
            path: requestPath + query,
            status,
            ms,
          },
          ...prev,
        ].slice(0, 6),
      );
      L(false);
    }, 750);
  }
  function resetLab() {
    clearTimeout(timer.current);
    L(false);
    D(null);
    T([{ id: 1, title: "Learn JSX" }]);
    B('{"title":"Learn React"}');
    C("Cairo");
    S("Automatic");
    A("None");
    M("GET");
    P("/api/tasks");
    H([]);
  }
  function replay(entry: { method: string; path: string }) {
    const base = entry.path.split("?")[0];
    const queryPart = entry.path.split("?")[1];
    const nextPath = base.startsWith("/api/tasks/") ? "/api/tasks" : base;
    P(nextPath);
    M(entry.method);
    S("Automatic");
    if (nextPath === "/api/weather" && queryPart?.startsWith("city=")) {
      try {
        C(decodeURIComponent(queryPart.slice(5)));
      } catch {}
    }
  }
  const messages: Record<string, string> = {
    "400":
      "Check the city name or supply valid JSON with a text title for the task.",
    "401":
      "Sign in with the Authorization selector to call this protected endpoint.",
    "403": "This account does not have permission for the request.",
    "404": "Resource not found. Try a listed city or add a task first.",
    "405":
      "This endpoint does not allow that method. Check the contract and choose a supported verb.",
    "429":
      "Too many requests. Wait before trying again, then retry the request.",
    "500": "The server encountered an error. Try again later.",
    Offline:
      "The network failed before a response arrived. Reconnect and retry.",
  };
  const relatedLessons = [
    catalogLesson(19),
    catalogLesson(20),
    catalogLesson("m08-v3-01"),
    catalogLesson("m08-l21"),
  ].filter(Boolean);
  return (
    <div className="stack apiLab">
      <section className="panel padded stack apiHero">
        <div className="flex wrap">
          <div className="grow stack">
            <div className="eyebrow">
              <Send size={16} aria-hidden="true" /> API Lab · contracts
            </div>
            <h2>Request simulator</h2>
            <Translation k="api">
              {
                "This simulator uses sample data. Changes last until you leave the lab. Updates and deletions apply to the first task in the list."
              }
            </Translation>
          </div>
          <a className="sub" href="#path/m08">
            Networking &amp; Data module
          </a>
        </div>
        <div className="flex wrap apiLessonLinks">
          <small>Practice alongside</small>
          {relatedLessons.map((lesson) => (
            <a
              className="sub"
              key={lesson!.id}
              href={"#lesson/" + lessonRoute(lesson!.id)}
            >
              {lesson!.name}
            </a>
          ))}
          <a className="link" href="#roadmap/m08">
            P08 Roadmap node
          </a>
        </div>
      </section>

      <div className="apiGrid">
        <section className="panel padded stack apiRequestPanel">
          <div className="flex wrap">
            <div className="grow">
              <h3>Request</h3>
              <small>
                Pick an endpoint, method and failure scenario. Nothing leaves
                this browser.
              </small>
            </div>
            <button type="button" className="sub" onClick={resetLab}>
              <RotateCcw size={14} aria-hidden="true" /> Reset lab
            </button>
          </div>
          <fieldset disabled={loading} className="stack apiFields">
            <div className="flex wrap apiSelects">
              {select(
                "Method",
                ["GET", "POST", "PUT", "PATCH", "DELETE"],
                method,
                M,
              )}
              {select(
                "Endpoint",
                ["/api/weather", "/api/tasks", "/api/profile"],
                path,
                P,
              )}
              {select(
                "Response",
                ["Automatic", ...Object.keys(messages)],
                scenario,
                S,
              )}
              {select("Authorization", ["None", "Bearer demo-token"], auth, A)}
            </div>
            {weather ? (
              <label>
                City · Cairo, Riyadh or Dubai
                <input value={city} onChange={(e) => C(e.target.value)} />
              </label>
            ) : profile ? (
              <small className="apiHint">
                <ShieldCheck size={14} aria-hidden="true" />{" "}
                {auth === "Bearer demo-token"
                  ? "Demo bearer token attached. GET returns the profile."
                  : "Protected endpoint. Choose Bearer demo-token to avoid 401 Unauthorized."}
              </small>
            ) : (
              !["GET", "DELETE"].includes(method) && (
                <label>
                  JSON body
                  <textarea value={body} onChange={(e) => B(e.target.value)} />
                </label>
              )
            )}
            <div className="apiUrlPreview" aria-label="Request preview">
              <span className="apiMethodPill">{method}</span>
              <code>https://api.nativedev.local{urlPath}</code>
            </div>
            <div className="flex wrap">
              <button
                className="primary"
                type="button"
                onClick={send}
                disabled={loading}
              >
                <Send size={15} aria-hidden="true" />
                {loading
                  ? "Sending…"
                  : data?.result?.error
                    ? "Retry request"
                    : "Send request"}
              </button>
              <small>
                {scenario === "Automatic"
                  ? "Automatic validates the method, input and authorization before responding."
                  : "Scenario override returns the selected status or network failure."}
              </small>
            </div>
          </fieldset>
        </section>

        <div className="stack apiResponseColumn">
          <section
            className="panel padded stack apiResponsePanel"
            aria-live="polite"
          >
            {loading ? (
              <div className="preview apiLoading" role="status">
                <LoaderCircle className="spin" />
                <small>Sending request…</small>
              </div>
            ) : data ? (
              <>
                <div className="flex wrap">
                  <h3 className="grow">Response · {data.status}</h3>
                  <span
                    className={
                      "apiStatusPill " + (data.result.error ? "error" : "ok")
                    }
                  >
                    {data.result.error ? "Error" : "Success"}
                  </span>
                </div>
                <dl className="apiMeta">
                  <div>
                    <dt>Status</dt>
                    <dd>{data.status}</dd>
                  </div>
                  <div>
                    <dt>Latency</dt>
                    <dd>{data.ms} ms</dd>
                  </div>
                  <div>
                    <dt>Size</dt>
                    <dd>{data.bytes} B</dd>
                  </div>
                  <div>
                    <dt>Request ID</dt>
                    <dd>{data.requestId}</dd>
                  </div>
                </dl>
                <div className="apiResponseHeaders">
                  <small>Response headers</small>
                  <code>content-type: application/json</code>
                  <code>x-request-id: {data.requestId}</code>
                  <code>cache-control: no-store</code>
                </div>
                <div className="copyableBlock">
                  <div className="copyableBlockBar">
                    <span>Response JSON</span>
                    <CopyButton
                      text={JSON.stringify(data.result, null, 2)}
                      compact
                    />
                  </div>
                  <pre>{JSON.stringify(data.result, null, 2)}</pre>
                </div>
                <Translation
                  k={messages[data.status] ? data.status : "success"}
                >
                  {messages[data.status] ||
                    "The request succeeded. Store the response in state to update the screen."}
                </Translation>
                {data.weather && !data.result.error && (
                  <div className="preview apiWeatherPreview">
                    <CloudSun />
                    {data.result.city} · {data.result.temperature}°C
                  </div>
                )}
                {data.profile && !data.result.error && (
                  <div className="preview apiWeatherPreview">
                    <ShieldCheck />
                    {data.result.name} · {data.result.track} track
                  </div>
                )}
              </>
            ) : (
              <div className="stack apiEmptyResponse">
                <div className="eyebrow">
                  <Send size={15} aria-hidden="true" /> Response
                </div>
                <h3>No request sent yet</h3>
                <small>
                  Choose a method and endpoint, then press Send request. You
                  will see the status, latency, response headers and JSON body
                  here, and every attempt is added to the request history.
                </small>
              </div>
            )}
          </section>

          <section className="panel padded stack apiHistoryPanel">
            <div className="flex wrap">
              <div className="grow">
                <h3>
                  <History size={16} aria-hidden="true" /> Request history
                </h3>
                <small>Latest six requests in this session</small>
              </div>
              <button
                type="button"
                className="sub"
                disabled={!history.length}
                onClick={() => H([])}
              >
                Clear
              </button>
            </div>
            {history.length ? (
              <ul className="apiHistoryList">
                {history.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      className="sub"
                      aria-label={"Replay " + entry.method + " " + entry.path}
                      onClick={() => replay(entry)}
                    >
                      <span className="apiMethodPill">{entry.method}</span>
                      <code>{entry.path}</code>
                      <span
                        className={
                          "apiHistoryStatus " +
                          (Number(entry.status) >= 200 &&
                          Number(entry.status) < 300
                            ? "ok"
                            : "error")
                        }
                      >
                        {entry.status}
                      </span>
                      <small>{entry.ms} ms</small>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <small>
                No requests yet. Send a request to start building your offline
                log.
              </small>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
