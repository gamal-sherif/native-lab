export type InlineCodePart = { text: string; code: boolean };

const KNOWN_CODE_WORDS = new Set([
  // React Native components
  "View",
  "Text",
  "TextInput",
  "Pressable",
  "Button",
  "FlatList",
  "ScrollView",
  "Image",
  "Switch",
  "ActivityIndicator",
  "Modal",
  "SafeAreaView",
  "KeyboardAvoidingView",
  "SectionList",
  "RefreshControl",
  "TouchableOpacity",
  "StatusBar",
  "VirtualizedList",
  "AsyncStorage",
  // JavaScript globals and types
  "Promise",
  "Boolean",
  "JSON",
  "Math",
]);

const EXCLUDED_PASCAL = new Set([
  "JavaScript",
  "TypeScript",
  "ReactNative",
  "NativeLab",
]);

const CODE_PATTERNS: RegExp[] = [
  // `backtick code` (backticks themselves are not shown)
  /`([^`\n]{1,160})`/,
  // JSX tags such as <Text>, <Greeting /> or </View>
  /<\/?[A-Z][A-Za-z0-9.]*(?:\s+[^<>\n]*?)?\/?>/,
  // Single or double quoted string literals (single quotes avoid contractions)
  /(?<![A-Za-z0-9])'[^'\n]{1,120}'(?![A-Za-z0-9])/,
  /"[^"\n]{1,120}"/,
  // Property assignment with braces, e.g. maxLength={10}
  /\b[A-Za-z_$][\w$]*=\{[^{}\n]{1,100}\}/,
  // Function and method calls, e.g. double(4), nums.filter(n => n > 2), console.log(...)
  /\b(?:[A-Za-z_$][\w$]*\.)*[A-Za-z_$][\w$]*\((?:[^()\n]|\([^()\n]*\)){0,140}\)/,
  // Bracket access, e.g. user['city'] or cities[0]
  /\b[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\[[^\]\n]*\])+/,
  // Member chains, e.g. user.name, task.id
  /\b(?:[A-Za-z_$][\w$]*\.)+[A-Za-z_$][\w$]*/,
  // Variable declarations with a value, including arrow functions
  /\b(?:const|let|var)\s+[A-Za-z_$][\w$]*(?:\s*:\s*[A-Za-z_$][\w$<>[\]|.]*)?\s*=\s*(?:await\s+)?(?:\([^()\n]*\)\s*=>\s*[A-Za-z_$][\w$.]*(?:\([^()\n]*\))?(?:\s*[-+*/]\s*[A-Za-z0-9_$.'"[\]]+)?|[A-Za-z_$][\w$]*\s*=>\s*[A-Za-z_$][\w$.]*(?:\([^()\n]*\))?(?:\s*[-+*/]\s*[A-Za-z0-9_$.'"[\]]+)?|[A-Za-z_$][\w$.]*(?:\([^()\n]*\))?|\{[^{}\n]*\}|\[[^\]\n]*\]|"(?:[^"\n])*"|'(?:[^'\n])*'|-?\d+(?:\.\d+)?|true|false|null|undefined)(?:\s*[-+*/]\s*[A-Za-z0-9_$.'"()[\]{}.]+)*/,
  // Function declarations with parameters
  /\b(?:async\s+)?function\s+[A-Za-z_$][\w$]*\s*\([^()\n]*\)(?:\s*:\s*[A-Za-z_$][\w$<>[\]|.]*)?/,
  // Return statements with a value
  /\breturn\s+(?:undefined|null|true|false|-?\d+(?:\.\d+)?|[A-Za-z_$][\w$.]*(?:\([^()\n]*\)|[^.,;\n]*?[-+*/<>]=?\s*[A-Za-z0-9_$.'"[\].]+)+|[A-Za-z_$][\w$.]*\([^()\n]*\)|\{[^{}\n]*\}|\[[^\]\n]*\])/,
  // Await calls
  /\bawait\s+(?:[A-Za-z_$][\w$.]*\([^()\n]*\)|[A-Za-z_$][\w$.]*\.[A-Za-z_$][\w$]*)/,
  // Operator expressions with spaces, e.g. n * 2, length - 1, row + flex-start
  /\b[A-Za-z_$][\w$.[\]'"]*\s+(?:===|!==|==|!=|<=|>=|=|\+|-|\*|\/|<|>)\s+[A-Za-z0-9_$.'"()[\].-]+\b/,
  // Compact comparisons and arrows
  /\b[A-Za-z_$][\w$.[\]'"]*(?:===|!==|==|!=|<=|>=|=>)[A-Za-z0-9_$.'"()[\].-]+\b/,
  // Object and array literals
  /\{[^{}\n]{1,140}\}/,
  /\[[^\]\n]{1,120}\]/,
  // Lower camelCase identifiers, e.g. flexDirection, useState, onPress
  /\b[a-z][a-z0-9]*(?:[A-Z][A-Za-z0-9]*)+\b/,
  // Multi-word PascalCase identifiers, e.g. TextInput, FlatList, StyleProp
  /\b[A-Z][a-z0-9]+(?:[A-Z][A-Za-z0-9]*)+\b/,
  // Hyphenated code values
  /\b(?:flex-start|flex-end|space-between|space-around|row-reverse|column-reverse|light-content|dark-content)\b/,
  // File names and extensions
  /\b[\w-]+(?:\.[\w-]+)*\.(?:tsx|ts|jsx|js|json|md|css|html)\b/,
  /\.(?:tsx|ts|jsx|js|json|md|css|html)\b/,
  // Code keywords and literals that are meaningful as terms in the course
  /\b(?:const|let|async|await|return|undefined|null|true|false|NaN|Infinity)\b/,
  // Single-word component and global names
  /\b[A-Z][A-Za-z0-9]*\b/,
];

const TOKEN_RE = new RegExp(CODE_PATTERNS.map((r) => r.source).join("|"), "g");

function isKnownSingleWord(word: string) {
  return KNOWN_CODE_WORDS.has(word) && !EXCLUDED_PASCAL.has(word);
}

export function splitInlineCode(text: string): InlineCodePart[] {
  const parts: InlineCodePart[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text))) {
    const raw = match[0];
    if (!raw) {
      TOKEN_RE.lastIndex += 1;
      continue;
    }
    const start = match.index;
    const end = start + raw.length;
    let code = true;
    let shown = raw;
    if (EXCLUDED_PASCAL.has(raw)) code = false;
    if (raw.startsWith("`") && raw.endsWith("`")) {
      shown = raw.slice(1, -1);
      if (!shown) {
        code = false;
      }
    } else if (
      raw.length <= 32 &&
      /^[A-Za-z_$][\w$]*$/.test(raw) &&
      /^[A-Z]/.test(raw) &&
      !/[a-z][A-Z]/.test(raw)
    ) {
      // A single capitalized word: only mark it as code if it is a known API name.
      code = isKnownSingleWord(raw);
    }
    if (!code) {
      // Skip this match entirely; normal text will include it when next segment is emitted.
      TOKEN_RE.lastIndex = Math.max(TOKEN_RE.lastIndex, end);
      continue;
    }
    if (start > cursor)
      parts.push({ text: text.slice(cursor, start), code: false });
    parts.push({ text: shown, code: true });
    cursor = end;
  }
  if (cursor < text.length)
    parts.push({ text: text.slice(cursor), code: false });
  return parts.length ? parts : [{ text, code: false }];
}
