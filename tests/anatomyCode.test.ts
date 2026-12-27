import { expect, test } from "vitest";
import { references } from "../src/content/reference";
import { initialDraft } from "../src/features/AnatomyInspector";
import { buildScreenCode } from "../src/engines/anatomyCode";

function reference(name: string) {
  return references.find((item) => item.name === name)!;
}

function codeFor(name: string, changes: Record<string, string> = {}) {
  const item = reference(name);
  const defaults = initialDraft(item);
  return buildScreenCode(item, { ...defaults, ...changes }, defaults);
}

test("every Anatomy component has real screen code instead of property comments", () => {
  for (const item of references) {
    const defaults = initialDraft(item);
    const code = buildScreenCode(item, defaults, defaults);
    expect(code, item.name).toContain("export default function");
    expect(code, item.name).toContain('from "react-native"');
    expect(code, item.name).toContain(`<${item.name}`);
    expect(code, item.name).not.toContain("//");
    expect(code, item.name).not.toContain("See the related lesson");
    expect(code, item.name).not.toMatch(/NaN|undefined/);
  }
});

test("screen code follows live Anatomy prop values", () => {
  const view = codeFor("View", {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    accessibilityLabel: "Three tiles",
  });
  expect(view).toContain('flexDirection: "row"');
  expect(view).toContain('justifyContent: "center"');
  expect(view).toContain('alignItems: "flex-end"');
  expect(view).toContain('accessibilityLabel="Three tiles"');

  const text = codeFor("Text", {
    fontSize: "30",
    numberOfLines: "2",
    selectable: "true",
  });
  expect(text).toContain("fontSize: 30");
  expect(text).toContain("numberOfLines={2}");
  expect(text).toContain("selectable={true}");

  const input = codeFor("TextInput", {
    placeholder: "Your name",
    maxLength: "12",
    secureTextEntry: "true",
    editable: "false",
    multiline: "true",
    keyboardType: "email-address",
    accessibilityLabel: "Email",
  });
  expect(input).toContain('placeholder="Your name"');
  expect(input).toContain("maxLength={12}");
  expect(input).toContain("secureTextEntry={true}");
  expect(input).toContain("editable={false}");
  expect(input).toContain("multiline={true}");
  expect(input).toContain('keyboardType="email-address"');
  expect(input).toContain('accessibilityLabel="Email"');

  const button = codeFor("Button", {
    title: "Save",
    disabled: "true",
    color: "#087f73",
  });
  expect(button).toContain('title="Save"');
  expect(button).toContain("disabled={true}");
  expect(button).toContain('color="#087f73"');

  expect(codeFor("Pressable", { disabled: "true", hitSlop: "8" })).toContain(
    "hitSlop={8}",
  );

  const flat = codeFor("FlatList", {
    horizontal: "false",
    numColumns: "3",
    ListEmptyComponent: "empty",
  });
  expect(flat).toContain("data={[]}");
  expect(flat).toContain("horizontal={false}");
  expect(flat).toContain("numColumns={3}");
  expect(flat).toContain("No items yet");
  expect(flat).toContain("Grid cell");
  expect(codeFor("FlatList", { horizontal: "true" })).toContain(
    "horizontal={true}",
  );

  const scroll = codeFor("ScrollView", {
    horizontal: "true",
    scrollEnabled: "false",
    showsVerticalScrollIndicator: "false",
  });
  expect(scroll).toContain("horizontal={true}");
  expect(scroll).toContain("scrollEnabled={false}");
  expect(scroll).toContain("showsVerticalScrollIndicator={false}");
  expect(scroll).toContain("ScrollView card");

  const image = codeFor("Image", {
    resizeMode: "contain",
    accessibilityLabel: "Mountain photo",
  });
  expect(image).toContain('resizeMode="contain"');
  expect(image).toContain('accessibilityLabel="Mountain photo"');

  const toggle = codeFor("Switch", { value: "true", disabled: "true" });
  expect(toggle).toContain("useState(true)");
  expect(toggle).toContain("disabled={true}");

  const spinner = codeFor("ActivityIndicator", {
    animating: "false",
    size: "large",
    color: "#c04565",
  });
  expect(spinner).toContain("animating={false}");
  expect(spinner).toContain('size="large"');
  expect(spinner).toContain('color="#c04565"');
  expect(spinner).toContain("All caught up");

  const modal = codeFor("Modal", {
    visible: "false",
    transparent: "true",
    animationType: "slide",
  });
  expect(modal).toContain("visible={false}");
  expect(modal).toContain("transparent={true}");
  expect(modal).toContain('animationType="slide"');

  const refresh = codeFor("RefreshControl", {
    refreshing: "false",
    enabled: "false",
  });
  expect(refresh).toContain("useState(false)");
  expect(refresh).toContain("enabled={false}");

  const keyboard = codeFor("KeyboardAvoidingView", {
    behavior: "padding",
    enabled: "false",
    keyboardVerticalOffset: "24",
  });
  expect(keyboard).toContain('behavior="padding"');
  expect(keyboard).toContain("enabled={false}");
  expect(keyboard).toContain("keyboardVerticalOffset={24}");

  expect(codeFor("SectionList", { stickySectionHeadersEnabled: "true" })).toContain(
    "stickySectionHeadersEnabled={true}",
  );

  const touchable = codeFor("TouchableOpacity", {
    activeOpacity: "0.5",
    disabled: "true",
  });
  expect(touchable).toContain("activeOpacity={0.5}");
  expect(touchable).toContain("disabled={true}");

  const status = codeFor("StatusBar", {
    barStyle: "light-content",
    hidden: "true",
    animated: "true",
  });
  expect(status).toContain('barStyle="light-content"');
  expect(status).toContain("hidden={true}");
  expect(status).toContain("animated={true}");

  expect(
    codeFor("VirtualizedList", { initialNumToRender: "6" }),
  ).toContain("initialNumToRender={6}");
});
