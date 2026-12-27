import { references } from "../content/reference";

export type CompletionKind =
  | "component"
  | "hook"
  | "prop"
  | "style"
  | "value"
  | "keyword"
  | "snippet"
  | "variable";

export type CompletionItem = {
  label: string;
  detail: string;
  kind: CompletionKind;
  insertText: string;
  cursorBack?: number;
  doc?: string;
};

export type CodeContext = "tag" | "props" | "style" | "value" | "expression";

const CURSOR_MARKER = "\u2038";

const KEYWORDS = [
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "import",
  "export",
  "from",
  "default",
  "async",
  "await",
  "new",
  "try",
  "catch",
  "finally",
  "throw",
  "typeof",
  "instanceof",
  "null",
  "undefined",
  "true",
  "false",
  "this",
];

const HOOKS = [
  "useState",
  "useEffect",
  "useRef",
  "useMemo",
  "useCallback",
  "useContext",
  "useReducer",
];

const GLOBALS = [
  "React",
  "console",
  "Math",
  "JSON",
  "Object",
  "Array",
  "Promise",
  "Error",
  "StyleSheet",
  "Alert",
  "Platform",
];

const STYLE_PROPS = [
  "display",
  "flex",
  "flexDirection",
  "flexWrap",
  "justifyContent",
  "alignItems",
  "alignSelf",
  "gap",
  "rowGap",
  "columnGap",
  "padding",
  "paddingHorizontal",
  "paddingVertical",
  "paddingTop",
  "paddingBottom",
  "paddingLeft",
  "paddingRight",
  "margin",
  "marginHorizontal",
  "marginVertical",
  "marginTop",
  "marginBottom",
  "marginLeft",
  "marginRight",
  "width",
  "height",
  "minWidth",
  "maxWidth",
  "minHeight",
  "maxHeight",
  "backgroundColor",
  "color",
  "borderWidth",
  "borderColor",
  "borderRadius",
  "fontSize",
  "fontWeight",
  "fontFamily",
  "lineHeight",
  "letterSpacing",
  "textAlign",
  "position",
  "top",
  "right",
  "bottom",
  "left",
  "zIndex",
  "opacity",
  "overflow",
];

const STYLE_VALUES: Record<string, string[]> = {
  display: ["flex", "none"],
  flexDirection: ["row", "column", "row-reverse", "column-reverse"],
  flexWrap: ["nowrap", "wrap", "wrap-reverse"],
  justifyContent: [
    "flex-start",
    "center",
    "flex-end",
    "space-between",
    "space-around",
    "space-evenly",
  ],
  alignItems: ["stretch", "flex-start", "center", "flex-end", "baseline"],
  alignSelf: ["auto", "stretch", "flex-start", "center", "flex-end"],
  textAlign: ["auto", "left", "right", "center", "justify"],
  fontWeight: ["normal", "bold", "400", "500", "600", "700"],
  position: ["relative", "absolute"],
  overflow: ["visible", "hidden", "scroll"],
  resizeMode: ["cover", "contain", "stretch", "center", "repeat"],
  animationType: ["none", "slide", "fade"],
  barStyle: ["default", "light-content", "dark-content"],
};

type RawSnippet = {
  label: string;
  detail: string;
  insertText: string;
  doc?: string;
};

const RAW_SNIPPETS: RawSnippet[] = [
  {
    label: "useState state pair",
    detail: "const [value, setValue] = useState(initial)",
    insertText: `const [value, setValue] = useState(${CURSOR_MARKER});`,
  },
  {
    label: "useEffect effect",
    detail: "useEffect with cleanup",
    insertText: `useEffect(() => {\n  ${CURSOR_MARKER}\n  return () => {};\n}, []);`,
  },
  {
    label: "FlatList list",
    detail: "FlatList with keyExtractor and renderItem",
    insertText: `<FlatList\n  data={${CURSOR_MARKER}}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => <Text>{item.title}</Text>}\n/>`,
  },
  {
    label: "Pressable button",
    detail: "Pressable with onPress",
    insertText: `<Pressable onPress={${CURSOR_MARKER}}>\n  <Text>Continue</Text>\n</Pressable>`,
  },
  {
    label: "TouchableOpacity button",
    detail: "TouchableOpacity with onPress and activeOpacity",
    insertText: `<TouchableOpacity activeOpacity={0.8} onPress={${CURSOR_MARKER}}>\n  <Text>Continue</Text>\n</TouchableOpacity>`,
  },
  {
    label: "TextInput field",
    detail: "Controlled TextInput",
    insertText: `<TextInput\n  value={${CURSOR_MARKER}}\n  onChangeText={setValue}\n  placeholder="Type here"\n/>`,
  },
  {
    label: "View container",
    detail: "View with children",
    insertText: `<View style={{ ${CURSOR_MARKER} }}>\n  <Text>Hello</Text>\n</View>`,
  },
  {
    label: "fetch async request",
    detail: "Fetch, check response.ok and parse JSON",
    insertText: `const response = await fetch(${CURSOR_MARKER});\nif (!response.ok) throw Error("Request failed");\nconst data = await response.json();`,
  },
  {
    label: "try catch",
    detail: "Try/catch block",
    insertText: `try {\n  ${CURSOR_MARKER}\n} catch (error) {\n  console.error(error);\n}`,
  },
  {
    label: "component skeleton",
    detail: "Function component with JSX",
    insertText: `export default function Example() {\n  return (\n    <View>\n      ${CURSOR_MARKER}\n    </View>\n  );\n}`,
  },
  {
    label: "StyleSheet styles",
    detail: "StyleSheet.create({ ... })",
    insertText: `const styles = StyleSheet.create({\n  container: {\n    ${CURSOR_MARKER}\n  },\n});`,
  },
];

function fromMarker(text: string): { insertText: string; cursorBack: number } {
  const index = text.indexOf(CURSOR_MARKER);
  if (index < 0) return { insertText: text, cursorBack: 0 };
  const insertText = text.replace(CURSOR_MARKER, "");
  return { insertText, cursorBack: insertText.length - index };
}

const SNIPPETS: CompletionItem[] = RAW_SNIPPETS.map((snippet) => {
  const { insertText, cursorBack } = fromMarker(snippet.insertText);
  return {
    label: snippet.label,
    detail: snippet.detail,
    kind: "snippet",
    insertText,
    cursorBack,
    doc: snippet.doc,
  };
});

type Catalog = {
  components: CompletionItem[];
  props: CompletionItem[];
  hooks: CompletionItem[];
  keywords: CompletionItem[];
  globals: CompletionItem[];
  style: CompletionItem[];
  values: CompletionItem[];
};

let catalogCache: Catalog | null = null;

function catalog(): Catalog {
  if (catalogCache) return catalogCache;
  const propMap = new Map<string, CompletionItem>();
  for (const reference of references) {
    for (const prop of reference.props) {
      if (!propMap.has(prop.name)) {
        propMap.set(prop.name, {
          label: prop.name,
          detail: `${prop.type} · ${reference.name}`,
          kind: "prop",
          insertText: prop.name,
          doc: prop.detail,
        });
      }
    }
  }
  const components = references.map<CompletionItem>((reference) => ({
    label: reference.name,
    detail: `React Native component · lesson ${reference.lesson}`,
    kind: "component",
    insertText: reference.name,
    doc: reference.purpose,
  }));
  const hooks = HOOKS.map<CompletionItem>((hook) => ({
    label: hook,
    detail: "React hook",
    kind: "hook",
    insertText: hook,
  }));
  const keywords = KEYWORDS.map<CompletionItem>((keyword) => ({
    label: keyword,
    detail: "JavaScript keyword",
    kind: "keyword",
    insertText: keyword,
  }));
  const globals = GLOBALS.map<CompletionItem>((global) => ({
    label: global,
    detail: "JavaScript global",
    kind: "variable",
    insertText: global,
  }));
  const style = STYLE_PROPS.map<CompletionItem>((name) => ({
    label: name,
    detail: "Style property",
    kind: "style",
    insertText: name,
  }));
  const valueSet = new Set<string>();
  for (const values of Object.values(STYLE_VALUES)) {
    for (const value of values) valueSet.add(value);
  }
  for (const reference of references) {
    for (const prop of reference.props) {
      for (const value of prop.values ?? []) {
        if (value !== "true" && value !== "false") valueSet.add(value);
      }
    }
  }
  const values = [...valueSet].map<CompletionItem>((value) => ({
    label: value,
    detail: "Value suggestion",
    kind: "value",
    insertText: value,
  }));
  catalogCache = {
    components,
    props: [...propMap.values()],
    hooks,
    keywords,
    globals,
    style,
    values,
  };
  return catalogCache;
}

function declaredIdentifiers(code: string): CompletionItem[] {
  const names = new Set<string>();
  const patterns = [
    /\b(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g,
    /\b(?:const|let|var)\s*\[([^\]]+)\]/g,
    /\b(?:const|let|var)\s*\{([^}]+)\}/g,
  ];
  for (const pattern of patterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(code))) {
      for (const token of match[1].split(",")) {
        const clean = token
          .split(":")[0]
          .split("=")[0]
          .replace(/\.\.\./g, "")
          .trim();
        if (/^[A-Za-z_$][\w$]*$/.test(clean)) names.add(clean);
      }
    }
  }
  return [...names].map<CompletionItem>((name) => ({
    label: name,
    detail: "Identified in this code",
    kind: "variable",
    insertText: name,
  }));
}

function prefixMatch(text: string): { prefix: string; start: number } {
  const parts = text.split(/\n/);
  const line = parts[parts.length - 1];
  const match = /[A-Za-z_$][\w$]*$/.exec(line);
  const prefix = match?.[0] ?? "";
  return { prefix, start: text.length - prefix.length };
}

function valueContext(beforePrefix: string): string | null {
  const propMatch = /([A-Za-z_$][\w$]*)\s*[:=]\s*["']?[^"'\n}]*$/.exec(
    beforePrefix,
  );
  if (!propMatch) return null;
  const name = propMatch[1];
  if (STYLE_VALUES[name]) return name;
  for (const reference of references) {
    const prop = reference.props.find((p) => p.name === name);
    if (prop?.values) return name;
  }
  return null;
}

export function completionContext(
  code: string,
  cursor: number,
): { context: CodeContext; prefix: string; prefixStart: number } {
  const before = code.slice(0, cursor);
  const { prefix, start } = prefixMatch(before);
  const beforePrefix = before.slice(0, start);
  const lastStyleOpen = beforePrefix.lastIndexOf("style={{");
  if (
    lastStyleOpen >= 0 &&
    beforePrefix.indexOf("}}", lastStyleOpen) === -1
  ) {
    const prop = valueContext(beforePrefix);
    if (prop && /:\s*["']?[^"'\n}]*$/.test(beforePrefix.slice(lastStyleOpen))) {
      return { context: "value", prefix, prefixStart: start };
    }
    return { context: "style", prefix, prefixStart: start };
  }
  const lastLt = before.lastIndexOf("<");
  const lastGt = before.lastIndexOf(">");
  if (lastLt > lastGt) {
    const tagBody = before.slice(lastLt + 1);
    if (
      tagBody === "" ||
      tagBody === "/" ||
      /^\/?[A-Za-z][\w.]*$/.test(tagBody)
    ) {
      return { context: "tag", prefix, prefixStart: start };
    }
    const prop = valueContext(beforePrefix);
    if (prop && /["'][^"']*$/.test(beforePrefix)) {
      return { context: "value", prefix, prefixStart: start };
    }
    if (tagBody.startsWith("/")) {
      return { context: "tag", prefix, prefixStart: start };
    }
    return { context: "props", prefix, prefixStart: start };
  }
  const prop = valueContext(beforePrefix);
  if (prop && /["'][^"']*$/.test(beforePrefix)) {
    return { context: "value", prefix, prefixStart: start };
  }
  return { context: "expression", prefix, prefixStart: start };
}

function scoreItem(item: CompletionItem, prefix: string): number | null {
  if (!prefix) return 0;
  const label = item.label.toLowerCase();
  const query = prefix.toLowerCase();
  if (label === query) return 0;
  if (label.startsWith(query)) return 1;
  const initials = item.label
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[\s-]+/)
    .map((word) => word[0]?.toLowerCase() ?? "")
    .join("");
  if (initials.startsWith(query)) return 2;
  if (label.includes(query)) return 3;
  return null;
}

export function getCompletions(
  code: string,
  cursor: number,
  explicit = false,
): { items: CompletionItem[]; context: CodeContext; prefix: string } {
  const { context, prefix, prefixStart } = completionContext(code, cursor);
  const { prefix: boundedPrefix } = prefixMatch(code.slice(0, cursor));
  if (!boundedPrefix && !explicit && context === "expression") {
    return { items: [], context, prefix: "" };
  }
  const cat = catalog();
  let pool: CompletionItem[];
  if (context === "tag") {
    pool = cat.components;
  } else if (context === "props") {
    pool = cat.props;
  } else if (context === "style") {
    pool = cat.style;
  } else if (context === "value") {
    const propName = valueContext(code.slice(0, prefixStart));
    const values = propName
      ? STYLE_VALUES[propName] ??
        references
          .flatMap((reference) => reference.props)
          .find((prop) => prop.name === propName)?.values ??
        []
      : [];
    pool = values.map((value) => ({
      label: value,
      detail: "Allowed value",
      kind: "value" as const,
      insertText: value,
    }));
    if (!pool.length) pool = cat.values;
  } else {
    const declared = declaredIdentifiers(code);
    const isExpressionStart =
      /(?:^|[=(:,{[\s])\s*$/.test(code.slice(0, prefixStart)) ||
      prefix.length > 0;
    pool = [
      ...(boundedPrefix && boundedPrefix[0] === boundedPrefix[0].toUpperCase()
        ? cat.components
        : []),
      ...cat.hooks,
      ...declared,
      ...SNIPPETS,
      ...(isExpressionStart ? cat.keywords : []),
      ...cat.globals,
    ];
  }
  const seen = new Set<string>();
  const ranked: { item: CompletionItem; rank: number }[] = [];
  for (const item of pool) {
    const key = item.kind + ":" + item.label;
    if (seen.has(key)) continue;
    const score = scoreItem(item, boundedPrefix);
    if (score === null) continue;
    seen.add(key);
    ranked.push({ item, rank: score });
  }
  ranked.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    return a.item.label.localeCompare(b.item.label);
  });
  return {
    items: ranked.slice(0, 14).map((entry) => entry.item),
    context,
    prefix: boundedPrefix,
  };
}

export function applyCompletion(
  code: string,
  cursor: number,
  item: CompletionItem,
): { text: string; cursor: number } {
  const before = code.slice(0, cursor);
  const { prefix } = prefixMatch(before);
  const start = cursor - prefix.length;
  const insert = item.insertText;
  const text = code.slice(0, start) + insert + code.slice(cursor);
  const cursorBack = item.cursorBack ?? 0;
  return { text, cursor: start + insert.length - cursorBack };
}

type PrettierBundle = {
  format: (
    text: string,
    options: Record<string, unknown>,
  ) => Promise<string>;
  plugins: unknown[];
};

let prettierPromise: Promise<PrettierBundle> | null = null;

async function loadPrettier(): Promise<PrettierBundle> {
  if (!prettierPromise) {
    prettierPromise = (async () => {
      const [standalone, babel, estree] = await Promise.all([
        import("prettier/standalone"),
        import("prettier/plugins/babel"),
        import("prettier/plugins/estree"),
      ]);
      const format =
        (standalone as { format?: PrettierBundle["format"] }).format ??
        (standalone as { default?: { format: PrettierBundle["format"] } })
          .default?.format;
      if (!format) throw new Error("Formatter unavailable.");
      const pluginOf = (mod: unknown) =>
        (mod as { default?: unknown }).default ?? mod;
      return {
        format,
        plugins: [pluginOf(babel), pluginOf(estree)],
      };
    })();
  }
  return prettierPromise;
}

export async function formatCode(code: string): Promise<string> {
  if (!code.trim()) return code;
  const { format, plugins } = await loadPrettier();
  try {
    const formatted = await format(code, {
      parser: "babel-ts",
      plugins,
      printWidth: 80,
      tabWidth: 2,
      useTabs: false,
      semi: true,
      singleQuote: false,
      trailingComma: "all",
      bracketSameLine: false,
    });
    return formatted.replace(/\n+$/, "");
  } catch (error) {
    const message =
      error instanceof Error ? error.message.split("\n")[0] : "Syntax error";
    throw new Error("Format failed: " + message, { cause: error });
  }
}
