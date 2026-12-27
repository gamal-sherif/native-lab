export type CaseStudy = {
  issue: string;
  fix: string;
  trap: string;
  check: string;
  ar: string;
};
export const caseStudies: Record<string, CaseStudy> = {
  "m04-l17": {
    issue: "Two counters call useCount() and drift apart.",
    fix: "Call it once in their common parent",
    trap: "Import the same hook in both children",
    check:
      "Each call owns independent state. Tap either counter and verify both labels change together.",
    ar: "كل استدعاء له حالة مستقلة. شارك القيمة من الأب.",
  },
  "m04-l18": {
    issue: "A theme consumer always receives the default.",
    fix: "Place the provider above the consumer",
    trap: "Return a provider from the consumer itself",
    check:
      "Context reads the closest provider above the calling component. Switch themes under two nested providers.",
    ar: "القيمة تأتي من أقرب مزوّد أعلى المكوّن.",
  },
  "m04-l19": {
    issue:
      "A timer increments ref.current but the displayed time stays at zero.",
    fix: "Keep elapsed seconds in state",
    trap: "Render ref.current more often in the JSX",
    check:
      "A ref survives renders without triggering one. Store the interval handle in a ref and confirm the label updates every second.",
    ar: "تغيير المرجع لا يؤدي إلى إعادة الرسم.",
  },
  "m04-l20": {
    issue: "Undo also changes the previous cart snapshot.",
    fix: "Return a new cart and copy the edited row",
    trap: "Spread the outer state after mutating the row",
    check:
      "Shallow copies still share nested objects. Freeze the old row in a test and dispatch a quantity change.",
    ar: "انسخ العنصر المتغير حتى تظل الحالة القديمة سليمة.",
  },
  "m04-l21": {
    issue: "Deleting the first row moves its draft to the next contact.",
    fix: "Key rows by contact ID",
    trap: "Key rows by array position",
    check:
      "React matches siblings by key and type. Edit B, delete A and verify the draft stays with B.",
    ar: "استخدم معرّفًا ثابتًا لكل صف.",
  },
  "m04-l23": {
    issue: "A broken chart crashes the entire dashboard during render.",
    fix: "Wrap the chart in an error boundary",
    trap: "Wrap the JSX expression in try/catch",
    check:
      "Children render after the parent returns. Throw in the chart render and confirm the rest of the dashboard stays usable.",
    ar: "اعزل خطأ الرسم حتى تبقى بقية الشاشة متاحة.",
  },
  "m04-l24": {
    issue: "A memoized row renders every time the parent clock ticks.",
    fix: "Pass stable props and profile commits",
    trap: "Create a fresh options object on every tick",
    check:
      "Shallow comparison sees a different object each time. Compare row commits across ten ticks before and after the change.",
    ar: "تغيّر هوية الكائن قد يسبب رسمًا إضافيًا.",
  },
  "m04-v3-03": {
    issue: "Switching recipients should discard the previous message draft.",
    fix: "Key the composer by recipient ID",
    trap: "Keep the same composer identity in place",
    check:
      "State belongs to a position and key. Switch A to B and verify the editor clears only on recipient changes.",
    ar: "غيّر المفتاح لإعادة ضبط حالة المحرر.",
  },
  "m05-l18": {
    issue: "The last input is hidden when the keyboard opens.",
    fix: "Allow scrolling and account for keyboard insets",
    trap: "Set a fixed height for the keyboard",
    check:
      "Keyboards vary in height. Focus the last field in landscape and confirm Save is reachable with suggestions visible.",
    ar: "اختبر الوصول إلى آخر حقل مع ظهور لوحة المفاتيح.",
  },
  "m05-l19": {
    issue: "A valid remote image occupies no space.",
    fix: "Set width and aspect ratio",
    trap: "Change the image resize mode alone",
    check:
      "Remote dimensions may be unknown during layout. Reserve a square before loading and check the list stays still.",
    ar: "احجز مساحة للصورة قبل التحميل.",
  },
  "m05-l20": {
    issue: "Back exits the app while a custom selection mode is active.",
    fix: "Consume Back only while clearing selection",
    trap: "Consume every Back event forever",
    check:
      "A handled event stops propagation. Press twice to clear selection and then navigate away. Remove the listener on blur.",
    ar: "استهلك حدث الرجوع فقط عند إلغاء التحديد.",
  },
  "m05-l21": {
    issue: "A feed mounts all 2,000 cards on first open.",
    fix: "Use a virtualized list with stable keys",
    trap: "Wrap every mapped card in another ScrollView",
    check:
      "ScrollView creates every child upfront. Count mounted rows at startup and while scrolling.",
    ar: "اعرض نافذة من الصفوف بدل تحميل القائمة كاملة.",
  },
  "m05-l22": {
    issue: "Android Back leaves a native modal stuck open.",
    fix: "Close it in onRequestClose",
    trap: "Listen only on the underlying screen",
    check:
      "The open modal receives the close request. Test Back and the visible close button and restore focus to the opener.",
    ar: "عالج طلب الإغلاق داخل النافذة.",
  },
  "m05-v3-01": {
    issue: "A TextInput stores an event object instead of the typed name.",
    fix: "Use onChangeText to receive the string",
    trap: "Store the entire onChange argument",
    check:
      "The two callbacks expose different payloads. Type a name and verify the state contains exactly that string.",
    ar: "استخدم الدالة التي تستقبل النص مباشرة.",
  },
  "m05-v3-02": {
    issue: "Scrolling a fixed-height feed stutters while measuring rows.",
    fix: "Provide accurate getItemLayout offsets",
    trap: "Increase the render window to the entire feed",
    check:
      "Known dimensions avoid repeated measurement. Include separator height and jump to row 500 to verify alignment.",
    ar: "أضف ارتفاع الفاصل لحساب موضع الصف.",
  },
  "m05-v3-03": {
    issue: "TalkBack reads an icon as an unnamed button.",
    fix: "Give the button an action label and role",
    trap: "Label only the decorative paths",
    check:
      "The focusable element needs a name. Swipe through the toolbar and confirm Delete is announced once.",
    ar: "سمِّ زر الإجراء نفسه لقارئ الشاشة.",
  },
  "m05-v4-01": {
    issue: "A failed form submission clears every field.",
    fix: "Retain values and focus the first error",
    trap: "Reset all fields when sending starts",
    check:
      "Submitting can fail. Simulate a rejected email and verify the remaining values survive a retry.",
    ar: "احتفظ بالقيم حتى تنجح العملية.",
  },
  "m06-v3-01": {
    issue: "Spacing differs across copies of the same card.",
    fix: "Use a shared spacing token",
    trap: "Tune each padding value separately",
    check:
      "A token gives one decision a single owner. Change the token and inspect both dense and regular cards.",
    ar: "وحّد المسافات باستخدام قيمة مشتركة.",
  },
  "m06-v3-02": {
    issue: "An absolute badge floats at the screen corner.",
    fix: "Anchor it inside the positioned avatar wrapper",
    trap: "Increase the badge zIndex",
    check:
      "Stacking changes paint order, not coordinates. Move the avatar and check that the badge follows.",
    ar: "اربط موضع الشارة بحاوية الصورة.",
  },
  "m06-l15": {
    issue: "Large system fonts clip a two-line error message.",
    fix: "Let the text wrap and the container grow",
    trap: "Disable font scaling across the app",
    check:
      "Fixed heights constrain larger glyphs. Test the largest font setting with the longest localized error.",
    ar: "اسمح للنص بالالتفاف وللحاوية بالتمدد.",
  },
  "m06-l16": {
    issue: "A theme switch leaves a white dialog on a dark screen.",
    fix: "Resolve dialog colors from the active palette",
    trap: "Read the system scheme once at startup",
    check:
      "Theme changes can happen while mounted. Toggle the scheme with the dialog open and inspect all surfaces.",
    ar: "استخدم ألوان السمة الحالية داخل الحوار.",
  },
  "m06-l17": {
    issue: "An Arabic screen keeps the trailing action on the wrong edge.",
    fix: "Use logical start and end spacing",
    trap: "Reverse every string and icon manually",
    check:
      "Layout direction handles logical edges. Test an Arabic sentence containing an English order ID.",
    ar: "استخدم بداية ونهاية بدل اليمين واليسار.",
  },
  "m06-l18": {
    issue: "A tiny close icon looks sharp but taps often miss.",
    fix: "Expand the pressable area and check contrast",
    trap: "Enlarge only the shadow",
    check:
      "Hit area and visible glyph size are independent. Tap near the edge and check neighboring actions still work.",
    ar: "وسّع مساحة اللمس دون تداخل الأزرار.",
  },
  "m06-v3-03": {
    issue: "A tablet layout stays wide in split screen.",
    fix: "Derive columns from useWindowDimensions",
    trap: "Cache the launch width at module scope",
    check:
      "The available window can shrink without rotation. Drag the divider and check that columns reflow.",
    ar: "اعتمد على عرض النافذة الحالي.",
  },
  "m07-l01": {
    issue: "A utility file appears as an unexpected route.",
    fix: "Move it outside the route directory",
    trap: "Hide its tab label",
    check:
      "File-based routing treats route files as screens. Check that only intended paths remain after moving helpers.",
    ar: "ضع الأدوات المشتركة خارج مجلد المسارات.",
  },
  "m07-l02": {
    issue: "Opening a detail page removes the tab bar unexpectedly.",
    fix: "Nest a detail stack inside the tab",
    trap: "Replace the entire tab layout on selection",
    check:
      "The parent navigator controls the persistent chrome. Open a detail and go back to the same tab.",
    ar: "ضع شاشات التفاصيل داخل التبويب.",
  },
  "m07-l03": {
    issue: "A malformed product link sends an invalid ID to the API.",
    fix: "Validate route parameters before fetching",
    trap: "Cast the parameter to a number type only",
    check:
      "Links provide runtime input. Try missing, repeated and nonnumeric IDs and verify no invalid request is sent.",
    ar: "تحقق من معرّف الرابط قبل الطلب.",
  },
  "m07-l04": {
    issue: "Restoring a session briefly shows the sign-in page.",
    fix: "Wait for session hydration before routing",
    trap: "Treat an unknown session as signed out",
    check:
      "Loading and signed out are distinct states. Cold-start with a saved session and a delayed read.",
    ar: "انتظر استعادة الجلسة قبل اختيار المسار.",
  },
  "m07-l05": {
    issue: "A cart empties when the product screen unmounts.",
    fix: "Mount the cart provider above both routes",
    trap: "Create one provider per route",
    check:
      "Provider lifetime controls state lifetime. Add an item and visit checkout through two paths.",
    ar: "ضع مزوّد السلة فوق الشاشتين.",
  },
  "m07-l06": {
    issue: "A Zustand subscriber misses a nested preference change.",
    fix: "Return a new nested preferences object",
    trap: "Mutate the selected object in place",
    check:
      "Selectors compare their results. Toggle one preference and verify its subscriber receives a new reference.",
    ar: "أعد كائنًا جديدًا عند تعديل الإعدادات.",
  },
  "m07-l07": {
    issue: "A link works from a closed app but fails while it is running.",
    fix: "Handle incoming URL events as well as initial URLs",
    trap: "Read only the launch URL twice",
    check:
      "Warm launches deliver events. Open two different links in sequence and check that navigation occurs once per link.",
    ar: "عالج الروابط عند التشغيل وأثناء الاستخدام.",
  },
  "m07-l08": {
    issue: "Typing into one search field rerenders every store consumer.",
    fix: "Keep transient input local and select needed fields",
    trap: "Subscribe each row to the entire store",
    check:
      "Wide subscriptions invalidate unrelated views. Count row renders while typing without changing results.",
    ar: "احصر الاشتراك في البيانات المطلوبة.",
  },
  "m07-v3-01": {
    issue: "A link to /(tabs)/orders fails outside the app.",
    fix: "Use the public path /orders",
    trap: "Encode the parentheses in the external URL",
    check:
      "Route groups organize layouts without adding public path segments. Open the link from another app.",
    ar: "مجموعات المسارات لا تضيف جزءًا للرابط العام.",
  },
  "m07-v3-02": {
    issue: "A camera keeps running behind a pushed screen.",
    fix: "Release resources when the screen loses focus",
    trap: "Wait only for component unmount",
    check:
      "Stack screens can remain mounted. Push a detail and verify the camera stops until focus returns.",
    ar: "أوقف المورد عند فقدان التركيز.",
  },
  "m07-v3-03": {
    issue: "A reducer starts a network request on every replay.",
    fix: "Move the request into a thunk",
    trap: "Store the request promise in state",
    check:
      "Reducers should replay deterministically. Dispatch the same fulfilled action twice from identical initial states and compare outputs.",
    ar: "افصل الطلبات عن تحديث الحالة.",
  },
  "m07-v4-01": {
    issue: "An unknown URL shows the same message as a render crash.",
    fix: "Separate unmatched routes from screen failures",
    trap: "Retry rendering every unmatched path",
    check:
      "Missing routes need a safe destination. Test an invalid path and a known page that throws separately.",
    ar: "فرّق بين مسار غير موجود وخطأ عرض.",
  },
  "m08-v3-01": {
    issue: "A 404 response reaches the success screen.",
    fix: "Check response.ok before decoding success data",
    trap: "Assume fetch rejects on every HTTP error",
    check:
      "HTTP failures can resolve normally. Mock 404, 204 and 200 and handle the empty body separately.",
    ar: "افحص رمز الاستجابة قبل قراءة البيانات.",
  },
  "m08-l18": {
    issue: "A production service secret appears in the mobile bundle.",
    fix: "Move the privileged call to a trusted backend",
    trap: "Rename the client variable and rebuild",
    check:
      "Bundled configuration is readable. Inspect the rebuilt app for a dummy secret and rotate any exposed real value.",
    ar: "احتفظ بالأسرار على الخادم.",
  },
  "m08-l14": {
    issue: "Updating a display name removes the existing photo.",
    fix: "Send a partial update using the documented PATCH contract",
    trap: "Send a replacement PUT with only the name",
    check:
      "A replacement may drop omitted fields. Read the profile back and compare untouched properties.",
    ar: "تحقق من بقاء الحقول الأخرى بعد التعديل.",
  },
  "m08-l15": {
    issue: "The previous user’s inbox flashes after account switching.",
    fix: "Clear or partition account-scoped caches",
    trap: "Reset only the sign-in form",
    check:
      "Cached results can outlive a session. Sign in as B offline after A signs out and inspect the inbox.",
    ar: "افصل بيانات كل حساب عند تبديل المستخدم.",
  },
  "m08-l16": {
    issue: "An expired access token causes infinite retries.",
    fix: "Refresh once and stop if renewal fails",
    trap: "Replay every rejected request indefinitely",
    check:
      "Bound the retry path. Reject both calls in a test and verify the UI returns to sign-in once.",
    ar: "حدّد عدد محاولات تجديد الجلسة.",
  },
  "m08-l19": {
    issue: "Switching cities shows weather from the previous city.",
    fix: "Include city ID in the query key",
    trap: "Use one static weather key",
    check:
      "Keys identify cached data. Alternate between two cities and inspect separate entries.",
    ar: "أضف معرّف المدينة إلى مفتاح الاستعلام.",
  },
  "m08-l20": {
    issue: "A numeric field fails validation even when it displays 12.",
    fix: "Parse the input and handle blank values explicitly",
    trap: "Assert the input is a number in TypeScript",
    check:
      "TextInput emits strings. Check blank, zero, decimal and invalid input against the same schema.",
    ar: "حوّل النص إلى رقم وميّز الحقل الفارغ.",
  },
  "m08-l21": {
    issue: "An older search response overwrites newer results.",
    fix: "Abort superseded requests and ignore stale results",
    trap: "Let the last network response win",
    check:
      "Completion order differs from issue order. Delay the first request beyond the second and verify the latest query stays visible.",
    ar: "تجاهل نتيجة الطلب الأقدم.",
  },
  "m08-l22": {
    issue: "Five simultaneous 401s trigger five token renewals.",
    fix: "Share one pending refresh operation",
    trap: "Start a separate refresh per caller",
    check:
      "Concurrent renewals can race. Mock a burst and assert one renewal and at most one retry per eligible call.",
    ar: "شارك عملية تجديد واحدة بين الطلبات.",
  },
  "m08-v3-02": {
    issue: "A newly added article disappears after a list refetch.",
    fix: "Reconcile the mutation with cached pages and invalidate the list",
    trap: "Prepend a second copy on every render",
    check:
      "The server owns canonical IDs. Add an item near a page boundary and check it appears once after refresh.",
    ar: "طابق العنصر الجديد مع معرّف الخادم.",
  },
  "m08-v3-03": {
    issue: "A chat duplicates messages after reconnecting.",
    fix: "Deduplicate by message ID and resume from the last cursor",
    trap: "Append every replayed event",
    check:
      "Reconnects may replay earlier events. Replay IDs 8, 9, 9, 10 and confirm three rows.",
    ar: "استبعد الرسائل المكررة حسب المعرّف.",
  },
  "m08-v3-04": {
    issue: "A cancelled download appears in the completed files list.",
    fix: "Write to a temporary path and promote on success",
    trap: "Publish the final path before transfer",
    check:
      "A partial file can exist after interruption. Cancel midway and check the final path stays absent.",
    ar: "انقل الملف إلى وجهته بعد اكتمال التنزيل.",
  },
  "m08-v3-05": {
    issue: "A mobile sign-in flow embeds a client secret.",
    fix: "Use an authorization code flow with PKCE in the system browser",
    trap: "Obfuscate a shared secret in the app",
    check:
      "Installed apps are public clients. Test cancellation and reject callbacks whose state differs from the pending request.",
    ar: "استخدم تدفق تسجيل دخول مناسبًا للتطبيقات العامة.",
  },
  "m08-v4-01": {
    issue: "The mock returns a bare array but production wraps it in data.",
    fix: "Run both fixtures through one contract validator",
    trap: "Handle the mismatch only in the list component",
    check:
      "Validate at the transport boundary. Feed both shapes into the adapter and expect a clear error for the unsupported one.",
    ar: "اختبر شكل الاستجابة قبل وصولها للواجهة.",
  },
  "m13-l01": {
    issue:
      "Filtering thousands of offline orders requires parsing a single huge value.",
    fix: "Use a queryable local database",
    trap: "Store a larger serialized array in preferences",
    check:
      "Structured storage supports selective reads. Fetch one customer's recent orders without loading every order.",
    ar: "استخدم قاعدة محلية للبيانات التي تحتاج إلى بحث.",
  },
  "m08-l17": {
    issue: "A session token is stored next to a theme preference.",
    fix: "Move the token to platform-backed secure storage",
    trap: "Encode it as Base64 in preferences",
    check:
      "Encoding is reversible. Delete the secure value and check the app handles a missing session safely.",
    ar: "احفظ بيانات الجلسة الحساسة في تخزين آمن.",
  },
  "m13-l02": {
    issue: "An update adds a required column to a populated table.",
    fix: "Migrate existing rows with a valid default or backfill",
    trap: "Rerun CREATE TABLE IF NOT EXISTS",
    check:
      "Existing schemas need explicit changes. Upgrade a populated fixture twice and verify values and schema version.",
    ar: "حدّث المخطط مع الحفاظ على الصفوف القديمة.",
  },
  "m13-v3-01": {
    issue: "A transfer records a debit without the corresponding credit.",
    fix: "Commit both writes in one transaction",
    trap: "Run two independent writes in parallel",
    check:
      "Atomicity prevents partial transfers. Force the second write to fail and compare both original balances.",
    ar: "نفّذ التعديلين داخل معاملة واحدة.",
  },
  "m13-v5-01": {
    issue: "Recent orders for one user scan the entire table.",
    fix: "Test a composite index on user_id and created_at",
    trap: "Index only an unrelated status field",
    check:
      "Align the index with filtering and ordering. Compare query plans for WHERE user_id = ? ORDER BY created_at DESC.",
    ar: "رتّب الفهرس حسب التصفية ثم الفرز.",
  },
  "m13-v3-03": {
    issue: "An empty startup state overwrites a saved draft.",
    fix: "Wait for hydration before enabling autosave",
    trap: "Save the default state immediately on mount",
    check:
      "The initial render can precede the read. Delay storage and verify the saved draft survives startup.",
    ar: "انتظر القراءة قبل الحفظ التلقائي.",
  },
  "m13-v4-01": {
    issue: "Reconnecting to Wi-Fi starts several sync workers.",
    fix: "Coalesce triggers into a single in-flight sync",
    trap: "Run sync independently on every connectivity event",
    check:
      "A network signal does not guarantee reachability. Simulate flapping connectivity and a failed request.",
    ar: "اجمع إشارات الاتصال في عملية مزامنة واحدة.",
  },
  "m13-l03": {
    issue: "Offline edits vanish when the server becomes reachable.",
    fix: "Persist the edit and an outbox entry together",
    trap: "Replace the local database with the first server snapshot",
    check:
      "Pending local changes need durable intent. Kill the app offline and verify the edit syncs after restart.",
    ar: "احفظ التعديل وطلب المزامنة معًا.",
  },
  "m13-v3-02": {
    issue: "A queued edit overwrites a teammate’s newer revision.",
    fix: "Send the base revision and handle conflicts",
    trap: "Trust the phone clock to select the newest edit",
    check:
      "Compare against the server revision. Edit the same row on two devices and preserve both changes for review.",
    ar: "قارن إصدار السجل قبل الكتابة.",
  },
  "m09-l01": {
    issue: "The camera permission prompt appears before a user opens Scan.",
    fix: "Request permission on entering the scanner",
    trap: "Request all permissions at startup",
    check:
      "Context explains why access is needed. Deny access twice and verify there is still a path back.",
    ar: "اطلب الإذن عند الحاجة إليه.",
  },
  "m09-l02": {
    issue: "Cancelling the picker crashes the avatar editor.",
    fix: "Check cancellation and asset presence before reading the URI",
    trap: "Read assets[0] immediately",
    check:
      "Cancellation is a normal outcome. Open and dismiss the picker without changing the previous avatar.",
    ar: "تحقق من إلغاء الاختيار قبل قراءة الصورة.",
  },
  "m09-l03": {
    issue: "Dragging a slider creates continuous vibration.",
    fix: "Trigger feedback only when crossing a discrete tick",
    trap: "Trigger feedback on every pointer movement",
    check:
      "Frequent events can repeat within one tick. Drag slowly and verify one pulse per step with a visual fallback.",
    ar: "اربط الاهتزاز بتغير الخطوة فقط.",
  },
  "m09-l04": {
    issue: "An old reminder fires after its due date was edited.",
    fix: "Cancel the saved notification ID before rescheduling",
    trap: "Schedule an additional reminder for every edit",
    check:
      "Scheduled requests live beyond the screen. Edit twice and inspect the pending request list.",
    ar: "ألغِ التذكير السابق قبل جدولة البديل.",
  },
  "m09-l05": {
    issue: "The app keeps polling in the background.",
    fix: "Pause on inactive transitions and resume once on active",
    trap: "Start a new interval on every foreground event",
    check:
      "Subscriptions and timers need cleanup. Background the app three times and count active intervals.",
    ar: "أوقف المؤقت في الخلفية وتجنب تكراره.",
  },
  "m09-l06": {
    issue: "Notifications keep reaching a signed-out installation.",
    fix: "Remove the user-to-installation association on sign-out",
    trap: "Clear only the visible notification tray",
    check:
      "Delivery depends on the server mapping. Sign in as a different test user and verify targeting is isolated.",
    ar: "افصل الجهاز عن الحساب السابق عند الخروج.",
  },
  "m09-l07": {
    issue: "A city-level weather feature asks for continuous precise location.",
    fix: "Use approximate foreground location or manual entry",
    trap: "Require background access before showing weather",
    check:
      "Match precision to the feature. Choose approximate access and check the forecast still works.",
    ar: "اكتفِ بالموقع التقريبي عند عرض طقس المدينة.",
  },
  "m09-l08": {
    issue: "An important offline invoice disappears after storage cleanup.",
    fix: "Move it into persistent app documents",
    trap: "Keep only a temporary cache URI",
    check:
      "Cache files can be evicted. Clear the cache and reopen the invoice offline.",
    ar: "احفظ الملفات الضرورية خارج الذاكرة المؤقتة.",
  },
  "m09-v3-01": {
    issue: "A background task misses a precise five-minute deadline.",
    fix: "Treat scheduled work as deferred and reconcile on resume",
    trap: "Depend on a JavaScript interval after suspension",
    check:
      "The OS can defer execution. Reopen after a long idle period and check overdue work runs once.",
    ar: "لا تعتمد على توقيت دقيق للعمل في الخلفية.",
  },
  "m09-v3-02": {
    issue: "Two audio tracks overlap after navigating away and back.",
    fix: "Stop and release the first player on exit",
    trap: "Create another player on each focus",
    check:
      "Playback can outlive the view. Revisit the screen and verify a single player responds to Pause.",
    ar: "حرّر مشغل الصوت عند مغادرة الشاشة.",
  },
  "m09-v3-03": {
    issue: "A receiving app cannot open a shared private file.",
    fix: "Share a readable content URI with a temporary grant",
    trap: "Pass the raw private filesystem path",
    check:
      "Another app has a separate sandbox. Test sharing to a viewer and handle the case where none is installed.",
    ar: "شارك رابط محتوى بصلاحية مؤقتة.",
  },
  "m14-v3-01": {
    issue: "A drawer moves at different speeds on different refresh rates.",
    fix: "Interpolate position from elapsed time",
    trap: "Move exactly five pixels per frame",
    check:
      "Frame counts vary by device. Compare the destination after 300 ms on two refresh rates.",
    ar: "احسب الحركة بالزمن المنقضي.",
  },
  "m14-l01": {
    issue: "A progress indicator rerenders the whole screen every frame.",
    fix: "Bind an animated style to a shared value",
    trap: "Copy each animation frame into React state",
    check:
      "The style can update independently. Count component renders during a full transition.",
    ar: "اربط النمط المتحرك بقيمة مشتركة.",
  },
  "m14-l02": {
    issue: "A dragged card jumps back at the start of a second drag.",
    fix: "Add translation to the saved starting offset",
    trap: "Use the current gesture translation as absolute position",
    check:
      "Translation restarts for each gesture. Drag twice in the same direction and verify distances add up.",
    ar: "اجمع إزاحة السحب مع موضع البداية.",
  },
  "m14-v3-02": {
    issue: "A worklet calls a normal JavaScript callback and fails.",
    fix: "Schedule the callback on the JS runtime at completion",
    trap: "Call the callback directly inside every UI frame",
    check:
      "Runtime boundaries matter. Finish a gesture and assert one JS notification with the final value.",
    ar: "أرسل النتيجة لبيئة جافاسكربت عند انتهاء الحركة.",
  },
  "m14-v3-03": {
    issue: "A swipe-only delete action is inaccessible to keyboard users.",
    fix: "Provide an equivalent labelled button with confirmation",
    trap: "Make the swipe threshold smaller",
    check:
      "Gesture tuning cannot replace alternate input. Delete using focus and activation only.",
    ar: "وفّر زرًا واضحًا بديلًا للسحب.",
  },
  "m15-l01": {
    issue: "A checkout change requires edits in six unrelated folders.",
    fix: "Group checkout UI, logic and tests behind a feature entry point",
    trap: "Move all app logic into a single utilities file",
    check:
      "Co-locate code that changes together. List the imports a second feature needs to start checkout.",
    ar: "اجمع ملفات الميزة خلف واجهة محددة.",
  },
  "m15-l02": {
    issue: "A reusable button depends on a particular payment API.",
    fix: "Pass an onPress action from the checkout feature",
    trap: "Import the checkout service into the shared button",
    check:
      "Keep behavior at the caller. Render the same button in a profile screen without payment dependencies.",
    ar: "مرّر الإجراء من المكوّن المستدعي.",
  },
  "m15-l03": {
    issue: "A missing endpoint produces a confusing invalid URL error.",
    fix: "Validate configuration before creating the client",
    trap: "Append an empty string to the missing value",
    check:
      "Fail at the source with a useful message. Remove the endpoint in a test build and inspect the startup error.",
    ar: "تحقق من الإعدادات قبل إنشاء العميل.",
  },
  "m15-v3-01": {
    issue: "A renamed server field breaks every product view.",
    fix: "Map API records to a stable domain type in one adapter",
    trap: "Pass raw responses through every component",
    check:
      "A boundary isolates transport changes. Feed old and new fixtures to the adapter and compare domain output.",
    ar: "حوّل بيانات الخادم إلى نموذج داخلي ثابت.",
  },
  "m15-v3-02": {
    issue: "Debug logs contain personal profile data.",
    fix: "Allowlist minimal diagnostic fields",
    trap: "Log the entire response and hide the console",
    check:
      "Data can survive in exported logs. Use a synthetic profile and inspect a diagnostic export for identifiers.",
    ar: "سجّل أقل قدر ممكن من البيانات.",
  },
  "m15-v3-03": {
    issue: "A bug fix is buried in thousands of formatting changes.",
    fix: "Separate formatting and add a failing regression test",
    trap: "Repeat the same fix in each caller",
    check:
      "A small diff isolates behavior. Confirm the test fails before applying the fix and passes afterward.",
    ar: "افصل التنسيق عن إصلاح الخطأ.",
  },
  "m15-v5-01": {
    issue: "A new developer needs to change an unfamiliar checkout rule.",
    fix: "Trace one example from UI to existing tests first",
    trap: "Replace the feature before checking its contract",
    check:
      "A characterization test protects behavior. Record the current total for an existing cart before changing the rule.",
    ar: "تتبّع مثالًا حاليًا وثبّت سلوكه باختبار.",
  },
  "m10-l01": {
    issue: "A profile view shows the previous name after an edit.",
    fix: "Inspect the mounted component’s props and state",
    trap: "Clear the entire build cache first",
    check:
      "Locate the first stale value in the tree. Change the name twice and compare parent and child props.",
    ar: "افحص القيم الممررة والحالة لتحديد مصدر الخطأ.",
  },
  "m10-l02": {
    issue: "The error says cannot read property name of undefined.",
    fix: "Inspect the first app frame and the value before access",
    trap: "Suppress every error in the component",
    check:
      "The failing receiver is missing. Recreate the empty data case and distinguish loading from missing records.",
    ar: "تتبّع القيمة غير المعرّفة عند أول سطر من تطبيقك.",
  },
  "m10-l03": {
    issue: "A request works in a client tool but fails in the app.",
    fix: "Compare method, resolved URL, headers and serialized body",
    trap: "Increase the timeout without inspecting the response",
    check:
      "A 415 can indicate a content type mismatch. Compare sanitized requests using identical test data.",
    ar: "قارن تفاصيل الطلبين بعد إخفاء الأسرار.",
  },
  "m10-l04": {
    issue: "A discount test passes with the wrong total.",
    fix: "Assert an exact expected result at the threshold",
    trap: "Assert only that the result is truthy",
    check:
      "Truthy values include incorrect totals. Test amounts below, at and above the boundary.",
    ar: "اختبر الناتج الفعلي عند حدود الخصم.",
  },
  "m10-l05": {
    issue: "A component test survives removal of the Save handler.",
    fix: "Press Save by accessible role and assert the visible result",
    trap: "Snapshot the initial screen only",
    check:
      "Static output cannot prove interaction. Remove the handler and confirm the test now fails.",
    ar: "اختبر أثر الضغط كما يراه المستخدم.",
  },
  "m10-l06": {
    issue: "Opening one menu commits every item in a large list.",
    fix: "Profile commits and stabilize changed row props",
    trap: "Memoize the entire application blindly",
    check:
      "Find the prop causing unrelated changes. Compare the same interaction before and after the fix.",
    ar: "قس مرات الرسم وحدد القيمة المتغيرة.",
  },
  "m10-l07": {
    issue: "An isolated login form passes but navigation fails after success.",
    fix: "Exercise the form and navigator together with a controlled response",
    trap: "Mock the entire navigation result",
    check:
      "Integration needs the real transition. Check the destination and verify Back does not expose the login form again.",
    ar: "اختبر النموذج والانتقال معًا.",
  },
  "m10-l08": {
    issue: "Repeatedly opening a screen increases retained listeners.",
    fix: "Compare retained subscriptions after close and clean them up",
    trap: "Assume every memory spike is a leak",
    check:
      "Temporary allocations can be collected. Repeat ten open-close cycles and inspect surviving references.",
    ar: "راقب المراجع الباقية بعد إغلاق الشاشة.",
  },
  "m10-l09": {
    issue: "A clean lint run misses an incompatible return type.",
    fix: "Run the TypeScript checker alongside lint",
    trap: "Run the formatter a second time",
    check:
      "These tools catch different issues. Return a string from a numeric function and verify the type check fails.",
    ar: "شغّل فحص الأنواع بجانب فحص الأسلوب.",
  },
  "m10-v3-01": {
    issue: "A test checks for results before a mocked promise resolves.",
    fix: "Await the result with an asynchronous query",
    trap: "Sleep for a fixed 50 milliseconds",
    check:
      "An explicit condition tolerates variable latency. Repeat with a slower mock and a rejected promise.",
    ar: "انتظر ظهور النتيجة بدل مهلة ثابتة.",
  },
  "m10-v3-02": {
    issue: "An Android UI test occasionally taps a loading overlay.",
    fix: "Wait for an enabled target and reset test data",
    trap: "Double every tap",
    check:
      "Synchronization avoids races. Run from both a clean install and a previous signed-in state.",
    ar: "انتظر جاهزية العنصر قبل الضغط.",
  },
  "m10-v3-03": {
    issue: "A performance change looks faster in one debug run.",
    fix: "Repeat a fixed flow on the same release build configuration",
    trap: "Compare different devices and different build modes",
    check:
      "Hold unrelated variables constant. Report median and slow runs separately from cold startup.",
    ar: "ثبّت ظروف القياس وكرر التجربة.",
  },
  "m10-v4-01": {
    issue: "A clean install works but existing users lose settings.",
    fix: "Test an upgrade over a seeded previous build",
    trap: "Reinstall after deleting app data",
    check:
      "A fresh installation skips migration. Record settings before upgrade and compare them after launch.",
    ar: "اختبر الترقية مع بيانات الإصدار السابق.",
  },
  "m11-l01": {
    issue: "A staging build still displays the production app name.",
    fix: "Inspect resolved app config for the staging profile",
    trap: "Change the first screen heading only",
    check:
      "Launcher metadata comes from native configuration. Compare the resolved value with an installed build.",
    ar: "راجع إعدادات البناء الفعلية لاسم التطبيق.",
  },
  "m11-l03": {
    issue: "Installing staging replaces production on the same phone.",
    fix: "Assign staging a distinct Android application ID",
    trap: "Change only the launcher icon",
    check:
      "Android identifies installed apps by ID. Install both variants and check that their data stays separate.",
    ar: "استخدم معرّف تطبيق مستقل للنسخة التجريبية.",
  },
  "m11-l02": {
    issue: "The logo is clipped under a circular launcher mask.",
    fix: "Keep important foreground artwork inside the safe area",
    trap: "Fill the full square with text",
    check:
      "Launchers apply different masks. Compare round and rounded-square previews and cold-start the app.",
    ar: "اترك مساحة آمنة حول الشعار.",
  },
  "m11-l06": {
    issue: "A local update fails because its signing identity differs.",
    fix: "Use the authorized signing path for the installed variant",
    trap: "Change the display name and retry",
    check:
      "Updates require compatible signing identities. Compare certificate metadata on test artifacts before installing.",
    ar: "تحقق من توافق توقيع الإصدارين.",
  },
  "m11-l04": {
    issue: "A build intended for testers uses production configuration.",
    fix: "Select an explicit preview profile and inspect its resolved values",
    trap: "Rely on the last profile used locally",
    check:
      "Build profiles control environment and distribution. Check app ID and endpoint against the preview checklist.",
    ar: "اختر ملف البناء التجريبي صراحة.",
  },
  "m11-l05": {
    issue: "A tester cannot install the supplied AAB by tapping it.",
    fix: "Provide a signed installable APK for direct testing",
    trap: "Rename the bundle extension to apk",
    check:
      "A bundle is a publishing input. Install the test APK on a clean device and confirm the expected variant.",
    ar: "استخدم ملف تثبيت مناسبًا للاختبار المباشر.",
  },
  "m11-v3-02": {
    issue:
      "A JavaScript update calls a native module missing from older binaries.",
    fix: "Target compatible runtimes and ship a new binary for native changes",
    trap: "Increment only the display version",
    check:
      "Native capabilities belong to the installed binary. Verify the previous build stays on its compatible update.",
    ar: "اربط التحديث بإصدار التشغيل المتوافق.",
  },
  "m11-l07": {
    issue: "A team wants to limit the impact of a release regression.",
    fix: "Validate on a test track and use a staged production rollout",
    trap: "Release to every user before testing upgrades",
    check:
      "Smaller exposure gives time to detect regressions. Define a halt condition and inspect crash trends per version.",
    ar: "ابدأ بمجموعة صغيرة وحدد متى توقف النشر.",
  },
  "m11-l08": {
    issue: "A failed test still allows a deploy job to run.",
    fix: "Require successful checks before promoting the tested artifact",
    trap: "Run checks and deployment independently",
    check:
      "Express job dependencies explicitly. Force a failing test and confirm the promotion job is skipped.",
    ar: "اجعل النشر مشروطًا بنجاح الاختبارات.",
  },
  "m11-l09": {
    issue: "A minified crash report contains unreadable stack frames.",
    fix: "Upload matching source maps and tag the release",
    trap: "Use source maps from the newest unrelated build",
    check:
      "Symbolication needs matching artifacts. Trigger a controlled test error and locate its original line.",
    ar: "طابق خرائط المصدر مع الإصدار المتأثر.",
  },
  "m11-l10": {
    issue: "A new analytics SDK changes what data leaves the app.",
    fix: "Audit actual SDK behavior and update disclosures before release",
    trap: "Copy the previous release declaration unchanged",
    check:
      "Dependencies can change data collection. Compare observed test traffic with documented categories.",
    ar: "راجع البيانات التي تجمعها المكتبات الجديدة.",
  },
  "m11-l11": {
    issue: "A bad update has already migrated user data.",
    fix: "Check schema compatibility before rolling back",
    trap: "Revert the code without checking data compatibility",
    check:
      "Old code may fail on a new schema. Rehearse recovery with a migrated fixture and verify preserved records.",
    ar: "اختبر توافق البيانات قبل الرجوع لإصدار سابق.",
  },
  "m11-v3-01": {
    issue: "A native setting disappears on clean prebuild.",
    fix: "Represent the change in config or an idempotent plugin",
    trap: "Edit only the generated file each time",
    check:
      "Regeneration recreates native files. Run twice in a disposable copy and compare the resulting setting.",
    ar: "ثبّت الإعداد في مصدر التوليد.",
  },
  "m11-v3-03": {
    issue:
      "A release candidate requests a permission absent from the QA checklist.",
    fix: "Inspect the merged manifest and reconcile actual usage before rollout",
    trap: "Assume the source manifest lists every permission",
    check:
      "Libraries can add declarations. Compare the packaged manifest to the approved list and exercise denial paths.",
    ar: "راجع الأذونات الفعلية في حزمة الإصدار واختبر الرفض.",
  },
  "m11-v4-01": {
    issue:
      "A dependency works in one binary but fails after a native architecture change.",
    fix: "Check its compatibility and rebuild a minimal native example",
    trap: "Clear only the JavaScript bundle cache",
    check:
      "The native implementation must support the selected architecture. Reproduce with one dependency and one screen.",
    ar: "اختبر توافق المكتبة في بناء مصغر.",
  },
  "m11-v5-01": {
    issue: "Gradle prints hundreds of lines before BUILD FAILED.",
    fix: "Identify the failing task and inspect its causal exception",
    trap: "Change random dependency versions together",
    check:
      "The final summary hides context. Rerun the specific task with stack traces and isolate one variable at a time.",
    ar: "حدد المهمة الفاشلة واقرأ سبب الخطأ.",
  },
  "m11-v5-02": {
    issue:
      "A new Kotlin module is undefined in an existing development client.",
    fix: "Register the module and rebuild the native client",
    trap: "Reload the JavaScript bundle alone",
    check:
      "New native code must be compiled into the binary. Call one small exported method and test its error path.",
    ar: "أعد بناء العميل بعد إضافة الوحدة الأصلية.",
  },
  "m11-v5-03": {
    issue: "An interviewer asks what improved after a list optimization.",
    fix: "Show a reproducible before-and-after measurement and tradeoff",
    trap: "List the libraries used without showing the effect",
    check:
      "Evidence makes the claim testable. Include the device, dataset, metric and cost of the change in your demo.",
    ar: "اعرض نتيجة قابلة للقياس مع تكلفة التحسين.",
  },
};
