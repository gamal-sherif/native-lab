/** Individually authored mechanisms, device exercises and unseen model inputs. */
export type DeepLab = { concept: string; conceptAr: string; exercise: string; exerciseAr: string; challenge: unknown; distractors: [string,string] };
export const deeperLabs: Record<string, DeepLab> = {
  "m04-l17": {
    "concept": "A custom hook reuses logic. Each invocation still allocates its own React state. Lift the single state owner into the nearest shared parent and pass both value and updater down.",
    "conceptAr": "يعيد الخطاف المخصص استخدام المنطق، لكن لكل استدعاء حالة مستقلة. ارفع مالك الحالة إلى أقرب أب مشترك ومرّر القيمة ودالة تحديثها.",
    "exercise": "Build two increment buttons that show one shared count. Reset from either child and check both labels.",
    "exerciseAr": "أنشئ زري زيادة يعرضان عدادًا مشتركًا ثم أعد ضبطه من أي ابن وتحقق من التسميتين.",
    "challenge": 12,
    "distractors": [
      "Synchronize the two local counters in a render effect",
      "Put the current count in a module variable"
    ]
  },
  "m04-l18": {
    "concept": "A context read follows the mounted component tree upward. An inner provider shadows the outer value. The default is used only when the consumer has no provider above it.",
    "conceptAr": "تبحث قراءة السياق إلى أعلى شجرة المكونات. يحجب المزوّد الداخلي قيمة الخارجي، وتظهر القيمة الافتراضية عند غياب مزوّد أعلى القارئ.",
    "exercise": "Create light and dark toolbars under different providers. Switch the outer theme and confirm the inner override stays unchanged.",
    "exerciseAr": "أنشئ شريطي أدوات تحت مزودين مختلفين وبدّل السمة الخارجية وتأكد أن التجاوز الداخلي ثابت.",
    "challenge": [
      "light",
      "dark",
      "green"
    ],
    "distractors": [
      "Move the context's default value into useMemo",
      "Wrap only the consumer's returned children in the provider"
    ]
  },
  "m04-l19": {
    "concept": "A ref is a stable mutable container. Writing current does not schedule a render. State stores values that affect the UI, while a ref can hold an interval handle for cleanup.",
    "conceptAr": "المرجع حاوية ثابتة قابلة للتغيير. الكتابة في current لا تطلب إعادة الرسم. استخدم الحالة لبيانات الشاشة والمرجع لمعرّف المؤقت لتنظيفه.",
    "exercise": "Start and stop a timer twice. Confirm the displayed count changes and that stopping removes the only active interval.",
    "exerciseAr": "ابدأ مؤقتًا وأوقفه مرتين وتحقق من تغير العداد وإزالة المؤقت الوحيد عند الإيقاف.",
    "challenge": 14,
    "distractors": [
      "Use a memoized JSX element containing ref.current",
      "Keep the interval handle and displayed seconds in one mutable object"
    ]
  },
  "m04-l20": {
    "concept": "Reducers should compute a new snapshot without changing the previous one. Copy each changed level so reference comparison and undo see distinct histories.",
    "conceptAr": "يحسب المخفّض لقطة جديدة دون تعديل السابقة. انسخ كل مستوى متغير حتى تميّز مقارنة المراجع والتراجع بين اللقطات.",
    "exercise": "Increment one shopping-cart row, then undo. Inspect the original object to confirm its quantity was never changed.",
    "exerciseAr": "زد كمية صف في السلة ثم تراجع وافحص الكائن الأصلي للتأكد من ثبات الكمية.",
    "challenge": 15,
    "distractors": [
      "Freeze the new array after mutating the old row",
      "Replace the reducer with a ref that holds the cart"
    ]
  },
  "m04-l21": {
    "concept": "React uses keys together with element type and parent position to associate state with identity. An array index follows a slot, so reordering can attach the slot's state to another item.",
    "conceptAr": "يستخدم React المفاتيح مع نوع العنصر والأب لربط الحالة بالهوية. يتبع الفهرس موضعًا، فيمكن أن تنتقل حالته إلى عنصر آخر عند إعادة الترتيب.",
    "exercise": "Type different drafts into three contacts, sort by name, then delete one. Each surviving draft must follow its contact ID.",
    "exerciseAr": "اكتب مسودات مختلفة لثلاث جهات اتصال ثم رتّبها بالاسم واحذف واحدة. يجب أن تبقى كل مسودة مع معرّف صاحبها.",
    "challenge": [
      [
        "z",
        "a",
        "b"
      ],
      {
        "b": "Bye",
        "z": "Hi"
      }
    ],
    "distractors": [
      "Generate a new random key for each render",
      "Use the visible index and clear all drafts on every sort"
    ]
  },
  "m04-l23": {
    "concept": "An error boundary catches rendering errors in descendants and renders a fallback for that subtree. Event-handler errors and arbitrary asynchronous failures need their own error handling.",
    "conceptAr": "يلتقط حد الأخطاء أعطال الرسم في الأبناء ويعرض بديلًا لذلك الفرع. أما أخطاء معالجات الأحداث والفشل غير المتزامن فتحتاج معالجة خاصة.",
    "exercise": "Throw inside a chart render and confirm the dashboard header still works. Then throw in a button handler and handle that error separately.",
    "exerciseAr": "افتعل خطأ في رسم المخطط وتحقق أن الرأس يعمل. ثم افتعل خطأ في زر وعالجه بصورة مستقلة.",
    "challenge": true,
    "distractors": [
      "Attach a catch handler only to the chart's data promise",
      "Wrap the entire app in a try block around the JSX expression"
    ]
  },
  "m04-l24": {
    "concept": "Memoization can skip parent-driven renders when props compare equal. A fresh object or function breaks shallow equality, and state or context changes can still render the child.",
    "conceptAr": "يمكن أن يتخطى حفظ النتائج الرسم القادم من الأب عند تساوي الخصائص. يكسر الكائن أو الدالة الجديدة المقارنة السطحية، وقد تفرض الحالة أو السياق الرسم.",
    "exercise": "Profile ten clock ticks with fresh and stable props. Measure commit counts and compare the cost of the memo comparison.",
    "exerciseAr": "قِس عشر نبضات بخصائص جديدة وثابتة وقارن عدد عمليات الرسم وتكلفة المقارنة.",
    "challenge": 25,
    "distractors": [
      "Wrap the parent in useCallback",
      "Recreate the options object inside every render but use the same property values"
    ]
  },
  "m04-v3-03": {
    "concept": "Local state belongs to a component identity, not the JSX expression in isolation. Changing the key deliberately remounts the subtree, including effects and uncontrolled inputs.",
    "conceptAr": "تنتمي الحالة المحلية إلى هوية المكوّن. يؤدي تغيير المفتاح عمدًا إلى إعادة إنشاء الفرع بما فيه التأثيرات والحقول غير المتحكم بها.",
    "exercise": "Compose a draft for recipient A, switch to B and return to A. Decide whether A's draft should be stored separately or discarded.",
    "exerciseAr": "اكتب مسودة للمستلم الأول ثم انتقل للثاني وارجع. حدّد هل تحفظ مسودة الأول على حدة أم تتجاهلها.",
    "challenge": [
      12,
      12
    ],
    "distractors": [
      "Keep one constant key and change only the display label",
      "Call setState during every render"
    ]
  },
  "m05-l18": {
    "concept": "The keyboard can reduce usable layout space or overlay it, depending on platform configuration. A scroll container plus actual inset handling lets the focused field remain visible.",
    "conceptAr": "قد تقلل لوحة المفاتيح مساحة التخطيط أو تغطيها حسب إعدادات المنصة. يتيح التمرير ومعالجة التداخل الحقيقي إبقاء الحقل المحدد ظاهرًا.",
    "exercise": "Open the keyboard in portrait and landscape on a small device. Verify the final field and submit action remain reachable.",
    "exerciseAr": "افتح لوحة المفاتيح في الاتجاهين على جهاز صغير وتحقق من إمكانية الوصول للحقل الأخير وزر الإرسال.",
    "challenge": [
      620,
      180
    ],
    "distractors": [
      "Hard-code the keyboard height for every device",
      "Place the submit button outside the resizing container"
    ]
  },
  "m05-l19": {
    "concept": "The image needs a layout box before downloading. aspectRatio lets layout compute the second dimension from the first, while cover and contain control pixel fit inside that box.",
    "conceptAr": "تحتاج الصورة إلى إطار تخطيط قبل تنزيلها. تحسب نسبة الأبعاد البعد الثاني، بينما تتحكم cover وcontain في ملء الإطار.",
    "exercise": "Use a slow network and fixed width; inspect the placeholder height before the bytes arrive and compare cover with contain.",
    "exerciseAr": "استخدم شبكة بطيئة وعرضًا ثابتًا وافحص ارتفاع العنصر قبل التحميل ثم قارن نمطي الملء.",
    "challenge": 200,
    "distractors": [
      "Set resizeMode to contain without defining any dimensions",
      "Wait for image load before reserving the whole layout"
    ]
  },
  "m05-l20": {
    "concept": "Android Back handlers return true when they consume the event. A selection handler should be active only while its screen has focus, and should release the subscription on blur.",
    "conceptAr": "تعيد معالجات الرجوع true عند استهلاك الحدث. يجب أن يعمل معالج التحديد أثناء تركيز الشاشة فقط وأن يزيل اشتراكه عند فقدانه.",
    "exercise": "Select rows, press Back to clear selection, then press Back again to leave the screen. Repeat after navigating away and returning.",
    "exerciseAr": "حدد صفوفًا واضغط رجوع لمسح التحديد ثم اضغط مرة أخرى للخروج. أعد ذلك بعد التنقل والعودة.",
    "challenge": 6,
    "distractors": [
      "Always return true so Back never reaches navigation",
      "Register a new global handler every time selection changes without cleanup"
    ]
  },
  "m05-l21": {
    "concept": "ScrollView mounts its children together. FlatList virtualizes a window and may render additional rows near its edges. Stable keys and measured row behavior matter more than blindly reducing the window.",
    "conceptAr": "يعرض ScrollView جميع أبنائه معًا. تعرض FlatList نافذة افتراضية وقد تضيف صفوفًا قرب أطرافها. ثبات المفاتيح وقياس الصفوف أهم من تصغير النافذة عشوائيًا.",
    "exercise": "Open a 2,000-row feed and compare initial mounted rows and scroll blanks with a small and larger window.",
    "exerciseAr": "افتح قائمة بألفي صف وقارن الصفوف المعروضة أولًا والفراغات أثناء التمرير بنافذتين مختلفتين.",
    "challenge": 11,
    "distractors": [
      "Render all cards inside one ScrollView and memoize the header",
      "Wrap each row in its own ScrollView"
    ]
  },
  "m05-l22": {
    "concept": "A visible native Modal receives Android's close request through onRequestClose. Its visibility is controlled by application state, so that callback must update the state.",
    "conceptAr": "يستقبل Modal الظاهر طلب الإغلاق عبر onRequestClose. تتحكم حالة التطبيق في ظهوره ولذلك يجب تحديثها داخل المعالج.",
    "exercise": "Open the modal, close using the hardware Back button, and confirm the underlying screen did not navigate.",
    "exerciseAr": "افتح النافذة وأغلقها بزر الرجوع الفعلي وتأكد أن الشاشة الأساسية لم تنتقل.",
    "challenge": true,
    "distractors": [
      "Handle Back only in the underlying screen's navigation listener",
      "Set visible to true permanently and remove the close callback"
    ]
  },
  "m05-v3-01": {
    "concept": "onChange receives a native event object. onChangeText receives the text directly. Controlled inputs require a string value and a callback that stores the next string.",
    "conceptAr": "يستقبل onChange كائن الحدث الأصلي، ويستقبل onChangeText النص مباشرة. يحتاج الحقل المتحكم به قيمة نصية ومعالجًا يحفظ النص التالي.",
    "exercise": "Type English, Arabic and an empty value; confirm state remains a string and the cursor can delete all characters.",
    "exerciseAr": "اكتب نصًا إنجليزيًا وعربيًا ثم امسحه وتأكد من بقاء الحالة نصًا.",
    "challenge": {
      "nativeEvent": {
        "text": "مرحبا 123"
      }
    },
    "distractors": [
      "Store the entire native event as the input's value",
      "Read the event target as a browser DOM element"
    ]
  },
  "m05-v3-02": {
    "concept": "Fixed-size rows allow offset estimates without measuring every predecessor. The offset includes preceding separators, while length describes the row itself. Variable-height rows need measured layouts.",
    "conceptAr": "تتيح الصفوف ثابتة الحجم حساب الإزاحة دون قياس السابق. تشمل الإزاحة الفواصل السابقة بينما يصف length طول الصف نفسه. تحتاج الصفوف المتغيرة قياسًا.",
    "exercise": "Jump to rows 1, 20 and 500. Compare the visible top edge against the expected offset and look for off-by-one separator errors.",
    "exerciseAr": "انتقل للصفوف 1 و20 و500 وقارن الحافة بالإزاحة المتوقعة وابحث عن أخطاء حساب الفواصل.",
    "challenge": 27,
    "distractors": [
      "Use the row height alone and ignore separators",
      "Use index plus separator height without multiplying row length"
    ]
  },
  "m05-v3-03": {
    "concept": "Screen readers need a semantic role and a useful accessible name. Decorative icons can be hidden from accessibility so the parent announces one complete action.",
    "conceptAr": "تحتاج قارئات الشاشة دورًا دلاليًا واسمًا مفيدًا. يمكن إخفاء الأيقونات الزخرفية من الوصول حتى يعلن الأب الإجراء كاملًا مرة واحدة.",
    "exercise": "Enable TalkBack, focus delete actions from different cards and verify each label identifies its target.",
    "exerciseAr": "فعّل TalkBack وانتقل لأزرار حذف بطاقات مختلفة وتحقق أن كل تسمية تحدد العنصر.",
    "challenge": "Draft",
    "distractors": [
      "Use the same label for every delete control",
      "Make the decorative icon and its wrapper two separate accessibility stops"
    ]
  },
  "m05-v4-01": {
    "concept": "Form state and validation state are separate. Reset after a successful submission, keep user values on failure, and use field errors to focus the first invalid control.",
    "conceptAr": "حالة النموذج مستقلة عن التحقق. صفّر القيم بعد نجاح الإرسال واحتفظ بها عند الفشل واستخدم أخطاء الحقول لتركيز أول حقل غير صالح.",
    "exercise": "Submit an invalid form, correct one field, then simulate a server rejection. Verify all other entered values survive.",
    "exerciseAr": "أرسل نموذجًا غير صالح وصحح حقلًا ثم حاكِ رفض الخادم وتحقق من بقاء بقية القيم.",
    "challenge": [
      true,
      true,
      false,
      true
    ],
    "distractors": [
      "Clear all fields in a finally block",
      "Focus the submit button whenever any validation failure occurs"
    ]
  },
  "m06-v3-01": {
    "concept": "Design tokens turn repeated literal values into shared decisions. A base spacing unit and named scale let a global adjustment propagate consistently across related components.",
    "conceptAr": "تحوّل رموز التصميم القيم المتكررة إلى قرارات مشتركة. تتيح وحدة أساسية ومقياس مسمّى تعديل المسافات بصورة متناسقة.",
    "exercise": "Define shared compact and regular spacing, then change the base from 4 to 6. Inspect nested cards for consistent padding.",
    "exerciseAr": "عرّف مسافتين مشتركتين ثم غيّر الوحدة من 4 إلى 6 وافحص البطاقات المتداخلة.",
    "challenge": 10,
    "distractors": [
      "Copy the numeric padding separately into every component",
      "Scale padding using each card's random width"
    ]
  },
  "m06-v3-02": {
    "concept": "Absolute positioning uses a containing block. A relative avatar wrapper anchors the badge; zIndex affects paint order rather than coordinates.",
    "conceptAr": "يستخدم التموضع المطلق حاوية مرجعية. يثبت غلاف الصورة النسبي الشارة بينما يؤثر zIndex في ترتيب الرسم دون الإحداثيات.",
    "exercise": "Move the avatar horizontally inside a list card and verify the badge follows its right corner under both stacking orders.",
    "exerciseAr": "حرّك الصورة أفقيًا داخل بطاقة وتأكد من تبعية الشارة للركن الأيمن في ترتيبي الرسم.",
    "challenge": 43,
    "distractors": [
      "Increase zIndex until the badge snaps to the avatar",
      "Calculate badge position from the screen width only"
    ]
  },
  "m06-l15": {
    "concept": "Scaled text height can exceed a fixed card height. Let content determine vertical size, allow wrapping and validate combined font and window constraints.",
    "conceptAr": "قد يتجاوز ارتفاع النص المكبّر ارتفاع البطاقة الثابت. دع المحتوى يحدد الارتفاع واسمح بالالتفاف واختبر قيود الخط والنافذة معًا.",
    "exercise": "Set font scale to 200%, narrow the window and force a two-line translated error. Check neither line clips.",
    "exerciseAr": "اجعل مقياس الخط 200٪ وضيّق النافذة واعرض خطأ مترجمًا من سطرين وتحقق من عدم القص.",
    "challenge": 1.7,
    "distractors": [
      "Disable font scaling for every error message",
      "Set a fixed lineHeight and crop overflow"
    ]
  },
  "m06-l16": {
    "concept": "The current color scheme is a reactive input. Deriving surface and text tokens from it keeps related components consistent when the system appearance changes.",
    "conceptAr": "نظام الألوان الحالي مدخل تفاعلي. اشتق رموز الخلفية والنص منه لتبقى المكونات متناسقة عند تغير مظهر النظام.",
    "exercise": "Switch system appearance while a dialog is open; check its background, text and focus contrast without closing it.",
    "exerciseAr": "بدّل مظهر النظام أثناء فتح النافذة وافحص الخلفية والنص والتركيز دون إغلاقها.",
    "challenge": "unknown",
    "distractors": [
      "Read the scheme only once into a module constant",
      "Set a white dialog background and change only its title color"
    ]
  },
  "m06-l17": {
    "concept": "Logical start and end follow writing direction. Keep identifiers and code in their native character order, while aligning logical leading and trailing controls using directional layout properties.",
    "conceptAr": "يتبع البدء والنهاية المنطقيان اتجاه الكتابة. حافظ على ترتيب رموز المعرفات والشيفرة واضبط الأزرار بمواقع منطقية.",
    "exercise": "Render the same order card in English and Arabic. Confirm the trailing action moves while the order number stays intact.",
    "exerciseAr": "اعرض بطاقة الطلب باللغتين وتأكد من انتقال الإجراء الطرفي وثبات ترتيب رقم الطلب.",
    "challenge": "rtl",
    "distractors": [
      "Reverse every string and retain fixed left/right padding",
      "Mirror the entire screen including numbers and code"
    ]
  },
  "m06-l18": {
    "concept": "A small visible icon can have a larger interactive box. Adding symmetric hit area increases reach without requiring the artwork itself to become oversized. Check adjacent hit regions and contrast.",
    "conceptAr": "يمكن لأيقونة صغيرة أن تمتلك منطقة تفاعل أكبر. توسع المساحة المتماثلة اللمس دون تكبير الرسم، مع فحص تداخل مناطق اللمس والتباين.",
    "exercise": "Compare 24 and 48-unit controls on a phone. Tap near the boundary and verify nearby actions cannot trigger accidentally.",
    "exerciseAr": "قارن زرين ثم اضغط قرب الحافة وتأكد من عدم تشغيل أزرار مجاورة بالخطأ.",
    "challenge": 40,
    "distractors": [
      "Increase the icon resolution while keeping the pressable 24 units",
      "Add transparent overlap across the neighboring button"
    ]
  },
  "m06-v3-03": {
    "concept": "Window size can change independently of the device model. Compute columns from current available width and spacing, leaving a minimum flexible column for compact windows.",
    "conceptAr": "قد يتغير حجم النافذة مستقلًا عن نوع الجهاز. احسب الأعمدة من العرض المتاح والمسافات مع عمود مرن واحد كحد أدنى.",
    "exercise": "Resize from wide tablet to split screen and near the 392-unit boundary. Verify no cards overflow.",
    "exerciseAr": "غيّر الحجم من لوحي واسع إلى شاشة مقسمة وقرب حد 392 وتحقق من عدم تجاوز البطاقات.",
    "challenge": 573,
    "distractors": [
      "Cache the initial screen width at module import",
      "Always use the tablet's highest column count"
    ]
  },
  "m07-l01": {
    "concept": "File-based routing creates a route from eligible files under the route root. Layout files configure nesting. Helpers outside the route root avoid accidentally becoming screens.",
    "conceptAr": "ينشئ التوجيه المعتمد على الملفات مسارات من الملفات المؤهلة داخل الجذر. تضبط ملفات التخطيط التداخل وتبقى الأدوات خارجه.",
    "exercise": "Create a route screen and helper in different directories. Inspect the route tree and verify only the screen appears.",
    "exerciseAr": "أنشئ شاشة وأداة في مجلدين وافحص الشجرة وتأكد من ظهور الشاشة فقط.",
    "challenge": "app/orders/[id].tsx",
    "distractors": [
      "Export a default helper component from the route folder",
      "Put every utility file beside its route and navigate by filename"
    ]
  },
  "m07-l02": {
    "concept": "Tabs usually own separate stacks. Pushing a detail into a tab's stack retains the tab navigator and previous history. Moving it to a root stack intentionally changes chrome.",
    "conceptAr": "تمتلك التبويبات عادةً مكدسات مستقلة. دفع التفاصيل داخل مكدس التبويب يحفظ شريط التبويبات والتاريخ بينما يغير المكدس الجذري الواجهة.",
    "exercise": "Open a detail from the orders tab, switch tabs, return and press Back. Observe which history belongs to each tab.",
    "exerciseAr": "افتح تفاصيل من الطلبات وبدّل التبويب ثم عد واضغط رجوع ولاحظ التاريخ المملوك لكل تبويب.",
    "challenge": [
      "home",
      "list",
      "search"
    ],
    "distractors": [
      "Replace the entire root navigator on every detail push",
      "Reset every tab stack when opening an item"
    ]
  },
  "m07-l03": {
    "concept": "Route parameters come from outside the screen and may have unexpected shapes. Validate the raw value before parsing or issuing a request. Number conversion alone may accept partial or unwanted values.",
    "conceptAr": "تأتي معاملات المسار من خارج الشاشة وقد تحمل أشكالًا غير متوقعة. تحقق من القيمة الخام قبل التحويل أو الطلب، فالتحويل وحده لا يكفي.",
    "exercise": "Enter a valid zero ID, an array parameter and a value with letters. No network call should occur when validation fails.",
    "exerciseAr": "أدخل الرقم صفرًا ومعامل مصفوفة وقيمة بأحرف وتأكد من عدم إرسال طلب عند فشل التحقق.",
    "challenge": "0042",
    "distractors": [
      "Call parseInt on any input and use the result immediately",
      "Cast the parameter to string with TypeScript and skip runtime validation"
    ]
  },
  "m07-l04": {
    "concept": "The initial unknown session state differs from a known signed-out state. Render a restoration screen until hydration settles, then choose the appropriate route. The backend still authorizes requests.",
    "conceptAr": "تختلف الجلسة غير المعروفة أولًا عن حالة الخروج المؤكدة. اعرض شاشة استعادة حتى التحميل ثم اختر المسار، ويظل الخادم مسؤولًا عن التفويض.",
    "exercise": "Start with a stored session and a slow restoration. Verify login never flashes, then test expiry and actual sign-out.",
    "exerciseAr": "ابدأ بجلسة محفوظة واستعادة بطيئة وتأكد من عدم ظهور الدخول للحظة ثم اختبر انتهاء الجلسة والخروج.",
    "challenge": false,
    "distractors": [
      "Treat an unknown session as false until loading finishes",
      "Use route visibility as a replacement for API authorization"
    ]
  },
  "m07-l05": {
    "concept": "A provider's lifetime follows its position in the tree. Put cross-screen cart state above screens that come and go. Keep transient input state local when no other screen needs it.",
    "conceptAr": "يتبع عمر المزوّد موضعه في الشجرة. ضع حالة السلة المشتركة أعلى الشاشات المؤقتة، واحتفظ بحالة الإدخال المحلية عند عدم الحاجة للمشاركة.",
    "exercise": "Add items on two product screens, navigate to checkout and verify the count; unmount a product screen and repeat.",
    "exerciseAr": "أضف عناصر من شاشتين وانتقل للدفع وتحقق من العدد ثم أزل إحدى الشاشات وكرر.",
    "challenge": [
      3,
      0,
      4
    ],
    "distractors": [
      "Create a new CartProvider inside each product screen",
      "Pass only the current product quantity as the whole checkout state"
    ]
  },
  "m07-l06": {
    "concept": "Immutable updates create a changed reference at the level a selector observes. Mutating a nested object and retaining its reference can prevent subscriptions from detecting the change.",
    "conceptAr": "تنشئ التحديثات غير القابلة للتعديل مرجعًا جديدًا عند المستوى الذي يراقبه المنتقي. قد يخفي تعديل عنصر متداخل مع بقاء مرجعه التغيير.",
    "exercise": "Toggle a preference three times while logging selector notifications. Compare an immutable update with a nested mutation.",
    "exerciseAr": "بدّل تفضيلًا ثلاث مرات وسجّل إشعارات المنتقي وقارن النسخ بالتعديل المتداخل.",
    "challenge": [
      0,
      1
    ],
    "distractors": [
      "Mutate settings.dark and return the same settings object",
      "Subscribe to the whole app and force every screen to render"
    ]
  },
  "m07-l07": {
    "concept": "Cold links are captured at launch, while warm links arrive as events. Route both through one validator and dispose event subscriptions. Deduplicate if your routing contract can deliver the same intent twice.",
    "conceptAr": "تُقرأ الروابط الباردة عند التشغيل والدافئة كأحداث. وجّه الحالتين لمتحقق واحد وأزل الاشتراك وأزل التكرار إذا سمح العقد بوصول النية مرتين.",
    "exercise": "Open a link with the app closed, then send another while active. Verify both destinations are processed in order.",
    "exerciseAr": "افتح رابطًا والتطبيق مغلق ثم أرسل آخر وهو نشط وتحقق من معالجة الوجهتين بالترتيب.",
    "challenge": [
      null,
      "orders",
      "profile",
      ""
    ],
    "distractors": [
      "Read only the initial URL once when a screen mounts",
      "Register a different uncleaned event handler for each route"
    ]
  },
  "m07-l08": {
    "concept": "Selectors subscribe to a narrow projection of a store. Changes outside that projection should not trigger a component update when its selected value remains equal.",
    "conceptAr": "تشترك المنتقيات في إسقاط محدود من المخزن. ينبغي ألا تؤدي التغييرات خارجه إلى تحديث المكوّن طالما بقيت القيمة المنتقاة متساوية.",
    "exercise": "Log price-row renders while typing into search, then change one price. Only the affected selected value should trigger updates.",
    "exerciseAr": "سجّل رسم صف السعر أثناء البحث ثم غيّر سعرًا واحدًا وتحقق من تحديث القيمة المتأثرة فقط.",
    "challenge": [
      "price",
      "name",
      "price",
      "query",
      "price"
    ],
    "distractors": [
      "Read the entire state object in every row",
      "Store the query in the root price object"
    ]
  },
  "m07-v3-01": {
    "concept": "Parenthesized groups organize nested layouts without becoming literal URL segments. A route's public path and its internal layout grouping are separate concepts.",
    "conceptAr": "تنظم المجموعات بين الأقواس التخطيطات المتداخلة دون أن تصبح أجزاء حرفية من الرابط. المسار العام والتجميع الداخلي مفهومان مختلفان.",
    "exercise": "Move orders into a tab group and verify the public URL still opens it from a cold link.",
    "exerciseAr": "انقل الطلبات إلى مجموعة تبويب وتأكد من فتح الرابط العام لها من تشغيل بارد.",
    "challenge": [
      "(app)",
      "(tabs)",
      "orders",
      "123"
    ],
    "distractors": [
      "Include every parenthesized group verbatim in external links",
      "Rename all folders to match the visible tab labels"
    ]
  },
  "m07-v3-02": {
    "concept": "A mounted screen may be hidden underneath another screen. Focus controls whether expensive camera work should run. Cleanup must release on blur and unmount.",
    "conceptAr": "قد تكون الشاشة المنشأة مخفية تحت أخرى. يحدد التركيز تشغيل الكاميرا المكلف ويجب تحريرها عند فقدانه أو إزالة الشاشة.",
    "exercise": "Start a camera, push another screen, then go Back. Confirm the camera stops while hidden and starts once on return.",
    "exerciseAr": "شغّل الكاميرا وافتح شاشة فوقها ثم ارجع وتأكد من توقفها أثناء الاختفاء وتشغيلها مرة واحدة عند العودة.",
    "challenge": [
      false,
      true
    ],
    "distractors": [
      "Start the camera in a mount-only effect and ignore focus",
      "Restart the camera after every render regardless of visibility"
    ]
  },
  "m07-v3-03": {
    "concept": "An action records a state transition. A reducer must produce the same result when replaying the same action sequence; asynchronous effects belong outside the reducer.",
    "conceptAr": "يسجل الإجراء انتقالًا في الحالة. يجب أن يعطي المخفّض النتيجة نفسها عند إعادة تسلسل الإجراءات، وتبقى التأثيرات غير المتزامنة خارجه.",
    "exercise": "Record fulfilled quantity updates, replay them from zero, and verify no network request is triggered by replay.",
    "exerciseAr": "سجّل تحديثات الكمية الناجحة وأعد تشغيلها من صفر وتأكد من عدم حدوث طلب شبكة.",
    "challenge": [
      5,
      -2,
      8,
      0
    ],
    "distractors": [
      "Call fetch directly from a reducer to obtain the new value",
      "Use Date.now inside the reducer to decide whether to apply an action"
    ]
  },
  "m07-v4-01": {
    "concept": "A missing route is a routing failure; an error boundary handles a failure while rendering an existing route. The recovery UI should address the actual failure type.",
    "conceptAr": "المسار المفقود فشل توجيه، وحد الأخطاء يعالج فشل رسم مسار موجود. يجب أن تتوافق واجهة التعافي مع نوع الفشل.",
    "exercise": "Open a nonexistent path and separately trigger a known screen error. Make find and retry lead to appropriate recovery actions.",
    "exerciseAr": "افتح مسارًا غير موجود وافتعل خطأ في شاشة معروفة وتأكد من اختلاف إجراءات البحث وإعادة المحاولة.",
    "challenge": "crash",
    "distractors": [
      "Always redirect a rendering crash to an unrelated missing page",
      "Retry an unknown URL without changing it"
    ]
  },
  "m08-v3-01": {
    "concept": "Fetch may resolve for HTTP failures because a response arrived successfully. Inspect status before reading the body, and handle no-content responses without parsing JSON.",
    "conceptAr": "قد ينجح fetch في إرجاع استجابة HTTP فاشلة لأنها وصلت. افحص الحالة قبل قراءة الجسم وعالج غياب المحتوى دون تحليل JSON.",
    "exercise": "Mock 200 with JSON, 204 without a body, and 422 with an error. Observe exactly which view each response selects.",
    "exerciseAr": "حاكِ 200 مع JSON و204 دون جسم و422 بخطأ وتحقق من الشاشة المناسبة لكل استجابة.",
    "challenge": 201,
    "distractors": [
      "Treat every resolved fetch promise as a successful record",
      "Call response.json for every successful status including 204"
    ]
  },
  "m08-l18": {
    "concept": "Values embedded in a client bundle are readable by the device owner. Public environment variables configure endpoints or feature flags. Privileged service credentials belong on a server.",
    "conceptAr": "يمكن قراءة القيم المضمنة في حزمة العميل. تضبط متغيرات البيئة العامة العناوين أو الميزات، وتبقى بيانات الخدمة الحساسة في الخادم.",
    "exercise": "Inspect an exported bundle for a fictional secret marker. Move the privileged operation behind a server endpoint and check the marker disappears.",
    "exerciseAr": "افحص حزمة مصدرة بحثًا عن علامة سر وهمية ثم انقل العملية الحساسة للخادم وتأكد من اختفاء العلامة.",
    "challenge": {
      "apiUrl": "https://demo.invalid",
      "secret": "fictional",
      "region": "qa"
    },
    "distractors": [
      "Rename the privileged secret to avoid a public prefix while still embedding it",
      "Base64-encode the API key and ship it with the app"
    ]
  },
  "m08-l14": {
    "concept": "PATCH applies a partial modification under the API contract. PUT often replaces a representation. Preserve unspecified fields and confirm whether nested objects merge or replace according to the server's contract.",
    "conceptAr": "يطبق PATCH تعديلًا جزئيًا وفق عقد الواجهة. غالبًا يستبدل PUT التمثيل. احتفظ بالحقول الغائبة وتحقق من قواعد الكائنات المتداخلة.",
    "exercise": "Edit a profile name only and inspect the stored ID and photo before and after the request.",
    "exerciseAr": "عدّل الاسم فقط وافحص المعرف والصورة قبل الطلب وبعده.",
    "challenge": [
      {
        "id": 17,
        "name": "K",
        "photo": "p"
      },
      {
        "name": "New",
        "photo": null
      }
    ],
    "distractors": [
      "Replace the profile with only the fields supplied by the form",
      "Send every missing field as null automatically"
    ]
  },
  "m08-l15": {
    "concept": "A query cache must distinguish accounts as well as resources. On account switching, cancel active work and remove data scoped to the old session to prevent stale private data appearing.",
    "conceptAr": "يجب تمييز الحسابات والموارد في الذاكرة المؤقتة. عند تبديل الحساب ألغِ العمل وامسح بيانات الجلسة السابقة لمنع ظهور معلوماتها.",
    "exercise": "Sign in as A, open inbox, switch to B while A's request is delayed. Verify B never sees A's result.",
    "exerciseAr": "سجّل الدخول بحساب أول وافتح البريد ثم بدّل الحساب أثناء تأخر الطلب وتأكد من عدم ظهور بيانات الأول.",
    "challenge": "test-user",
    "distractors": [
      "Use one inbox cache key for every account",
      "Clear authentication UI while retaining an unscoped inbox query"
    ]
  },
  "m08-l16": {
    "concept": "A 401 can indicate expired credentials. Attempt one controlled renewal and retry with the new credential. Repeated unauthorized responses require session recovery instead of an infinite retry loop.",
    "conceptAr": "قد تعني 401 انتهاء الاعتماد. حاول التجديد مرة مضبوطة ثم أعد الطلب بالاعتماد الجديد. يستلزم تكرار الرفض معالجة الجلسة بدل حلقة إعادة لا نهائية.",
    "exercise": "Mock expired tokens, a successful renewal, and another 401. Count requests and stop at the limit.",
    "exerciseAr": "حاكِ انتهاء الرمز وتجديدًا ناجحًا ثم 401 أخرى واحسب الطلبات وأوقفها عند الحد.",
    "challenge": 2,
    "distractors": [
      "Renew recursively on every 401 without tracking attempts",
      "Retry using the old access token after renewal"
    ]
  },
  "m08-l19": {
    "concept": "A query key identifies the data represented by a cache entry. Include every variable that changes the request, so a new selection reads or fetches the correct result.",
    "conceptAr": "يعرّف مفتاح الاستعلام البيانات في الذاكرة المؤقتة. أدرج كل متغير يغيّر الطلب ليقرأ الاختيار الجديد النتيجة الصحيحة أو يجلبها.",
    "exercise": "Switch cities twice with different network delays and return to the original. Inspect cached results by key.",
    "exerciseAr": "بدّل المدن مرتين بتأخيرات مختلفة ثم عد للأصل وافحص النتائج حسب المفتاح.",
    "challenge": "Alexandria",
    "distractors": [
      "Use a constant weather key independent of city",
      "Put the city name only in the rendered label"
    ]
  },
  "m08-l20": {
    "concept": "Input controls normally emit strings. Validate blank values before conversion since Number of whitespace is zero, and reject nonfinite results. Schema rules should distinguish missing values from valid zero.",
    "conceptAr": "ترسل الحقول نصوصًا عادةً. تحقق من الفراغ قبل التحويل لأن تحويله يعطي صفرًا وارفض القيم غير المحدودة. ميّز الغياب عن الصفر الصالح.",
    "exercise": "Test blank, zero, a decimal and Infinity in the amount field before the submit request is built.",
    "exerciseAr": "اختبر الفراغ والصفر والعشري وInfinity في حقل المبلغ قبل إنشاء الطلب.",
    "challenge": "Infinity",
    "distractors": [
      "Use Boolean(Number(text)) to reject invalid entries",
      "Convert new text with Number and accept every result including NaN"
    ]
  },
  "m08-l21": {
    "concept": "Cancellation can save resources, but response ordering still matters. Associate each request with an increasing token and commit only the newest active result.",
    "conceptAr": "يوفر الإلغاء الموارد، لكن ترتيب الاستجابات يظل مهمًا. اربط كل طلب برقم متزايد واعتمد أحدث نتيجة نشطة فقط.",
    "exercise": "Issue A then B. Deliver B first and A later; verify A cannot overwrite B, even if both return 200.",
    "exerciseAr": "أرسل الطلب الأول ثم الثاني واستقبل الثاني أولًا ثم الأول وتأكد من عدم الكتابة فوق النتيجة الأحدث.",
    "challenge": [
      12,
      9,
      11,
      10
    ],
    "distractors": [
      "Always commit the last response to arrive",
      "Select the fastest request as the source of truth"
    ]
  },
  "m08-l22": {
    "concept": "Concurrent expired-token failures should share one in-flight refresh promise. Waiters resume with the renewed credential or all receive the renewal failure. Clear the promise once settled.",
    "conceptAr": "يجب أن تشترك طلبات الرمز المنتهي المتزامنة في وعد تجديد واحد. يكمل الجميع بالرمز الجديد أو يستقبلون الفشل، ثم يُمسح الوعد عند انتهائه.",
    "exercise": "Trigger eight simultaneous 401 responses, count refresh calls and test both renewal success and failure.",
    "exerciseAr": "افتعل ثماني استجابات 401 متزامنة واحسب التجديدات واختبر النجاح والفشل.",
    "challenge": 8,
    "distractors": [
      "Start an independent renewal for each rejected request",
      "Store the first refreshed token permanently without considering logout"
    ]
  },
  "m08-v3-02": {
    "concept": "A paginated result has ordering and identity. Joining pages can repeat an item across page boundaries. Deduplicate by stable ID while retaining the server's order when that is the chosen contract.",
    "conceptAr": "للنتائج المقسمة ترتيب وهوية. قد يكرر دمج الصفحات عنصرًا عند الحدود. أزل التكرار حسب المعرّف الثابت مع حفظ الترتيب المتفق عليه.",
    "exercise": "Load two overlapping pages, refresh the first, and ensure no item is duplicated or lost after a failed mutation.",
    "exerciseAr": "حمّل صفحتين متداخلتين وحدّث الأولى وتأكد من عدم التكرار أو الفقد بعد فشل تعديل.",
    "challenge": [
      [
        4,
        1,
        4
      ],
      [
        1,
        8,
        4
      ]
    ],
    "distractors": [
      "Append every returned page without checking identity",
      "Sort all IDs numerically to eliminate page-order problems"
    ]
  },
  "m08-v3-03": {
    "concept": "Reconnects can replay messages. A cursor or sequence number identifies previously acknowledged events. Deduplicate replay and track gaps so missing messages can be requested.",
    "conceptAr": "قد يعيد الاتصال إرسال الرسائل. يحدد المؤشر أو الرقم التسلسلي الأحداث المؤكدة مسبقًا. امنع التكرار وتتبع الفجوات لطلب المفقود.",
    "exercise": "Disconnect after message 8, replay 8 through 11 with duplicates, then display a missing sequence warning if a gap remains.",
    "exerciseAr": "افصل بعد الرسالة 8 وأعد 8 إلى 11 بتكرار ثم اعرض تحذيرًا عند وجود فجوة.",
    "challenge": [
      12,
      9,
      8,
      12,
      10
    ],
    "distractors": [
      "Clear all chat history on reconnect and display only the next message",
      "Append every event because the socket guarantees no duplicates"
    ]
  },
  "m08-v3-04": {
    "concept": "A completed transfer needs both received size and integrity or format validation. Keep partial data in a temporary location, then publish the validated file to its final name.",
    "conceptAr": "يحتاج النقل المكتمل اكتمال الحجم والتحقق من السلامة أو الصيغة. احفظ البيانات الجزئية مؤقتًا ثم انشر الملف المتحقق منه باسمه النهائي.",
    "exercise": "Abort a download at 70%, resume or restart it and simulate checksum failure. Only a verified complete file should be visible.",
    "exerciseAr": "أوقف التنزيل عند 70٪ واستأنفه أو أعده وحاكِ فشل التحقق وتأكد من ظهور الملف المكتمل فقط.",
    "challenge": [
      100,
      100,
      true
    ],
    "distractors": [
      "Publish the file when the first bytes arrive",
      "Mark completion solely from received byte count without validation"
    ]
  },
  "m08-v3-05": {
    "concept": "The state value binds an OAuth response to the pending authorization request. A complete native sign-in flow also checks redirect handling, PKCE and appropriate token validation including OIDC nonce when used.",
    "conceptAr": "يربط state استجابة OAuth بطلب التفويض المعلق. ويتحقق التدفق الكامل من إعادة التوجيه وPKCE والرموز وnonce عند استخدام OIDC.",
    "exercise": "Simulate a successful redirect with matching state, a missing state and a response for another pending request.",
    "exerciseAr": "حاكِ إعادة توجيه بقيمة مطابقة ثم قيمة غائبة ثم استجابة لطلب معلق آخر.",
    "challenge": [
      "pending-2",
      "pending-1"
    ],
    "distractors": [
      "Accept any redirect that includes an authorization code",
      "Use a global constant state shared by all sign-in transactions"
    ]
  },
  "m08-v4-01": {
    "concept": "An API contract defines shape as well as status. Validate an unknown payload before passing it to a list; test empty valid data and malformed successful responses separately.",
    "conceptAr": "يحدد عقد الواجهة الشكل والحالة. تحقق من الجسم غير المعروف قبل تمريره للقائمة واختبر البيانات الفارغة الصالحة والاستجابة الناجحة المشوهة.",
    "exercise": "Return 200 with an empty data array, then 200 with a string data field. Show different empty and invalid-response states.",
    "exerciseAr": "أعد 200 بمصفوفة فارغة ثم 200 بحقل نصي واعرض حالتي فراغ واستجابة غير صالحة مختلفتين.",
    "challenge": {
      "data": [
        {
          "id": 1
        },
        {
          "id": 2
        },
        {
          "id": 3
        }
      ]
    },
    "distractors": [
      "Treat any truthy data field as a list",
      "Replace every malformed response with an empty list silently"
    ]
  },
  "m13-l01": {
    "concept": "A relational database can select, join and filter structured records without loading all records into the UI. Choose storage by access pattern and sensitivity rather than convenience alone.",
    "conceptAr": "تستطيع قاعدة البيانات العلائقية اختيار وربط وتصفية السجلات دون تحميلها جميعًا. اختر التخزين حسب نمط الوصول والحساسية لا السهولة فقط.",
    "exercise": "Insert orders for two users and query only user 2's IDs. Compare the retrieved count with the UI list.",
    "exerciseAr": "أدخل طلبات لمستخدمين واستعلم عن معرفات المستخدم الثاني فقط وقارن العدد بالقائمة.",
    "challenge": [
      [
        2,
        7
      ],
      [
        1,
        9
      ],
      [
        2,
        12
      ],
      [
        3,
        1
      ]
    ],
    "distractors": [
      "Serialize all users' records into a single preference value",
      "Filter only in the UI after displaying all cached records"
    ]
  },
  "m08-l17": {
    "concept": "Secure storage uses a platform-backed mechanism for small sensitive values. Preferences are suitable for non-sensitive settings. Sign-out must delete credentials and clear account-scoped data.",
    "conceptAr": "يستخدم التخزين الآمن آلية نظام لحفظ القيم الحساسة الصغيرة. تناسب التفضيلات الإعدادات غير الحساسة، ويجب حذف الاعتماد وبيانات الحساب عند الخروج.",
    "exercise": "Store a fictional token and theme, restart, sign out and verify only the non-sensitive preference remains.",
    "exerciseAr": "احفظ رمزًا وهميًا وسمة ثم أعد التشغيل والخروج وتحقق من بقاء التفضيل وحده.",
    "challenge": "token",
    "distractors": [
      "Keep the access token alongside the theme in plain preferences",
      "Choose storage based only on which API has the simplest syntax"
    ]
  },
  "m13-l02": {
    "concept": "A migration transforms an existing database schema and its rows to a new version. Backfill only missing values and keep the migration transactional. Retrying must not reverse explicit user choices.",
    "conceptAr": "يحوّل الترحيل المخطط والسجلات الموجودة لإصدار جديد. املأ القيم الغائبة فقط واجعل الترحيل داخل معاملة كي لا تعكس الإعادة خيارات المستخدم.",
    "exercise": "Create records with absent, false and true active values; migrate twice and compare every row after each run.",
    "exerciseAr": "أنشئ سجلات بقيم غائبة وخاطئة وصحيحة ورحّل مرتين وقارن الصفوف.",
    "challenge": {
      "id": 8,
      "active": false,
      "name": "disabled"
    },
    "distractors": [
      "Set active to true on every migrated row including explicit false",
      "Delete the previous database whenever the schema version changes"
    ]
  },
  "m13-v3-01": {
    "concept": "A transaction groups related writes into one commit. If credit fails, rollback must restore the debit too, preserving the total. A UI success message belongs after commit.",
    "conceptAr": "تجمع المعاملة الكتابات المرتبطة في اعتماد واحد. إذا فشل الإيداع يجب التراجع عن الخصم أيضًا وثبات الإجمالي. يظهر النجاح بعد الاعتماد.",
    "exercise": "Inject an error between debit and credit, close and reopen the database and verify both balances and their sum.",
    "exerciseAr": "افتعل خطأ بين الخصم والإيداع وأغلق وأعد فتح القاعدة وتحقق من الرصيدين ومجموعهما.",
    "challenge": false,
    "distractors": [
      "Commit each account update independently",
      "Retry only the debit after a failed credit"
    ]
  },
  "m13-v5-01": {
    "concept": "Composite index order affects which predicates and ordering can use it. With equality on a user column and sorting by timestamp, the equality column is a reasonable leading candidate. Confirm in EXPLAIN QUERY PLAN.",
    "conceptAr": "يؤثر ترتيب الفهرس المركب في الشروط والترتيب الممكن استخدامهما. عند مساواة المستخدم وترتيب الوقت تكون المساواة مرشحًا للبداية. تحقق بخطة الاستعلام.",
    "exercise": "Populate realistic orders, compare query plans and measured times with and without the index, and account for insert overhead.",
    "exerciseAr": "املأ طلبات واقعية وقارن الخطط والأزمنة مع الفهرس ودونه واحسب تكلفة الإدخال.",
    "challenge": "tenant_id",
    "distractors": [
      "Create an unrelated index on the display name",
      "Choose an index without inspecting the WHERE and ORDER BY clauses"
    ]
  },
  "m13-v3-03": {
    "concept": "Default state exists before asynchronous storage hydration finishes. Saving that default too early can overwrite persisted values. Wait for hydration and a genuine dirty edit.",
    "conceptAr": "توجد الحالة الافتراضية قبل اكتمال تحميل التخزين غير المتزامن. قد تمحو الكتابة المبكرة القيم المحفوظة. انتظر التحميل وتغييرًا فعليًا.",
    "exercise": "Delay storage loading, edit only after hydration and inspect the persisted value before and after the first autosave.",
    "exerciseAr": "أخّر تحميل التخزين وعدّل بعده فقط وافحص القيمة قبل الحفظ الآلي الأول وبعده.",
    "challenge": [
      false,
      false
    ],
    "distractors": [
      "Autosave the default immediately on mount",
      "Write every render regardless of whether loading completed"
    ]
  },
  "m13-v4-01": {
    "concept": "Connectivity signals are triggers, not proof a backend is reachable. Keep one synchronization worker at a time and test pending work; retry with bounded backoff after transient failures.",
    "conceptAr": "إشارات الاتصال محفزات وليست إثبات وصول الخادم. شغّل عامل مزامنة واحدًا فقط عند عمل معلق وأعد المحاولة بتأخير محدود.",
    "exercise": "Toggle offline and online repeatedly with queued edits and one slow sync. Track active workers and pending items.",
    "exerciseAr": "بدّل الاتصال مرارًا مع تعديلات معلقة ومزامنة بطيئة وتتبّع العمال النشطين والعناصر المعلقة.",
    "challenge": [
      false,
      true,
      true
    ],
    "distractors": [
      "Launch a new worker on every network event",
      "Delete queued changes whenever the network reports online"
    ]
  },
  "m13-l03": {
    "concept": "An offline-first UI may display an optimistic local edit before the server accepts it. Distinguish absence of a pending edit from a legitimate empty value and reconcile on acknowledgement.",
    "conceptAr": "قد تعرض الواجهة التعديل المحلي قبل قبول الخادم. ميّز عدم وجود تعديل عن قيمة فارغة مشروعة ووفّق البيانات عند التأكيد.",
    "exercise": "Edit a title to empty offline, reconnect and observe that the pending empty string is kept until server acknowledgement.",
    "exerciseAr": "افرغ العنوان دون اتصال ثم اتصل وتأكد من حفظ النص الفارغ المعلق حتى تأكيد الخادم.",
    "challenge": [
      "draft",
      "remote-v2"
    ],
    "distractors": [
      "Use a truthiness check to detect pending edits",
      "Replace the local view with every server response even while edits remain pending"
    ]
  },
  "m13-v3-02": {
    "concept": "A queued edit carries the revision it was based on. The server can compare that base with its current revision before accepting it. Mismatches require a merge, retry after review or conflict UI.",
    "conceptAr": "يحمل التعديل المعلق الإصدار الذي بُني عليه. يقارن الخادم الأساس بإصداره الحالي، ويحتاج الاختلاف دمجًا أو مراجعة أو واجهة تعارض.",
    "exercise": "Edit on two devices from revision 4, send one first, and detect the stale second update before data is lost.",
    "exerciseAr": "عدّل على جهازين من الإصدار 4 وأرسل الأول ثم اكتشف قدم الثاني قبل فقد البيانات.",
    "challenge": [
      10,
      10
    ],
    "distractors": [
      "Use device timestamps alone to pick a winner",
      "Always overwrite newer server changes with the oldest queued edit"
    ]
  },
  "m09-l01": {
    "concept": "Request permissions in context when a feature needs them. Read current status and whether the OS permits another request. A denied state can offer an alternative or settings guidance.",
    "conceptAr": "اطلب الصلاحية في سياق الحاجة إليها واقرأ الحالة وإمكانية الطلب مرة أخرى. يمكن عرض بديل أو إرشاد للإعدادات عند الرفض.",
    "exercise": "Open scanner after granting, denying and permanently denying permission; verify prompts and fallback behavior.",
    "exerciseAr": "افتح الماسح بعد السماح والرفض والرفض الدائم وتحقق من الطلبات والبدائل.",
    "challenge": [
      false,
      true,
      false
    ],
    "distractors": [
      "Ask for every permission during startup",
      "Repeatedly prompt after the system says it cannot ask again"
    ]
  },
  "m09-l02": {
    "concept": "Image picking may return cancellation or an absent asset. Validate the result before replacing an existing avatar. Handle file permissions and dimensions separately.",
    "conceptAr": "قد يرجع اختيار الصورة بإلغاء أو أصل غائب. تحقق من النتيجة قبل استبدال الصورة الحالية وعالج صلاحية الملف وأبعاده بصورة مستقلة.",
    "exercise": "Open the picker, cancel, select a photo, then reproduce an empty result. Confirm the previous avatar remains when no valid asset arrives.",
    "exerciseAr": "افتح المنتقي وألغِ ثم اختر صورة وحاكِ نتيجة فارغة وتأكد من بقاء الصورة السابقة عند غياب أصل صالح.",
    "challenge": {
      "canceled": false,
      "assets": [
        {
          "uri": "photo-17"
        },
        {
          "uri": "photo-18"
        }
      ]
    },
    "distractors": [
      "Clear the current avatar as soon as the picker opens",
      "Assume the first asset always exists even on cancellation"
    ]
  },
  "m09-l03": {
    "concept": "Haptics reinforce a semantic event such as crossing a threshold. Triggering vibration on each continuous movement can be noisy and waste energy. Compare previous and new bucket values.",
    "conceptAr": "تعزز الاستجابة اللمسية حدثًا معنويًا مثل تجاوز حد. قد يسبب الاهتزاز في كل حركة ضوضاء واستهلاكًا. قارن المجموعتين القديمة والجديدة.",
    "exercise": "Move a slider slowly across one threshold and back. Count exactly one pulse per crossing, including reverse direction.",
    "exerciseAr": "حرّك المزلق ببطء عبر حد ثم عد واحسب نبضة واحدة لكل عبور في الاتجاهين.",
    "challenge": [
      29,
      31
    ],
    "distractors": [
      "Pulse on every drag update regardless of position",
      "Pulse only the first time the slider is mounted"
    ]
  },
  "m09-l04": {
    "concept": "A reminder edit changes a scheduled request. Keep the scheduled identifier, cancel the obsolete request and store the replacement so an old notification cannot fire alongside the new one.",
    "conceptAr": "يعدل تحرير التذكير طلبًا مجدولًا. احفظ معرّفه وألغِ القديم وخزّن البديل لمنع إشعار قديم مع الجديد.",
    "exercise": "Schedule one reminder, edit its time twice and inspect pending notifications. Only the newest should remain.",
    "exerciseAr": "جدول تذكيرًا وعدّل الوقت مرتين وافحص الإشعارات المعلقة وتأكد من بقاء الأحدث.",
    "challenge": [
      7,
      13,
      18,
      22
    ],
    "distractors": [
      "Schedule a new notification without canceling the prior one",
      "Store only the displayed time and lose the notification ID"
    ]
  },
  "m09-l05": {
    "concept": "App lifecycle transitions determine whether polling is useful. Starting on each active event without clearing or reusing a timer creates duplicates. Cleanup releases the interval on background and unmount.",
    "conceptAr": "تحدد انتقالات عمر التطبيق فائدة الاستعلام الدوري. ينشئ البدء مع كل حدث نشاط مؤقتات مكررة ما لم تُنظف. أزل المؤقت في الخلفية وعند إزالة الشاشة.",
    "exercise": "Send active twice, background, then active again. Count live timers after each event.",
    "exerciseAr": "أرسل نشاطًا مرتين ثم خلفية ثم نشاطًا وعد المؤقتات الحية بعد كل حدث.",
    "challenge": [
      "background",
      "active",
      "active"
    ],
    "distractors": [
      "Create a new timer on every active notification",
      "Keep polling forever while the app is in the background"
    ]
  },
  "m09-l06": {
    "concept": "Push tokens identify installations and can rotate. A session's server-side association must be updated on login, token change and logout so notifications reach intended installations only.",
    "conceptAr": "تعرّف رموز الدفع التثبيت وقد تتغير. يجب تحديث ربطها بالخادم عند الدخول والتغيير والخروج حتى تصل الإشعارات للوجهات المقصودة فقط.",
    "exercise": "Register installations A and B, log A out and send a test notification. B remains registered while A receives nothing private.",
    "exerciseAr": "سجّل تثبيتين وأخرج الأول ثم أرسل إشعار اختبار وتأكد من وصوله للثاني دون الأول.",
    "challenge": [
      "C",
      "A",
      "D",
      "A"
    ],
    "distractors": [
      "Keep installation A mapped to the account after sign-out",
      "Remove every user's installation when one device logs out"
    ]
  },
  "m09-l07": {
    "concept": "A city forecast often needs approximate location only. Request the minimum precision and offer manual entry when access is denied. Avoid retaining exact coordinates unnecessarily.",
    "conceptAr": "يحتاج طقس المدينة عادةً موقعًا تقريبيًا فقط. اطلب أقل دقة واعرض الإدخال اليدوي عند الرفض وتجنب حفظ الإحداثيات الدقيقة دون حاجة.",
    "exercise": "Test denied, approximate and precise permissions. Check that manual entry works and the app does not block on location.",
    "exerciseAr": "اختبر الرفض والدقة التقريبية والكاملة وتأكد من عمل الإدخال اليدوي دون توقف التطبيق.",
    "challenge": "denied",
    "distractors": [
      "Block the forecast unless precise permission is granted",
      "Save exact coordinates in every debug log"
    ]
  },
  "m09-l08": {
    "concept": "Cache files can be removed by the system and should be regenerable. Store user-created or irreplaceable documents in durable app-owned storage and provide appropriate export options.",
    "conceptAr": "قد يحذف النظام ملفات الذاكرة المؤقتة ويجب أن يمكن إعادة إنشائها. احفظ المستندات غير القابلة للتعويض في تخزين دائم مع خيار تصدير مناسب.",
    "exercise": "Clear the cache and relaunch. The thumbnail can rebuild but the invoice must remain accessible.",
    "exerciseAr": "امسح الذاكرة المؤقتة وأعد التشغيل. يجب إعادة إنشاء المصغرة وبقاء الفاتورة.",
    "challenge": "invoice",
    "distractors": [
      "Keep irreplaceable invoices in a cache directory",
      "Treat every temporary thumbnail as permanent user data"
    ]
  },
  "m09-v3-01": {
    "concept": "Mobile systems can defer background work. Store deadlines durably and reconcile overdue jobs on resume. Avoid promising an exact background timer when scheduling constraints apply.",
    "conceptAr": "قد تؤجل أنظمة الهاتف العمل في الخلفية. احفظ المواعيد ووفّق العمليات المتأخرة عند العودة، ولا تعد بمؤقت دقيق مع قيود الجدولة.",
    "exercise": "Suspend the app past multiple deadlines and resume at minute 30. Process only due jobs and mark completed work once.",
    "exerciseAr": "علّق التطبيق بعد عدة مواعيد وعد عند الدقيقة 30 وعالج المستحق فقط وسجّل إكماله مرة واحدة.",
    "challenge": [
      0,
      18,
      29,
      31,
      90
    ],
    "distractors": [
      "Assume every background callback runs exactly on schedule",
      "Discard all work whose deadline passed while suspended"
    ]
  },
  "m09-v3-02": {
    "concept": "Playback owns audio resources and may need release when the screen loses focus, depending on the intended media policy. Make pause and cleanup transitions explicit and idempotent.",
    "conceptAr": "يمتلك التشغيل موارد صوتية وقد يحتاج تحريرها عند فقدان التركيز وفق سياسة الوسائط. اجعل الإيقاف والتنظيف واضحين وقابلين للتكرار بأمان.",
    "exercise": "Play a clip, navigate away, return and ensure there is no duplicate playback or stale resource handle.",
    "exerciseAr": "شغّل مقطعًا وانتقل بعيدًا ثم عد وتأكد من عدم تكرار التشغيل أو بقاء معرّف مورد قديم.",
    "challenge": false,
    "distractors": [
      "Start another player every time the screen regains focus",
      "Leave a screen-owned player running even after discarding it"
    ]
  },
  "m09-v3-03": {
    "concept": "Sharing a file involves a recipient-readable representation and permission. On Android a content URI with a temporary read grant can avoid exposing a private filesystem path.",
    "conceptAr": "تتطلب مشاركة الملف تمثيلًا يقرأه المستلم وصلاحية. يتيح content URI مع إذن قراءة مؤقت تجنب كشف مسار خاص.",
    "exercise": "Share a generated document with a compatible receiver, revoke access after use and test a missing grant.",
    "exerciseAr": "شارك مستندًا مع مستلم متوافق وأزل الإذن بعد الاستخدام واختبر غيابه.",
    "challenge": [
      "content://lab/document/7",
      true
    ],
    "distractors": [
      "Send the private file path directly to another app",
      "Treat a valid URI as automatically readable by every recipient"
    ]
  },
  "m14-v3-01": {
    "concept": "An animation interpolates from start to end over a time interval. Clamp progress to zero through one so late frames settle at the target and early frames do not overshoot.",
    "conceptAr": "يستوفي التحريك بين البداية والنهاية ضمن فترة. قيد التقدم بين الصفر والواحد حتى تستقر الإطارات المتأخرة عند الهدف.",
    "exercise": "Scrub at 0, 75, 300 and 400 milliseconds. Compare positions and verify the end stops moving.",
    "exerciseAr": "حرّك المؤشر عند 0 و75 و300 و400 مللي ثانية وقارن المواقع وثبات النهاية.",
    "challenge": 75,
    "distractors": [
      "Multiply elapsed time without clamping the normalized progress",
      "Add the full distance on every animation frame"
    ]
  },
  "m14-l01": {
    "concept": "A shared value can drive an animated style without scheduling React state updates each frame. Derive opacity from its normalized range and reserve JS updates for semantic state changes.",
    "conceptAr": "تستطيع القيمة المشتركة قيادة نمط متحرك دون تحديث حالة React كل إطار. اشتق الشفافية من نطاقها واحتفظ بتحديثات JS للتغيرات المعنوية.",
    "exercise": "Drag progress from below zero to above 100 and verify opacity remains in its valid range.",
    "exerciseAr": "اسحب التقدم من أقل من صفر لأكثر من 100 وتأكد من بقاء الشفافية في نطاقها.",
    "challenge": 37,
    "distractors": [
      "Set React state for opacity on every frame",
      "Pass the raw percentage directly as opacity"
    ]
  },
  "m14-l02": {
    "concept": "Gesture translation measures displacement from gesture start. Add it to the captured starting position. Using the latest position as the base each frame accumulates movement incorrectly.",
    "conceptAr": "تقيس ترجمة الإيماءة الإزاحة من البداية. أضفها إلى الموضع المحفوظ عند البداية. استخدام آخر موضع كأساس كل إطار يراكم الحركة خطأً.",
    "exercise": "Drag from offset 40 to the right then left, release and start a new drag. Verify each drag begins from the committed position.",
    "exerciseAr": "اسحب من موضع 40 يمينًا ويسارًا ثم أفلت وابدأ سحبًا آخر وتأكد من البدء من الموضع المعتمد.",
    "challenge": [
      95,
      -45
    ],
    "distractors": [
      "Add cumulative translation to the last displayed position at each move",
      "Reset the object to zero at the start of every gesture"
    ]
  },
  "m14-v3-02": {
    "concept": "Per-frame shared-value work stays on the animation side. Crossing to JavaScript is useful for completed actions and other low-frequency semantic events, not every movement.",
    "conceptAr": "يبقى عمل القيمة المشتركة لكل إطار في جانب التحريك. يفيد العبور إلى JavaScript عند اكتمال الإجراء أو أحداث منخفضة التكرار، لا كل حركة.",
    "exercise": "Perform a long drag and then a short drag. Count JS calls and ensure there is one commit per successful completion.",
    "exerciseAr": "نفّذ سحبًا طويلًا ثم قصيرًا واحسب استدعاءات JS وتأكد من اعتماد واحد لكل اكتمال ناجح.",
    "challenge": [
      "move",
      "move",
      "end",
      "move",
      "end"
    ],
    "distractors": [
      "Send every shared value update to JavaScript to set React state",
      "Notify JS on gesture start and ignore completion"
    ]
  },
  "m14-v3-03": {
    "concept": "A gesture should offer an equivalent accessible action. Route swipes and buttons to one confirmation function, then apply the same validation and duplicate-action guard.",
    "conceptAr": "ينبغي توفير إجراء بديل متاح للإيماءة. وجّه السحب والزر لدالة تأكيد واحدة تطبق التحقق ومنع التكرار ذاتهما.",
    "exercise": "Complete an action using swipe, then using a screen-reader-accessible button. The same confirmation and result should appear.",
    "exerciseAr": "أكمل إجراء بالسحب ثم بزر متاح لقارئ الشاشة وتأكد من تطابق التأكيد والنتيجة.",
    "challenge": "button",
    "distractors": [
      "Place the key action exclusively behind a swipe gesture",
      "Give the accessibility button a different business operation"
    ]
  },
  "m15-l01": {
    "concept": "A feature boundary exposes a public entry point while keeping implementation paths private. Outside callers bind to the stable interface, so internal files can move without changing every import.",
    "conceptAr": "تكشف حدود الميزة مدخلًا عامًا وتخفي مسارات التنفيذ. يرتبط المستدعون بالواجهة الثابتة فتتحرك الملفات الداخلية دون تغيير الاستيرادات الخارجية.",
    "exercise": "Move the checkout calculation into another folder behind its public entry. Verify all external imports still compile.",
    "exerciseAr": "انقل حساب الدفع إلى مجلد آخر خلف المدخل العام وتأكد من بقاء استيرادات الخارج صحيحة.",
    "challenge": "features/orders/domain/order",
    "distractors": [
      "Import every feature's implementation files directly across the project",
      "Move unrelated code into one global utilities folder"
    ]
  },
  "m15-l02": {
    "concept": "A reusable presentation component receives data and callbacks through props. Feature-specific navigation, API calls and business policies stay with its parent or service so the component is reusable.",
    "conceptAr": "يستقبل مكوّن العرض القابل لإعادة الاستخدام البيانات والمعالجات عبر الخصائص. تبقى سياسات الميزة والتنقل والطلبات في الأب أو الخدمة.",
    "exercise": "Use the same primary button for save and pay flows. Swap callbacks while keeping the component unchanged.",
    "exerciseAr": "استخدم الزر الأساسي نفسه للحفظ والدفع وبدّل المعالجات دون تغيير المكوّن.",
    "challenge": "retry",
    "distractors": [
      "Hard-code the payment endpoint in a shared button",
      "Add a separate copied component for every identical button action"
    ]
  },
  "m15-l03": {
    "concept": "Read public configuration once at a controlled boundary and validate before starting network work. A blank endpoint is a configuration failure; parse the URL separately and expose a safe error message.",
    "conceptAr": "اقرأ التكوين العام عند حد مضبوط وتحقق منه قبل الشبكة. العنوان الفارغ خطأ تكوين، وحلل الرابط بصورة مستقلة واعرض رسالة آمنة.",
    "exercise": "Launch with missing, blank and valid test endpoints. Confirm invalid values show a useful error before any request.",
    "exerciseAr": "شغّل بعناوين غائبة وفارغة وصالحة للاختبار وتأكد من عرض خطأ مفيد قبل الطلب.",
    "challenge": "  https://example.invalid  ",
    "distractors": [
      "Attempt fetch before checking whether the endpoint exists",
      "Silence all configuration errors and use an arbitrary production fallback"
    ]
  },
  "m15-v3-01": {
    "concept": "Convert external DTOs to domain values at the data boundary. Screens use stable fields, while mapping code handles legacy API names and excludes unrelated transport details.",
    "conceptAr": "حوّل كائنات النقل الخارجية إلى قيم المجال عند الحد. تستخدم الشاشات حقولًا ثابتة ويتعامل التحويل مع أسماء الواجهة القديمة ويستبعد تفاصيل النقل.",
    "exercise": "Feed old and new profile responses into one adapter. Check that the screen receives the same shape with only name.",
    "exerciseAr": "مرّر استجابات الملف القديمة والجديدة لمحوّل واحد وتأكد من تلقي الشاشة الشكل نفسه بحقل الاسم فقط.",
    "challenge": {
      "display_name": "Nora",
      "photo": "ignored",
      "name": "Old"
    },
    "distractors": [
      "Teach every screen to parse both backend response versions separately",
      "Spread the entire raw DTO into the domain model"
    ]
  },
  "m15-v3-02": {
    "concept": "Log a small explicit allowlist of diagnostic fields. New API fields can contain private data, so excluding only currently known secrets is fragile. Keep retention and access controlled.",
    "conceptAr": "سجّل قائمة سماح صغيرة وصريحة للحقول التشخيصية. قد تحمل الحقول الجديدة بيانات شخصية ولذلك يكون حظر الأسرار المعروفة فقط هشًا، واضبط الاحتفاظ والوصول.",
    "exercise": "Add a fictional personal field to an error response and inspect the event sent to the diagnostic sink.",
    "exerciseAr": "أضف حقلًا شخصيًا وهميًا لاستجابة خطأ وافحص الحدث المرسل للتشخيص.",
    "challenge": {
      "status": 429,
      "duration": 15,
      "email": "fake@invalid",
      "token": "fake"
    },
    "distractors": [
      "Log the entire request and blacklist only the password field",
      "Serialize all response data to make debugging convenient"
    ]
  },
  "m15-v3-03": {
    "concept": "A regression test should fail against the known-broken behavior and pass after the fix. Review also checks readability, boundaries and potential side effects beyond the happy path.",
    "conceptAr": "ينبغي أن يفشل اختبار التراجع مع السلوك المكسور وينجح بعد الإصلاح. تشمل المراجعة القراءة والحدود والآثار الجانبية.",
    "exercise": "Run the same test on the parent commit and the proposed patch. Add the before/after evidence to the change review.",
    "exerciseAr": "نفّذ الاختبار نفسه على النسخة السابقة والتعديل المقترح وأرفق دليل قبل وبعد بالمراجعة.",
    "challenge": [
      true,
      false
    ],
    "distractors": [
      "Review only a green test on the new code without reproducing the bug",
      "Approve a patch when its changed lines compile"
    ]
  },
  "m15-v5-01": {
    "concept": "Characterization tests record existing observable behavior before refactoring. Identify domain rules such as one delivery fee for a nonempty cart, then preserve them unless requirements explicitly change.",
    "conceptAr": "تسجل اختبارات توصيف السلوك القائم قبل إعادة الهيكلة. حدد قواعد المجال مثل رسوم توصيل واحدة للسلة غير الفارغة وحافظ عليها ما لم تتغير المتطلبات.",
    "exercise": "Record empty, one-item and multi-item checkout totals, refactor the calculation and compare all results.",
    "exerciseAr": "سجّل إجماليات سلة فارغة وعنصر واحد وعدة عناصر ثم أعد الهيكلة وقارن النتائج.",
    "challenge": [
      2,
      9,
      4
    ],
    "distractors": [
      "Refactor first and decide the expected behavior afterward",
      "Add the delivery fee once per item"
    ]
  },
  "m10-l01": {
    "concept": "Inspect data flow from event input through state and props to output. The first divergence narrows the fault to a layer, avoiding speculative changes elsewhere.",
    "conceptAr": "افحص تدفق البيانات من الحدث للحالة والخصائص والناتج. يضيق أول اختلاف مكان الخلل دون تغييرات تخمينية في بقية الطبقات.",
    "exercise": "Trace the same value through request, store, component props and text. Inspect the first mismatching layer.",
    "exerciseAr": "تتبّع القيمة نفسها عبر الطلب والمخزن والخصائص والنص وافحص أول طبقة مختلفة.",
    "challenge": [
      "A",
      "A",
      "B",
      "C"
    ],
    "distractors": [
      "Change every component until the final label matches",
      "Inspect only the final text and assume the API is wrong"
    ]
  },
  "m10-l02": {
    "concept": "A stack trace lists calls leading to an error. Locate the first frame in your own code, inspect its inputs and use source maps for transformed builds.",
    "conceptAr": "يسرد تتبع المكدس الاستدعاءات المؤدية للخطأ. حدد أول إطار في شيفرتك وافحص مدخلاته واستخدم خرائط المصدر للبناء المحوّل.",
    "exercise": "Create a controlled render error, identify the first app frame and write down its reproduction inputs.",
    "exerciseAr": "افتعل خطأ رسم مضبوطًا وحدد أول إطار للتطبيق وسجّل مدخلات إعادة إنتاجه.",
    "challenge": [
      "runtime",
      "lib",
      "app:21",
      "app:3"
    ],
    "distractors": [
      "Start by editing the deepest framework implementation frame",
      "Ignore stack frames and restart the application repeatedly"
    ]
  },
  "m10-l03": {
    "concept": "HTTP status guides the first diagnostic step. A media-type error suggests headers/body encoding; an unauthorized response suggests credentials. Inspect the actual request and response before changing application state.",
    "conceptAr": "ترشد حالة HTTP أول خطوة تشخيص. يشير خطأ نوع الوسائط للرؤوس والترميز، والرفض للاعتماد. افحص الطلب والاستجابة قبل تعديل الحالة.",
    "exercise": "Mock a JSON request with wrong Content-Type and an expired token in distinct runs. Compare the network inspector evidence.",
    "exerciseAr": "حاكِ طلب JSON برأس خاطئ ورمز منتهي في تشغيلين منفصلين وقارن أدلة الشبكة.",
    "challenge": 403,
    "distractors": [
      "Change UI caching before looking at any HTTP headers",
      "Treat every failure as a server timeout"
    ]
  },
  "m10-l04": {
    "concept": "A useful unit test isolates one domain rule and covers the boundary that distinguishes it. Test values immediately below, at and above a threshold.",
    "conceptAr": "يعزل اختبار الوحدة قاعدة مجال ويغطي الحد الذي يميزها. اختبر القيم مباشرة أسفل الحد وعنده وفوقه.",
    "exercise": "Write tests at 99, 100 and 101. Change >= to > and confirm the equality test turns red.",
    "exerciseAr": "اكتب اختبارات 99 و100 و101 ثم غيّر المقارنة الشاملة وأكد فشل اختبار المساواة.",
    "challenge": 124,
    "distractors": [
      "Test only a price far above the threshold",
      "Assert that the returned value exists without checking its amount"
    ]
  },
  "m10-l05": {
    "concept": "UI tests should observe behavior through accessible user interactions. Pressing Save and awaiting the changed label verifies a transition, while asserting initial existence alone cannot detect a broken handler.",
    "conceptAr": "تراقب اختبارات الواجهة السلوك بتفاعلات المستخدم المتاحة. الضغط على الحفظ وانتظار التسمية الجديدة يثبت الانتقال، أما وجود الزر فقط فلا يكشف معالجًا مكسورًا.",
    "exercise": "Render a save flow, press the accessible button, await Saved and also test a failing request that keeps the form.",
    "exerciseAr": "اعرض تدفق الحفظ واضغط الزر المتاح وانتظر التسمية ثم اختبر طلبًا فاشلًا يبقي النموذج.",
    "challenge": [
      "Save",
      "Error"
    ],
    "distractors": [
      "Check that the Save button exists without pressing it",
      "Assert the component's private state instead of the visible result"
    ]
  },
  "m10-l06": {
    "concept": "A commit counter helps distinguish necessary re-renders from work driven by unchanged props. Stable identity and memoization can reduce child commits, but use profiling to check the overall cost.",
    "conceptAr": "يميز عداد الرسم العمليات الضرورية عن العمل المدفوع بخصائص ثابتة. قد يقلل الثبات والحفظ رسم الأبناء، لكن قِس التكلفة الإجمالية.",
    "exercise": "Profile a list during one row update and a parent-only update. Compare commit counts and duration.",
    "exerciseAr": "قِس قائمة عند تحديث صف واحد وتحديث الأب فقط وقارن عدد عمليات الرسم ومدتها.",
    "challenge": [
      true,
      false,
      true,
      false,
      false
    ],
    "distractors": [
      "Force every row to re-render to keep values synchronized",
      "Memoize every component without measuring changed props"
    ]
  },
  "m10-l07": {
    "concept": "A successful login should transition to the authenticated navigation state and remove stale login history where the product requires it. Verify the full user flow, including hardware Back.",
    "conceptAr": "ينبغي أن ينقل الدخول الناجح لحالة التنقل الموثقة ويزيل سجل الدخول القديم عند اشتراط المنتج ذلك. تحقق من التدفق كاملًا بما فيه زر الرجوع.",
    "exercise": "Sign in, confirm home, press Back and check login cannot reappear from history. Repeat after sign-out.",
    "exerciseAr": "سجّل الدخول وتحقق من الرئيسية واضغط رجوعًا وتأكد من عدم ظهور الدخول من التاريخ وكرر بعد الخروج.",
    "challenge": [
      "welcome",
      "home"
    ],
    "distractors": [
      "Push home on top of the existing login screen",
      "Check only the immediate successful response without exercising Back"
    ]
  },
  "m10-l08": {
    "concept": "A memory or listener leak is best measured across repeated mount/unmount cycles. Compare final resource counts to the baseline instead of interpreting a temporary peak as a leak.",
    "conceptAr": "يُقاس تسرب الذاكرة أو الاشتراكات عبر دورات الإنشاء والإزالة المتكررة. قارن الموارد النهائية بالأساس بدل اعتبار القمة المؤقتة تسربًا.",
    "exercise": "Open and close a subscription screen five times. Record baseline, peak and final listener counts after cleanup.",
    "exerciseAr": "افتح وأغلق شاشة اشتراك خمس مرات وسجّل الأساس والقمة والعدد النهائي بعد التنظيف.",
    "challenge": [
      3,
      14,
      5
    ],
    "distractors": [
      "Compare only the highest resource count during normal use",
      "Add a new global listener to detect when old listeners leak"
    ]
  },
  "m10-l09": {
    "concept": "Lint checks rules and potential code issues; TypeScript checks the typed program. They catch overlapping but different classes of defects, so a quality gate should consider both plus runtime tests.",
    "conceptAr": "يفحص lint القواعد ومشكلات الشيفرة المحتملة بينما يفحص TypeScript البرنامج المكتوب بأنواع. يكشفان فئات مختلفة جزئيًا ولذلك يشملهما شرط الجودة مع الاختبارات.",
    "exercise": "Introduce a lint failure and separately a type mismatch. Confirm each fails its own check and prevents release.",
    "exerciseAr": "أدخل خطأ lint ثم عدم تطابق نوع بصورة مستقلة وتأكد من فشل كل فحص ومنع الإصدار.",
    "challenge": [
      1,
      2
    ],
    "distractors": [
      "Run only the type checker when lint passes",
      "Allow promotion if the combined number of errors is below a threshold"
    ]
  },
  "m10-v3-01": {
    "concept": "Asynchronous UI readiness should be awaited through an observable condition. Fixed sleeps are sensitive to hardware and network timing. A timeout bounds an actually missing transition.",
    "conceptAr": "يجب انتظار استعداد الواجهة غير المتزامن عبر شرط ملحوظ. تتأثر فترات النوم الثابتة بالجهاز والشبكة ويضع الحد الزمني نهاية لانتقال مفقود.",
    "exercise": "Mock fast and slow data responses. Wait for the ready label rather than using an arbitrary fixed pause.",
    "exerciseAr": "حاكِ استجابات سريعة وبطيئة وانتظر تسمية الاستعداد بدل توقف ثابت عشوائي.",
    "challenge": [
      "wait",
      "error",
      "wait",
      "ready"
    ],
    "distractors": [
      "Sleep for a fixed second and assume the UI is ready",
      "Assert the ready screen immediately after starting the request"
    ]
  },
  "m10-v3-02": {
    "concept": "Native automation must interact with a visible, enabled, reachable element. An overlay or keyboard may cover a target despite its presence in the view hierarchy.",
    "conceptAr": "يجب أن تتفاعل الأتمتة الأصلية مع عنصر ظاهر وممكّن وقابل للوصول. قد يغطيه غلاف أو لوحة مفاتيح رغم وجوده في الشجرة.",
    "exercise": "Open a modal over a form button, then dismiss it. Verify automation refuses the covered target and can press it afterward.",
    "exerciseAr": "افتح نافذة فوق زر نموذج ثم أغلقها وتأكد من رفض الأتمتة للهدف المغطى وإمكانية الضغط بعد الإغلاق.",
    "challenge": [
      false,
      true,
      false
    ],
    "distractors": [
      "Tap screen coordinates whenever the element exists in the hierarchy",
      "Ignore overlays because the target has an accessibility label"
    ]
  },
  "m10-v3-03": {
    "concept": "Individual timings vary. The median is the middle ordered sample and resists isolated high values better than the mean. Collect repeatable measurements under fixed device and build conditions.",
    "conceptAr": "تتغير الأزمنة الفردية. الوسيط هو العينة الوسطى بعد الترتيب وأقل تأثرًا بالقيم العالية المنفردة من المتوسط. اجمع قياسات قابلة للتكرار بشروط ثابتة.",
    "exercise": "Measure five startup runs on the same build and device, sort a copy and report median along with slow runs.",
    "exerciseAr": "قِس خمس عمليات تشغيل على النسخة والجهاز نفسيهما ورتّب نسخة واعرض الوسيط مع الحالات البطيئة.",
    "challenge": [
      300,
      17,
      19,
      21,
      23,
      18,
      20
    ],
    "distractors": [
      "Compare only the single fastest run",
      "Sort duration strings lexicographically and take the first"
    ]
  },
  "m10-v4-01": {
    "concept": "Release regressions can affect persisted state across upgrades even when clean installs succeed. Test the old version's saved values against the new build and distinguish false from missing.",
    "conceptAr": "قد تؤثر تراجعات الإصدار في الحالة المحفوظة عبر التحديث رغم نجاح التثبيت النظيف. اختبر قيم الإصدار القديم مع الجديد وميّز false عن الغياب.",
    "exercise": "Install the previous build, save a nondefault theme, upgrade without clearing storage, and compare the value before and after.",
    "exerciseAr": "ثبّت النسخة السابقة واحفظ سمة غير افتراضية وحدّث دون مسح التخزين وقارن القيمة قبل وبعد.",
    "challenge": [
      true,
      true
    ],
    "distractors": [
      "Always clear application storage before testing an upgrade",
      "Test only clean-install defaults"
    ]
  },
  "m11-l01": {
    "concept": "Build profiles can inject different public app configuration so testers distinguish previews from production. Inspect the resolved launcher name and application ID for each artifact.",
    "conceptAr": "يمكن لملفات البناء إدخال تكوينات عامة مختلفة لتمييز المعاينة عن الإنتاج. افحص اسم المشغل ومعرّف التطبيق لكل ملف بناء.",
    "exercise": "Generate resolved configuration for preview and production and compare names before building either.",
    "exerciseAr": "ولّد التكوين المحسوم للمعاينة والإنتاج وقارن الأسماء قبل بناء أي منهما.",
    "challenge": "production",
    "distractors": [
      "Manually rename the installed launcher after every build",
      "Reuse one profile and change labels at runtime only"
    ]
  },
  "m11-l03": {
    "concept": "Android identifies an application by its package ID. Different IDs allow side-by-side test and production installs, while updates target the matching installed ID and signing identity.",
    "conceptAr": "يعرّف Android التطبيق بمعرّف الحزمة. تسمح المعرفات المختلفة بتثبيت الاختبار والإنتاج معًا ويستهدف التحديث المعرّف وهوية التوقيع المطابقين.",
    "exercise": "Install development and production builds with distinct identifiers, then verify their icons and private storage do not collide.",
    "exerciseAr": "ثبّت نسختي التطوير والإنتاج بمعرفين مختلفين وتأكد من عدم تعارض الأيقونات والتخزين الخاص.",
    "challenge": "prod",
    "distractors": [
      "Use the production package ID for all side-by-side variants",
      "Change only the display name and assume it changes install identity"
    ]
  },
  "m11-l02": {
    "concept": "Adaptive icon masks can crop edges differently. A centered logo inside a safe region is easier to keep recognizable across launchers. Inspect actual masks and splash layout independently.",
    "conceptAr": "قد تقص أقنعة الأيقونات التكيفية الأطراف بشكل مختلف. يحافظ شعار مركزي في منطقة آمنة على التعرف عليه عبر المشغلات. افحص الأقنعة وشاشة البداية مستقلًا.",
    "exercise": "Preview the same logo in circular and rounded-square masks and verify its splash version on narrow and wide screens.",
    "exerciseAr": "عاين الشعار بقناع دائري ومربع مستدير وتحقق من شاشة البداية على عرضين.",
    "challenge": 36,
    "distractors": [
      "Fill the entire icon canvas with important artwork at its edges",
      "Use the launcher icon dimensions as the only splash layout test"
    ]
  },
  "m11-l06": {
    "concept": "An Android update requires compatible signing identity along with the matching package and version conditions. A release workflow should protect signing credentials and keep recovery documentation.",
    "conceptAr": "يتطلب تحديث Android هوية توقيع متوافقة إضافة لمعرف الحزمة وشروط الإصدار. يجب حماية بيانات التوقيع وتوثيق التعافي.",
    "exercise": "Build two fictional test artifacts with recorded signing labels and compare update eligibility without exposing key material.",
    "exerciseAr": "أنشئ ملفي اختبار بمعرفي توقيع مسجلين وقارن أهلية التحديث دون كشف المفاتيح.",
    "challenge": [
      "release",
      "debug"
    ],
    "distractors": [
      "Create a new unrelated signing key for each release",
      "Check only the file name when deciding update compatibility"
    ]
  },
  "m11-l04": {
    "concept": "A build profile selects settings and environment for a reproducible artifact. Resolve and inspect the profile before running the build so preview endpoints do not leak into production.",
    "conceptAr": "يختار ملف البناء الإعدادات والبيئة لإنشاء ملف قابل للتكرار. افحص الملف المحسوم قبل البناء لمنع تسرب عناوين المعاينة للإنتاج.",
    "exercise": "Resolve staging and production profiles, verify endpoint and identifier, and reject a misspelled profile before build.",
    "exerciseAr": "احسم ملفي الاختبار والإنتاج وتحقق من العنوان والمعرف وارفض الملف المكتوب خطأ قبل البناء.",
    "challenge": "development",
    "distractors": [
      "Use the same environment variable values for every profile",
      "Silently fall back to the live endpoint for unknown profiles"
    ]
  },
  "m11-l05": {
    "concept": "An APK is directly installable on compatible Android devices. An app bundle is an upload format from which the distribution service generates device-specific APKs. Choose an artifact for the delivery workflow.",
    "conceptAr": "يمكن تثبيت APK مباشرة على أجهزة Android المتوافقة. حزمة التطبيق صيغة رفع تولد منها خدمة التوزيع ملفات APK مناسبة للأجهزة. اختر الملف حسب طريقة التسليم.",
    "exercise": "Prepare a direct tester artifact and a store-upload artifact. Record how each will be installed or distributed.",
    "exerciseAr": "حضّر ملفًا لمختبر مباشر وآخر للرفع للمتجر وسجّل طريقة تثبيت أو توزيع كل منهما.",
    "challenge": "store",
    "distractors": [
      "Rename an AAB to APK for direct installation",
      "Choose artifact solely by compressed file size"
    ]
  },
  "m11-v3-02": {
    "concept": "A JavaScript update must be compatible with the installed native runtime. A required native capability absent from that runtime cannot be added by a JavaScript bundle alone.",
    "conceptAr": "يجب أن يتوافق تحديث JavaScript مع التشغيل الأصلي المثبّت. لا يمكن لحزمة JavaScript وحدها إضافة قدرة أصلية غائبة.",
    "exercise": "Compare an update that needs camera and location with a client containing only camera. Block delivery until a compatible build exists.",
    "exerciseAr": "قارن تحديثًا يحتاج الكاميرا والموقع مع عميل يحوي الكاميرا فقط وامنع التسليم حتى وجود بناء متوافق.",
    "challenge": [
      [
        "camera",
        "audio"
      ],
      [
        "audio",
        "camera",
        "gps"
      ]
    ],
    "distractors": [
      "Publish updates to every native runtime with the same app name",
      "Enable missing native modules by changing only a JS feature flag"
    ]
  },
  "m11-l07": {
    "concept": "A staged rollout limits exposure so monitored failures can pause further expansion. The sample count uses whole eligible installations and illustrates rollout proportions, not an exact store delivery promise.",
    "conceptAr": "يحد الطرح المرحلي من التعرض حتى يمكن إيقاف التوسع عند الأعطال. يستخدم النموذج عدد تثبيتات صحيحة لشرح النسبة، ولا يعد بتسليم دقيق من المتجر.",
    "exercise": "Compare expected sample sizes for 35 and 900 eligible installs, and define a monitoring checkpoint before expansion.",
    "exerciseAr": "قارن أحجام العينة لـ35 و900 تثبيت مؤهل وحدد نقطة مراقبة قبل التوسع.",
    "challenge": 275,
    "distractors": [
      "Roll out to everyone immediately and rely only on later reviews",
      "Expand rollout even when the monitored crash threshold is exceeded"
    ]
  },
  "m11-l08": {
    "concept": "A release gate needs an explicit list of required checks and successful results tied to the same artifact. An empty check list is missing evidence, not a successful release.",
    "conceptAr": "تحتاج بوابة الإصدار قائمة صريحة بالفحوص ونتائج نجاح مرتبطة بالملف نفسه. القائمة الفارغة دليل غائب وليست نجاحًا.",
    "exercise": "Simulate failed lint, passing tests and no results. Promote only when every required check ran successfully.",
    "exerciseAr": "حاكِ فشل lint ونجاح الاختبارات وغياب النتائج ولا ترقِّ إلا بعد نجاح كل فحص مطلوب.",
    "challenge": [
      true,
      true,
      true,
      false
    ],
    "distractors": [
      "Promote if at least one check passed",
      "Treat an empty check list as a green pipeline"
    ]
  },
  "m11-l09": {
    "concept": "Transformed code line numbers need the matching source map from the exact release and build. Symbolication with the wrong map can point to unrelated source lines.",
    "conceptAr": "تحتاج أرقام أسطر الشيفرة المحولة لخريطة المصدر من الإصدار والبناء المطابقين. قد تشير الخريطة الخاطئة لأسطر غير مرتبطة.",
    "exercise": "Record two builds with different maps, trigger a controlled crash in one and verify that only its matching map resolves the stack.",
    "exerciseAr": "سجّل بناءين بخريطتين مختلفتين وافتعل عطلًا في أحدهما وتحقق من أن خريطته وحدها تفسر المكدس.",
    "challenge": [
      {
        "version": "3",
        "build": 2
      },
      [
        {
          "version": "3",
          "build": 1,
          "file": "a.map"
        },
        {
          "version": "3",
          "build": 2,
          "file": "b.map"
        }
      ]
    ],
    "distractors": [
      "Always upload and use only the most recent source map",
      "Match maps on version name while ignoring the build number"
    ]
  },
  "m11-l10": {
    "concept": "Privacy declarations should describe observed data collection and SDK behavior. Compare actual data categories with the declared set and investigate omissions before submitting.",
    "conceptAr": "ينبغي أن تصف إعلانات الخصوصية جمع البيانات المرصود وسلوك المكتبات. قارن الفئات المرصودة بالمعلنة وحقق في الغائب قبل الإرسال.",
    "exercise": "Inventory fictional analytics and location events for a test build and compare the list with its example declaration.",
    "exerciseAr": "اجرد أحداث التحليلات والموقع الوهمية لبناء اختباري وقارنها بإعلانه التجريبي.",
    "challenge": [
      [
        "events",
        "diagnostics",
        "contacts"
      ],
      [
        "diagnostics"
      ]
    ],
    "distractors": [
      "Copy the declaration from a different app without reviewing SDKs",
      "Declare a category only when the developer sees a corresponding UI control"
    ]
  },
  "m11-l11": {
    "concept": "A rollback must match the data it reads as well as the runtime. An older app may fail with a newer schema. Plan forward-compatible changes or a validated recovery before rolling back.",
    "conceptAr": "يجب أن يتوافق التراجع مع البيانات التي يقرأها ومع التشغيل. قد يفشل إصدار قديم مع مخطط أحدث. خطط لتغييرات متوافقة أو تعافٍ متحقق منه قبل التراجع.",
    "exercise": "Create data with schema 3 and try reading it using a reader supporting only schema 2 in a test environment.",
    "exerciseAr": "أنشئ بيانات بالمخطط 3 وجرب قارئًا يدعم 2 فقط في بيئة اختبار.",
    "challenge": [
      5,
      4
    ],
    "distractors": [
      "Rollback application code without checking persisted schema",
      "Delete all user data automatically whenever a downgrade occurs"
    ]
  },
  "m11-v3-01": {
    "concept": "A config plugin transforms native configuration during prebuild. Repeated application should be idempotent so generated entries do not multiply. Inspect the generated output and rebuild after native changes.",
    "conceptAr": "يحوّل ملحق التكوين إعدادات المنصة أثناء prebuild. يجب أن يكون تطبيقه المتكرر ثابت النتيجة دون مضاعفة المدخلات. افحص الناتج وأعد البناء بعد التغييرات الأصلية.",
    "exercise": "Apply the same fictional camera configuration twice and compare the generated entries; existing location entries should remain.",
    "exerciseAr": "طبّق تكوين كاميرا وهميًا مرتين وقارن المدخلات الناتجة وتأكد من بقاء الموقع الموجود.",
    "challenge": [
      "gps",
      "camera",
      "gps",
      "audio"
    ],
    "distractors": [
      "Append the camera entry without checking for an existing one",
      "Reset the whole permission list to camera during every prebuild"
    ]
  },
  "m11-v3-03": {
    "concept": "Release QA should inspect the packaged manifest and the feature permission rationale. Compare packaged permissions to an approved list and review transitive library additions.",
    "conceptAr": "يفحص اختبار الإصدار البيان المعبأ ومبرر الصلاحيات. قارن الصلاحيات الفعلية بالقائمة المعتمدة وراجع ما تضيفه المكتبات العابرة.",
    "exercise": "Inspect a fictional manifest containing camera and microphone. Flag the microphone until its use is reviewed and approved.",
    "exerciseAr": "افحص بيانًا افتراضيًا يحوي الكاميرا والميكروفون وحدد الميكروفون للمراجعة حتى اعتماد استخدامه.",
    "challenge": [
      "camera",
      "location",
      "audio"
    ],
    "distractors": [
      "Check only permissions explicitly declared in the JavaScript source",
      "Approve every permission included by a dependency automatically"
    ]
  },
  "m11-v4-01": {
    "concept": "Native compatibility depends on the installed runtime, build settings and library support. Compare the intended architecture with the module's documented support and exercise a real build.",
    "conceptAr": "يعتمد التوافق الأصلي على التشغيل المثبت وإعدادات البناء ودعم المكتبة. قارن المعمارية المطلوبة بالدعم الموثق واختبر بناء حقيقيًا.",
    "exercise": "Test a module's declared supported architectures, then record compilation and runtime checks for the intended configuration.",
    "exerciseAr": "اختبر المعماريات المعلنة للوحدة ثم سجّل فحوص التجميع والتشغيل للتكوين المقصود.",
    "challenge": [
      "old",
      [
        "new",
        "old"
      ]
    ],
    "distractors": [
      "Assume a JavaScript import proves native compatibility",
      "Switch architecture flags without rebuilding the native client"
    ]
  },
  "m11-v5-01": {
    "concept": "Gradle failure logs often end with a summary that hides the underlying cause. Locate the specific failing task and its causal messages, then inspect the relevant build configuration.",
    "conceptAr": "تنتهي سجلات فشل Gradle غالبًا بملخص يخفي السبب. حدد المهمة الفاشلة والرسائل المسببة ثم افحص تكوين البناء ذي الصلة.",
    "exercise": "Use a saved fictional Gradle log, locate the first cause, and trace it to the failing task before editing configuration.",
    "exerciseAr": "استخدم سجل Gradle افتراضيًا محفوظًا وحدد السبب الأول واربطه بالمهمة الفاشلة قبل تعديل التكوين.",
    "challenge": [
      "compile",
      "Caused by: dependency",
      "Caused by: secondary"
    ],
    "distractors": [
      "Change all Gradle versions after reading only BUILD FAILED",
      "Delete caches repeatedly without inspecting the failing task"
    ]
  },
  "m11-v5-02": {
    "concept": "A native module needs both registration in the runtime and inclusion in the installed compiled app. Updating JavaScript alone does not insert a new Kotlin method into an existing binary.",
    "conceptAr": "تحتاج الوحدة الأصلية تسجيلًا في التشغيل وإدراجًا في التطبيق المثبت المجمّع. لا يضيف تحديث JavaScript وحده طريقة Kotlin جديدة إلى الملف الموجود.",
    "exercise": "Register a fictional native method, rebuild a development client, and test success as well as a client without the method.",
    "exerciseAr": "سجّل طريقة أصلية افتراضية وأعد بناء عميل التطوير واختبر النجاح وعميلًا لا يملك الطريقة.",
    "challenge": [
      false,
      false
    ],
    "distractors": [
      "Install a JS file and assume the native method is now present",
      "Call a registered module in an older binary that does not include it"
    ]
  },
  "m11-v5-03": {
    "concept": "Portfolio metrics need a stated baseline, conditions and reproducible evidence. Percentage saving compares the difference with the original value; a zero baseline is undefined and a slower result can be negative.",
    "conceptAr": "تحتاج مقاييس الملف المهني أساسًا وشروطًا ودليلًا قابلًا للتكرار. تقارن نسبة التوفير الفرق بالقيمة الأصلية وقد تكون سالبة عند البطء، ولا تُعرّف عند أساس صفر.",
    "exercise": "Document before and after timings with device and build, calculate the percentage and explain what changed in the code.",
    "exerciseAr": "وثّق أزمنة قبل وبعد مع الجهاز والبناء واحسب النسبة واشرح تغير الشيفرة.",
    "challenge": [
      160,
      100
    ],
    "distractors": [
      "Report only the fastest after measurement without a baseline",
      "Divide the reduction by the after value and label it baseline saving"
    ]
  }
};
