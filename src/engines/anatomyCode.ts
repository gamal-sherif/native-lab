import type { Reference } from "../content/reference";

export type ScreenDraft = Record<string, string>;

const PLACEHOLDER = new Set([
  "",
  "unset",
  "derived",
  "required",
  "platform default",
  "platform dependent",
  "device dependent",
  "undocumented",
  "default key extractor",
]);

function lineHeight(size: number) {
  return Math.round(size * 1.38);
}

/**
 * Builds a realistic Screen component for the currently selected Anatomy
 * sample. Every template mirrors the iPhone preview on screen: titles, sample
 * content, layout values and the props that can be changed in the inspector.
 */
export function buildScreenCode(
  reference: Reference,
  draft: ScreenDraft,
  defaults: ScreenDraft = {},
): string {
  const v = (name: string, fallback = "") =>
    draft[name] ?? defaults[name] ?? fallback;
  const b = (name: string, fallback = false) =>
    v(name, String(fallback)) === "true";
  const n = (name: string, fallback: number) => {
    const value = Number(v(name, String(fallback)));
    return Number.isFinite(value) ? value : fallback;
  };
  const optString = (name: string) => {
    const value = v(name);
    return PLACEHOLDER.has(value) ? "" : ` ${name}=${JSON.stringify(value)}`;
  };
  const optExpr = (name: string, omit: string[] = []) => {
    const value = v(name);
    if (PLACEHOLDER.has(value) || omit.includes(value)) return "";
    return ` ${name}={${value}}`;
  };

  switch (reference.name) {
    case "View": {
      const direction = v("flexDirection", "column");
      const justify = v("justifyContent", "flex-start");
      const align = v("alignItems", "stretch");
      return `import { Text, View } from "react-native";

export default function LayoutScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}${optString("accessibilityLabel")}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Layout</Text>
      <View
        style={{
          flex: 1,
          padding: 16,
          gap: 12,
          flexDirection: "${direction}",
          justifyContent: "${justify}",
          alignItems: "${align}",
        }}
      >
        <Text style={{ padding: 16, borderRadius: 14, backgroundColor: "#cbbcff", textAlign: "center" }}>One</Text>
        <Text style={{ padding: 16, borderRadius: 14, backgroundColor: "#9be8dc", textAlign: "center" }}>Two</Text>
        <Text style={{ padding: 16, borderRadius: 14, backgroundColor: "#ffc98f", textAlign: "center" }}>Three</Text>
      </View>
    </View>
  );
}`;
    }

    case "Text": {
      const fontSize = n("fontSize", 20);
      const lines = n("numberOfLines", 0);
      const selectable = b("selectable");
      const numberOfLines =
        lines > 0
          ? `\n        numberOfLines={${lines}}`
          : "";
      return `import { Text, View } from "react-native";

export default function TypographyScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 14 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Typography</Text>
      <Text style={{ fontSize: 13, fontWeight: "700", letterSpacing: 1 }}>
        QUICK READ
      </Text>
      <Text
        style={{ fontSize: ${fontSize}, lineHeight: ${lineHeight(fontSize)} }}${numberOfLines}
        selectable={${selectable}}${optString("accessibilityLabel")}
      >
        Text styles, nesting and line limits help a reader understand the
        interface. Try increasing the font size.
      </Text>
    </View>
  );
}`;
    }

    case "TextInput": {
      const placeholder = v("placeholder", "Email address");
      const maxLength = n("maxLength", 30);
      const secure = b("secureTextEntry");
      const editable = v("editable", "true") !== "false";
      const multiline = b("multiline");
      const keyboardType = v("keyboardType", "default");
      return `import { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function SignInScreen() {
  const [text, setText] = useState("");

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Sign in</Text>
      <Text style={{ fontWeight: "600" }}>
        ${secure ? "Password" : "Email or text"}
      </Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder=${JSON.stringify(placeholder)}
        maxLength={${maxLength}}
        secureTextEntry={${secure}}
        editable={${editable}}
        multiline={${multiline}}
        keyboardType=${JSON.stringify(keyboardType)}${optString("accessibilityLabel")}
        style={{
          padding: 14,
          borderRadius: 12,
          backgroundColor: "#ffffff",
          fontSize: 16,
        }}
      />
      <Text style={{ alignSelf: "flex-end", color: "#6b6f80" }}>
        {text.length} / ${maxLength}
      </Text>
    </View>
  );
}`;
    }

    case "Pressable": {
      const disabled = b("disabled");
      return `import { Pressable, Text, View } from "react-native";

export default function PressableScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Pressable</Text>
      <View style={{ padding: 16, gap: 6, borderRadius: 16, backgroundColor: "#ffffff" }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>Ready when you are</Text>
        <Text style={{ color: "#6b6f80" }}>
          Tap the button below to trigger onPress.
        </Text>
      </View>
      <Pressable
        disabled={${disabled}}
        onPress={() => console.log("Continue pressed")}${optString("accessibilityLabel")}${optExpr("hitSlop")}
        style={{
          paddingVertical: 14,
          alignItems: "center",
          borderRadius: 14,
          backgroundColor: "#6844d8",
          opacity: ${disabled ? 0.45 : 1},
        }}
      >
        <Text style={{ color: "#ffffff", fontWeight: "700" }}>Continue</Text>
      </Pressable>
    </View>
  );
}`;
    }

    case "Button": {
      const title = v("title", "Continue");
      const disabled = b("disabled");
      const color = v("color", "platform default");
      const colorAttr = PLACEHOLDER.has(color)
        ? ""
        : `\n        color=${JSON.stringify(color)}`;
      return `import { Button, Text, View } from "react-native";

export default function ButtonScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Button</Text>
      <View style={{ padding: 16, gap: 6, borderRadius: 16, backgroundColor: "#ffffff" }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>Ready when you are</Text>
        <Text style={{ color: "#6b6f80" }}>
          Tap the button below to trigger onPress.
        </Text>
      </View>
      <Button
        title=${JSON.stringify(title)}
        onPress={() => console.log(${JSON.stringify(title + " pressed")})}
        disabled={${disabled}}${colorAttr}${optString("accessibilityLabel")}
      />
    </View>
  );
}`;
    }

    case "FlatList": {
      const horizontal = b("horizontal");
      const columns = Math.max(1, Math.min(3, n("numColumns", 1)));
      const empty = v("ListEmptyComponent", "visible") === "empty";
      const rowMeta = horizontal
        ? "Virtual cell"
        : columns > 1
          ? "Grid cell"
          : "Rendered by renderItem";
      return `import { FlatList, Text, View } from "react-native";

const items = Array.from({ length: 12 }, (_, index) => index + 1);

export default function ItemsScreen() {
  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Items</Text>
      <FlatList
        data={${empty ? "[]" : "items"}}
        keyExtractor={(item) => String(item)}
        horizontal={${horizontal}}
        numColumns={${columns}}
        ListEmptyComponent={<Text style={{ padding: 24 }}>No items yet</Text>}
        renderItem={({ item }) => (
          <View style={{ padding: 14, marginBottom: 8, borderRadius: 12, backgroundColor: "#ffffff" }}>
            <Text style={{ fontWeight: "600" }}>Item {item}</Text>
            <Text style={{ color: "#6b6f80" }}>${rowMeta}</Text>
          </View>
        )}
        style={{ flex: 1 }}
      />
    </View>
  );
}`;
    }

    case "ScrollView": {
      const horizontal = b("horizontal");
      const scrollEnabled = v("scrollEnabled", "true") !== "false";
      const indicator = v("showsVerticalScrollIndicator", "true") !== "false";
      const rowMeta = horizontal ? "ScrollView card" : "Mounted child";
      return `import { ScrollView, Text, View } from "react-native";

const items = Array.from({ length: 12 }, (_, index) => index + 1);

export default function DiscoverScreen() {
  return (
    <ScrollView
      horizontal={${horizontal}}
      scrollEnabled={${scrollEnabled}}
      showsVerticalScrollIndicator={${indicator}}
      contentContainerStyle={{ padding: 16, gap: 10 }}
      style={{ flex: 1 }}
    >
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Discover</Text>
      {items.map((item) => (
        <View key={item} style={{ padding: 14, borderRadius: 12, backgroundColor: "#ffffff" }}>
          <Text style={{ fontWeight: "600" }}>Item {item}</Text>
          <Text style={{ color: "#6b6f80" }}>${rowMeta}</Text>
        </View>
      ))}
    </ScrollView>
  );
}`;
    }

    case "Image": {
      const mode = v("resizeMode", "cover");
      return `import { Image, Text, View } from "react-native";

export default function PhotoScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Photo</Text>
      <Image
        source={require("./assets/photo.png")}
        resizeMode=${JSON.stringify(mode)}${optString("accessibilityLabel")}
        style={{ width: "100%", height: 260, borderRadius: 18 }}
      />
    </View>
  );
}`;
    }

    case "Switch": {
      const value = b("value");
      const disabled = b("disabled");
      return `import { useState } from "react";
import { Switch, Text, View } from "react-native";

export default function SettingsScreen() {
  const [enabled, setEnabled] = useState(${value});

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Settings</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 14, borderRadius: 12, backgroundColor: "#ffffff" }}>
        <Text style={{ fontSize: 16 }}>Notifications</Text>
        <Switch
          value={enabled}
          onValueChange={setEnabled}
          disabled={${disabled}}${optString("accessibilityLabel")}
        />
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 14 }}>
        <Text>Wi-Fi</Text>
        <Text style={{ color: "#6b6f80" }}>Home</Text>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 14 }}>
        <Text>Bluetooth</Text>
        <Text style={{ color: "#6b6f80" }}>On</Text>
      </View>
    </View>
  );
}`;
    }

    case "ActivityIndicator": {
      const animating = v("animating", "true") === "true";
      const size = v("size", "small");
      const color = v("color", "#6844d8");
      return `import { ActivityIndicator, Text, View } from "react-native";

export default function LoadingScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 20 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Loading</Text>
      <ActivityIndicator
        animating={${animating}}
        size=${JSON.stringify(size)}
        color=${JSON.stringify(color)}
      />
      <Text style={{ fontSize: 18, fontWeight: "600" }}>
        ${animating ? "Loading your content" : "All caught up"}
      </Text>
    </View>
  );
}`;
    }

    case "Modal": {
      const visible = v("visible", "true") === "true";
      const transparent = v("transparent", "false") === "true";
      const animationType = v("animationType", "none");
      return `import { Modal, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 14 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Home</Text>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Good morning</Text>
      <Text style={{ color: "#6b6f80" }}>
        Your app stays visible behind a modal sheet.
      </Text>
      <Modal
        visible={${visible}}
        transparent={${transparent}}
        animationType=${JSON.stringify(animationType)}
        onRequestClose={() => {}}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: ${transparent ? '"transparent"' : '"rgba(0, 0, 0, 0.35)"'},
          }}
        >
          <View style={{ padding: 20, gap: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20, backgroundColor: "#ffffff" }}>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>New message</Text>
            <Text style={{ color: "#6b6f80" }}>
              A modal presents content over the current screen until the user
              dismisses it.
            </Text>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 18 }}>
              <Text style={{ color: "#6b6f80" }}>Not now</Text>
              <Text style={{ fontWeight: "700", color: "#6844d8" }}>Continue</Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}`;
    }

    case "RefreshControl": {
      const refreshing = v("refreshing", "true") === "true";
      const enabled = v("enabled", "true") !== "false";
      return `import { useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";

export default function InboxScreen() {
  const [refreshing, setRefreshing] = useState(${refreshing});

  return (
    <ScrollView
      style={{ flex: 1, padding: 16 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => setRefreshing(true)}
          enabled={${enabled}}
        />
      }
    >
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Inbox</Text>
      <Text style={{ color: "#6b6f80" }}>
        ${refreshing ? "Refreshing…" : "Up to date"}
      </Text>
      <View style={{ marginTop: 12, gap: 10 }}>
        <View style={{ padding: 14, borderRadius: 12, backgroundColor: "#ffffff" }}>
          <Text style={{ fontWeight: "600" }}>Design review</Text>
          <Text style={{ color: "#6b6f80" }}>Updated 2 minutes ago</Text>
        </View>
        <View style={{ padding: 14, borderRadius: 12, backgroundColor: "#ffffff" }}>
          <Text style={{ fontWeight: "600" }}>New lesson available</Text>
          <Text style={{ color: "#6b6f80" }}>Flexbox layout</Text>
        </View>
      </View>
    </ScrollView>
  );
}`;
    }

    case "SafeAreaView":
      return `import { SafeAreaView, Text, View } from "react-native";

export default function SafeAreaScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f2f7" }}>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingVertical: 16, gap: 12 }}>
        <Text style={{ fontSize: 34, fontWeight: "700" }}>Safe area</Text>
        <Text style={{ fontSize: 18, fontWeight: "600" }}>App content</Text>
        <Text style={{ color: "#6b6f80", lineHeight: 22 }}>
          Keeps important content inside the safe region between the system
          bars.
        </Text>
      </View>
    </SafeAreaView>
  );
}`;

    case "KeyboardAvoidingView": {
      const behavior = v("behavior", "height");
      const enabled = v("enabled", "true") !== "false";
      const offset = n("keyboardVerticalOffset", 0);
      return `import { Button, KeyboardAvoidingView, Text, TextInput, View } from "react-native";

export default function MessageScreen() {
  return (
    <KeyboardAvoidingView
      behavior=${JSON.stringify(behavior)}
      enabled={${enabled}}
      keyboardVerticalOffset={${offset}}
      style={{ flex: 1, backgroundColor: "#f2f2f7" }}
    >
      <View style={{ flex: 1, padding: 16, gap: 10 }}>
        <Text style={{ fontSize: 34, fontWeight: "700" }}>Message</Text>
        <Text style={{ alignSelf: "flex-start", padding: 10, borderRadius: 14, backgroundColor: "#ffffff" }}>
          Hey! How is the course going?
        </Text>
        <Text style={{ alignSelf: "flex-end", padding: 10, borderRadius: 14, backgroundColor: "#6844d8", color: "#ffffff" }}>
          Almost done with Flexbox.
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: "auto" }}>
          <TextInput
            placeholder="Message"
            style={{ flex: 1, padding: 12, borderRadius: 10, backgroundColor: "#ffffff" }}
          />
          <Button title="Send" onPress={() => {}} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}`;
    }

    case "SectionList": {
      const sticky = b("stickySectionHeadersEnabled");
      return `import { SectionList, Text, View } from "react-native";

const sections = [
  { title: "Group 1", data: [1, 2, 3, 4] },
  { title: "Group 2", data: [5, 6, 7, 8] },
];

export default function SectionsScreen() {
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => String(item)}
      stickySectionHeadersEnabled={${sticky}}
      contentContainerStyle={{ padding: 16, gap: 6 }}
      renderSectionHeader={({ section }) => (
        <Text style={{ paddingVertical: 6, fontWeight: "700", color: "#6b6f80" }}>
          {section.title}
        </Text>
      )}
      renderItem={({ item }) => (
        <View style={{ padding: 14, borderRadius: 10, backgroundColor: "#ffffff" }}>
          <Text style={{ fontWeight: "600" }}>Item {item}</Text>
          <Text style={{ color: "#6b6f80" }}>Grouped row</Text>
        </View>
      )}
    />
  );
}`;
    }

    case "TouchableOpacity": {
      const disabled = b("disabled");
      const activeOpacity = n("activeOpacity", 0.2);
      return `import { Text, TouchableOpacity, View } from "react-native";

export default function TouchableScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>Touchable</Text>
      <View style={{ padding: 16, gap: 6, borderRadius: 16, backgroundColor: "#ffffff" }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>Ready when you are</Text>
        <Text style={{ color: "#6b6f80" }}>
          Tap the button below to trigger onPress.
        </Text>
      </View>
      <TouchableOpacity
        activeOpacity={${activeOpacity}}
        disabled={${disabled}}
        onPress={() => console.log("Continue pressed")}${optString("accessibilityLabel")}
        style={{
          paddingVertical: 14,
          alignItems: "center",
          borderRadius: 14,
          backgroundColor: "#6844d8",
          opacity: ${disabled ? 0.45 : 1},
        }}
      >
        <Text style={{ color: "#ffffff", fontWeight: "700" }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}`;
    }

    case "StatusBar": {
      const barStyle = v("barStyle", "default");
      const hidden = b("hidden");
      const animated = b("animated");
      return `import { StatusBar, Text, View } from "react-native";

export default function StatusBarScreen() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <StatusBar
        barStyle=${JSON.stringify(barStyle)}
        hidden={${hidden}}
        animated={${animated}}
      />
      <Text style={{ fontSize: 34, fontWeight: "700" }}>StatusBar</Text>
      <Text style={{ color: "#6b6f80", lineHeight: 22 }}>
        barStyle changes the clock and icon tint, hidden removes them, and the
        Dynamic Island stays visible.
      </Text>
    </View>
  );
}`;
    }

    case "VirtualizedList": {
      const initial = n("initialNumToRender", 10);
      return `import { Text, View, VirtualizedList } from "react-native";

const items = Array.from({ length: 12 }, (_, index) => index + 1);

export default function FeedScreen() {
  return (
    <VirtualizedList
      data={items}
      getItem={(data, index) => data[index]}
      getItemCount={(data) => data.length}
      keyExtractor={(item) => String(item)}
      initialNumToRender={${initial}}
      renderItem={({ item }) => (
        <View style={{ padding: 14, marginBottom: 8, borderRadius: 12, backgroundColor: "#ffffff" }}>
          <Text style={{ fontWeight: "600" }}>Item {item}</Text>
          <Text style={{ color: "#6b6f80" }}>Virtualized row</Text>
        </View>
      )}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}`;
    }

    default:
      return `export default function Screen() {\n  return null;\n}`;
  }
}
