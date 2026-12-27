import type { AccentTone } from "./primitives";

export type OutlineKind =
  | "hookPipeline"
  | "providerTree"
  | "refBox"
  | "reducerFlow"
  | "treeDiff"
  | "shield"
  | "memoCache"
  | "keyedSlots"
  | "keyboardLayout"
  | "mediaAssets"
  | "platformCompare"
  | "scrollSelect"
  | "modalStack"
  | "componentGallery"
  | "windowedList"
  | "a11yFocus"
  | "formFlow"
  | "tokenGrid"
  | "zLayers"
  | "scaleType"
  | "themeSplit"
  | "rtlFlow"
  | "touchTarget"
  | "responsiveFrames"
  | "fileRoutes"
  | "stackTabs"
  | "dynamicLink"
  | "routeGuard"
  | "storeBox"
  | "selectorFunnel"
  | "nestedRoutes"
  | "lifecycleLinks"
  | "route404"
  | "httpContract"
  | "envVars"
  | "httpMethods"
  | "authFlow"
  | "queryCache"
  | "formSchema"
  | "cancelTimeout"
  | "wsStream"
  | "uploadProgress"
  | "storagePicker"
  | "secureVault"
  | "dbSchema"
  | "dbQuery"
  | "dbIndex"
  | "persistCycle"
  | "connectivitySync"
  | "offlineSync"
  | "outboxQueue"
  | "permissions"
  | "cameraPicker"
  | "hapticWave"
  | "notificationStack"
  | "lifecycleRing"
  | "locationPin"
  | "fileSystem"
  | "backgroundTask"
  | "mediaPlayer"
  | "shareIntents"
  | "animCurve"
  | "gesturePad"
  | "workletThreads"
  | "featureFolders"
  | "serviceBridge"
  | "configFlow"
  | "layeredArch"
  | "threatModel"
  | "reviewDiff"
  | "devtoolsPanel"
  | "errorTrace"
  | "networkInspector"
  | "testRunner"
  | "componentTest"
  | "renderProfiler"
  | "e2eFlow"
  | "lintCheck"
  | "mockTimer"
  | "deviceMatrix"
  | "appConfigFile"
  | "signingKey"
  | "cloudBuild"
  | "artifactApk"
  | "versionChannels"
  | "storeRelease"
  | "ciPipeline"
  | "crashSignal"
  | "releaseTracks"
  | "updateRollback"
  | "nativeBridge"
  | "complianceCheck"
  | "gradleTasks"
  | "portfolioCard";

export type OutlineSpec = {
  kind: OutlineKind;
  accent: AccentTone;
  /** Short technical fragments drawn as labels inside the illustration. */
  labels: string[];
  variant?: number;
};

const spec = (
  kind: OutlineKind,
  accent: AccentTone,
  labels: string[],
  variant = 0,
): OutlineSpec => ({ kind, accent, labels, variant });

/**
 * One technical illustration spec for every guided lesson that does not yet
 * have authored content. Keyed by stable lesson id by the illustration
 * registry; none of these are acronym or title placeholders.
 */
export const outlineSpecs: Record<string, OutlineSpec> = {
  // m04 — React Foundations (purple)
  "m04-l17": spec("hookPipeline", "purple", ["useOnline()", "useState", "useEffect", "cleanup"]),
  "m04-l18": spec("providerTree", "purple", ["ThemeContext", "Header", "Screen", "Card"]),
  "m04-l19": spec("refBox", "purple", ["useRef(0)", "current", "no re-render"]),
  "m04-l20": spec("reducerFlow", "purple", ["dispatch(action)", "reducer", "next state", "render"]),
  "m04-l21": spec("treeDiff", "purple", ["prev tree", "key match", "patch", "commit"]),
  "m04-l23": spec("shield", "rose", ["ErrorBoundary", "render error", "fallback UI"]),
  "m04-l24": spec("memoCache", "purple", ["props", "memo()", "same ref?", "skip render"]),
  "m04-v3-03": spec("keyedSlots", "purple", ["key=a", "key=b", "reset", "preserve"]),

  // m05 — React Native Core (cyan)
  "m05-l18": spec("keyboardLayout", "cyan", ["TextInput", "KeyboardAvoidingView", "insets"]),
  "m05-l19": spec("mediaAssets", "cyan", ["require()", "asset", "resize", "cache"]),
  "m05-l20": spec("platformCompare", "cyan", ["iOS", "Android", "BackHandler"]),
  "m05-l21": spec("scrollSelect", "cyan", ["ScrollView", "selectedId", "row"]),
  "m05-l22": spec("modalStack", "cyan", ["Modal", "visible", "onRequestClose"]),
  "m05-v3-01": spec("componentGallery", "cyan", ["Switch", "Alert", "StatusBar"]),
  "m05-v3-02": spec("windowedList", "cyan", ["window", "keyExtractor", "onEndReached"]),
  "m05-v3-03": spec("a11yFocus", "cyan", ["role=button", "label", "focus", "TalkBack"]),
  "m05-v4-01": spec("formFlow", "cyan", ["TextInput", "validate", "submit", "disabled"]),

  // m06 — Styling & Layout (amber)
  "m06-v3-01": spec("tokenGrid", "amber", ["colors", "space", "type", "radius"]),
  "m06-v3-02": spec("zLayers", "amber", ["zIndex 0", "zIndex 1", "zIndex 2", "elevation"]),
  "m06-l15": spec("scaleType", "amber", ["fontScale 1.0", "1.4", "wrap", "minHeight"]),
  "m06-l16": spec("themeSplit", "amber", ["dark", "light", "useColorScheme"]),
  "m06-l17": spec("rtlFlow", "amber", ["LTR", "RTL", "start", "end"]),
  "m06-l18": spec("touchTarget", "amber", ["44 × 44", "contrast 4.5:1", "hitSlop"]),
  "m06-v3-03": spec("responsiveFrames", "amber", ["portrait", "landscape", "useWindowDimensions"]),

  // m07 — Navigation & State (blue)
  "m07-l01": spec("fileRoutes", "blue", ["app/", "_layout.tsx", "index.tsx", "settings.tsx"]),
  "m07-l02": spec("stackTabs", "blue", ["Tabs", "Stack", "push", "pop"]),
  "m07-l03": spec("dynamicLink", "blue", ["/recipe/[id]", "useLocalSearchParams", "id=42"]),
  "m07-l04": spec("routeGuard", "blue", ["session?", "redirect /login", "private"]),
  "m07-l05": spec("providerTree", "blue", ["AppContext", "Provider", "useContext", "Consumer"]),
  "m07-l06": spec("storeBox", "blue", ["create()", "store", "selector", "subscribe"]),
  "m07-l07": spec("dynamicLink", "blue", ["myapp://recipe/42", "route", "params"]),
  "m07-l08": spec("selectorFunnel", "blue", ["state", "selectX", "render", "unchanged?"]),
  "m07-v3-01": spec("nestedRoutes", "blue", ["(tabs)", "(auth)", "modal", "Stack"]),
  "m07-v3-02": spec("lifecycleLinks", "blue", ["focus", "blur", "Linking", "404"]),
  "m07-v3-03": spec("reducerFlow", "blue", ["action", "slice", "reducer", "store"]),
  "m07-v4-01": spec("route404", "blue", ["+not-found.tsx", "invalid param", "redirect"]),

  // m08 — Networking & Data (mint)
  "m08-v3-01": spec("httpContract", "mint", ["GET /tasks", "200", "schema", "headers"]),
  "m08-l18": spec("envVars", "mint", ["EXPO_PUBLIC_API", ".env", "build-time"]),
  "m08-l14": spec("httpMethods", "mint", ["POST", "PUT", "PATCH", "DELETE"]),
  "m08-l15": spec("authFlow", "mint", ["login", "access token", "refresh", "session"]),
  "m08-l16": spec("authFlow", "mint", ["access 15m", "refresh 7d", "401", "renew"], 1),
  "m08-l19": spec("queryCache", "mint", ["queryKey", "cache", "stale", "refetch"]),
  "m08-l20": spec("formSchema", "mint", ["useForm()", "zod schema", "valid?", "submit"]),
  "m08-l21": spec("cancelTimeout", "mint", ["AbortController", "timeout", "abort()", "ignored"]),
  "m08-l22": spec("authFlow", "mint", ["401", "refresh", "retry once", "secure store"], 2),
  "m08-v3-02": spec("queryCache", "mint", ["mutation", "invalidate", "optimistic", "rollback"], 1),
  "m08-v3-03": spec("wsStream", "mint", ["connect", "heartbeat", "message", "reconnect"]),
  "m08-v3-04": spec("uploadProgress", "mint", ["multipart", "49%", "cancel", "file meta"]),
  "m08-v3-05": spec("authFlow", "mint", ["authorize", "PKCE", "code", "tokens"], 3),
  "m08-v4-01": spec("httpContract", "mint", ["OpenAPI", "mock server", "fixtures", "contract"], 1),

  // m13 — Storage & Offline (amber)
  "m13-l01": spec("storagePicker", "amber", ["AsyncStorage", "SQLite", "SecureStore", "files"]),
  "m08-l17": spec("secureVault", "amber", ["SecureStore", "encrypted", "keychain", "token"]),
  "m13-l02": spec("dbSchema", "amber", ["v1", "v2 migration", "CREATE TABLE", "columns"]),
  "m13-v3-01": spec("dbQuery", "amber", ["SELECT", "params", "rows", "COMMIT"]),
  "m13-v5-01": spec("dbIndex", "amber", ["JOIN", "GROUP BY", "INDEX", "EXPLAIN"]),
  "m13-v3-03": spec("persistCycle", "amber", ["hydrate", "ready", "logout clear", "retention"]),
  "m13-v4-01": spec("connectivitySync", "amber", ["online", "foreground", "retry queue", "sync"]),
  "m13-l03": spec("offlineSync", "amber", ["local write", "outbox", "server", "ack"]),
  "m13-v3-02": spec("outboxQueue", "amber", ["outbox", "idempotency key", "conflict", "merge"]),

  // m09 — Native Device Features (rose)
  "m09-l01": spec("permissions", "rose", ["request", "granted", "denied", "settings"]),
  "m09-l02": spec("cameraPicker", "rose", ["launchCameraAsync", "gallery", "uri", "permission"]),
  "m09-l03": spec("hapticWave", "rose", ["tap", "impactAsync", "light", "done"]),
  "m09-l04": spec("notificationStack", "rose", ["permission", "local trigger", "banner"]),
  "m09-l05": spec("lifecycleRing", "rose", ["active", "background", "inactive", "resume"]),
  "m09-l06": spec("notificationStack", "rose", ["device token", "push", "foreground", "tap → route"], 1),
  "m09-l07": spec("locationPin", "rose", ["permission", "GPS", "coords", "privacy"]),
  "m09-l08": spec("fileSystem", "rose", ["documentDir", "write", "read", "cleanup"]),
  "m09-v3-01": spec("backgroundTask", "rose", ["registerTask", "constraints", "defer", "stop"]),
  "m09-v3-02": spec("mediaPlayer", "rose", ["load", "play", "pause", "release"]),
  "m09-v3-03": spec("shareIntents", "rose", ["share sheet", "content URI", "deep link", "return"]),

  // m14 — Animations & Gestures (purple)
  "m14-v3-01": spec("animCurve", "purple", ["0 ms", "timing()", "easing", "1200 ms"]),
  "m14-l01": spec("animCurve", "purple", ["shared value", "withTiming", "useAnimatedStyle", "60 fps"], 1),
  "m14-l02": spec("gesturePad", "purple", ["Pan", "Tap", "simultaneous", "onEnd"]),
  "m14-v3-02": spec("workletThreads", "purple", ["JS thread", "UI thread", "worklet", "shared value"]),
  "m14-v3-03": spec("gesturePad", "purple", ["pan + tap", "reduce motion", "label", "cancel"], 1),

  // m15 — Architecture & Clean Code (blue)
  "m15-l01": spec("featureFolders", "blue", ["features/", "tasks/", "auth/", "shared/"]),
  "m15-l02": spec("serviceBridge", "blue", ["Screen", "service", "API", "model"]),
  "m15-l03": spec("configFlow", "blue", ["env", "config", "throw?", "fallback"]),
  "m15-v3-01": spec("layeredArch", "blue", ["Screen", "domain", "repository", "DTO"]),
  "m15-v3-02": spec("threatModel", "rose", ["secrets", "logs", "authorization", "threats"]),
  "m15-v3-03": spec("reviewDiff", "blue", ["small diff", "naming", "tests", "ADR"]),
  "m15-v5-01": spec("featureFolders", "blue", ["README", "reproduce", "small PR", "regression test"], 1),

  // m10 — Testing & Debugging (cyan)
  "m10-l01": spec("devtoolsPanel", "cyan", ["Components", "Profiler", "Network", "Console"]),
  "m10-l02": spec("errorTrace", "cyan", ["TypeError", "stack frame", "line 42", "root cause"]),
  "m10-l03": spec("networkInspector", "cyan", ["request", "headers", "status", "payload"]),
  "m10-l04": spec("testRunner", "cyan", ["describe()", "it()", "expect()", "PASS"]),
  "m10-l05": spec("componentTest", "cyan", ["render()", "fireEvent", "getByRole", "PASS"]),
  "m10-l06": spec("renderProfiler", "cyan", ["render 1", "render 2", "memo", "commit ms"]),
  "m10-l07": spec("e2eFlow", "cyan", ["launch", "tap", "assert", "PASS"]),
  "m10-l08": spec("renderProfiler", "cyan", ["JS heap", "frames", "spike", "baseline"], 1),
  "m10-l09": spec("lintCheck", "cyan", ["tsc --noEmit", "eslint", "0 errors", "CI"]),
  "m10-v3-01": spec("mockTimer", "cyan", ["jest.fn()", "fake timers", "advance(300)", "await"]),
  "m10-v3-02": spec("e2eFlow", "cyan", ["Maestro", "testID", "flow.yaml", "device"], 1),
  "m10-v3-03": spec("renderProfiler", "cyan", ["startup", "TTI", "frame budget", "release build"], 2),
  "m10-v4-01": spec("deviceMatrix", "cyan", ["small", "mid", "tablet", "Android 14"]),

  // m11 — Build & Deployment (mint)
  "m11-l01": spec("appConfigFile", "mint", ["app.json", "name", "slug", "plugins"]),
  "m11-l03": spec("appConfigFile", "mint", ["com.acme.tasks", "versionCode", "unique id"], 1),
  "m11-l02": spec("appConfigFile", "mint", ["icon.png", "splash", "adaptive icon", "tint"], 2),
  "m11-l06": spec("signingKey", "mint", ["keystore", "alias", "SHA-256", "credentials"]),
  "m11-l04": spec("cloudBuild", "mint", ["eas build", "profile", "queue", "artifact URL"]),
  "m11-l05": spec("artifactApk", "mint", ["APK", "AAB", "install", "upload"]),
  "m11-v3-02": spec("versionChannels", "mint", ["1.4.0", "versionCode 14", "runtimeVersion", "channel"]),
  "m11-l07": spec("storeRelease", "mint", ["internal", "closed", "open", "production"]),
  "m11-l08": spec("ciPipeline", "mint", ["lint", "test", "build", "deploy"]),
  "m11-l09": spec("crashSignal", "mint", ["crash", "stack trace", "release", "alert"]),
  "m11-l10": spec("releaseTracks", "mint", ["tracks", "data safety", "privacy", "rollout"]),
  "m11-l11": spec("updateRollback", "mint", ["update", "promote", "rollback", "republish"]),
  "m11-v3-01": spec("nativeBridge", "mint", ["expo prebuild", "android/", "config plugin", "CNG"]),
  "m11-v3-03": spec("complianceCheck", "mint", ["data safety", "permissions", "target SDK", "staged rollout"]),
  "m11-v4-01": spec("nativeBridge", "mint", ["Fabric", "TurboModules", "Hermes", "compat"], 1),
  "m11-v5-01": spec("gradleTasks", "mint", ["gradlew", "assembleDebug", "logcat", "variant"]),
  "m11-v5-02": spec("nativeBridge", "mint", ["Kotlin", "Expo Module", "lifecycle", "bridge"], 2),
  "m11-v5-03": spec("portfolioCard", "mint", ["README", "demo video", "tradeoffs", "interview"]),
};
