import { bi, type AuthoredLesson } from "../types";

export const datesIntl: AuthoredLesson = {
  id: "m02-v3-05",
  moduleId: "m02",
  demo: "jsDates",
  cover: "jsDates",
  qualityVerified: true,
  overview: {
    hook: bi(
      `A timestamp is one moment in time, but how it is written depends on language and time zone. Date stores an instant as milliseconds since 1 January 1970 UTC; ISO strings carry that instant between systems; Intl.DateTimeFormat turns it into text that matches a locale and a time zone.`,
      `الطابع الزمني لحظة واحدة في الزمن، لكن طريقة كتابته تعتمد على اللغة والمنطقة الزمنية. يخزّن Date اللحظة كعدد ملي ثوانٍ منذ 1 يناير 1970 بتوقيت UTC؛ وتنقل نصوص ISO تلك اللحظة بين الأنظمة؛ ويحوّلها Intl.DateTimeFormat إلى نص يطابق اللغة والمنطقة الزمنية.`,
    ),
    why: bi(
      `APIs return dates as ISO strings and JSON has no date type. Storing formatted local strings like 15/01/2026 creates ambiguity between day-first and month-first regions, and reading local date fields from a UTC midnight value can shift a birthday or reminder to the previous day. Time-zone and daylight-saving mistakes break streaks, schedules and booking screens, so storing UTC and formatting explicitly with Intl is a core skill.`,
      `تعيد واجهات API التواريخ كنصوص ISO ولا يملك JSON نوع تاريخ. ويخلق تخزين نصوص محلية منسقة مثل 15/01/2026 غموضاً بين المناطق التي تبدأ باليوم وأخرى التي تبدأ بالشهر، وقراءة الحقول المحلية من قيمة منتصف ليل UTC قد تنقل عيد ميلاد أو تذكيراً إلى اليوم السابق. وتكسر أخطاء المناطق الزمنية والتوقيت الصيفي السلاسل والجداول وشاشات الحجز لذا يعد تخزين UTC والتنسيق الصريح بـ Intl مهارة أساسية.`,
    ),
    useCases: [
      {
        title: bi("Localized timestamps", "طوابع زمنية محلية"),
        detail: bi(
          "Format an order or message timestamp from a UTC API value into the user's locale and time zone with Intl.DateTimeFormat.",
          "نسّق طابعاً زمنياً لطلب أو رسالة من قيمة API بتوقيت UTC إلى لغة المستخدم ومنطقته الزمنية عبر Intl.DateTimeFormat.",
        ),
      },
      {
        title: bi("Date-only values", "قيم التاريخ فقط"),
        detail: bi(
          "Birthdays and holidays are calendar dates without a time; store them as YYYY-MM-DD and format them in UTC so they never shift a day.",
          "أعياد الميلاد والعطلات تواريخ تقويمية بلا وقت؛ خزّنها بصيغة YYYY-MM-DD ونسّقها بتوقيت UTC كي لا تنزاح يوماً أبداً.",
        ),
      },
      {
        title: bi("Reminders and calendar math", "التذكيرات وحسابات التقويم"),
        detail: bi(
          "Add days to a date with calendar methods such as setDate or setUTCDate so daylight-saving changes do not move the local hour.",
          "أضف أياماً إلى التاريخ بدوال التقويم مثل setDate أو setUTCDate كي لا تغيّر تغييرات التوقيت الصيفي الساعة المحلية.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can work with strings, numbers and functions and format values with template literals or concatenation.",
        "تستطيع التعامل مع النصوص والأعداد والدوال وتنسيق القيم بقوالب النصوص أو الدمج.",
      ),
      bi(
        "You know that JSON stores dates as text and that APIs usually send ISO timestamps.",
        "تعرف أن JSON يخزّن التواريخ كنص وأن واجهات API ترسل عادةً طوابع زمنية بصيغة ISO.",
      ),
    ],
    objectives: [
      bi(
        "Create Dates from ISO strings, timestamps and components, and distinguish UTC getters from local getters.",
        "أنشئ كائنات Date من نصوص ISO وطوابع زمنية ومكوّنات وميّز دوال UTC عن الدوال المحلية.",
      ),
      bi(
        "Format one instant for different locales and time zones using Intl.DateTimeFormat with explicit options.",
        "نسّق لحظة واحدة للغات ومناطق زمنية مختلفة باستخدام Intl.DateTimeFormat بخيارات صريحة.",
      ),
      bi(
        "Handle date-only values, invalid dates and calendar-day arithmetic without time-zone or DST off-by-one bugs.",
        "عالج قيم التاريخ فقط والتواريخ غير الصالحة وحسابات أيام التقويم دون أخطاء انزياح يوم أو التوقيت الصيفي.",
      ),
    ],
    outcomes: [
      bi(
        "You can format 2026-01-15T22:30:00.000Z for en-US in UTC and Africa/Cairo and explain why the day differs.",
        "تستطيع تنسيق 2026-01-15T22:30:00.000Z لـ en-US في UTC وAfrica/Cairo وشرح سبب اختلاف اليوم.",
      ),
      bi(
        "You can keep a date-only birthday on January 15 for every user by formatting it in UTC.",
        "تستطيع إبقاء تاريخ ميلاد مخزّن بصيغة التاريخ فقط في 15 يناير لكل المستخدمين بتنسيقه بتوقيت UTC.",
      ),
      bi(
        "You can reject invalid dates safely and add calendar days without mutating the original Date.",
        "تستطيع رفض التواريخ غير الصالحة بأمان وإضافة أيام تقويمية دون تعديل كائن Date الأصلي.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `Date and Intl split one job into two clear halves: Date represents an absolute point in time, and Intl.DateTimeFormat decides how to express that point for a particular language, region and time zone.`,
      `تقسم Date وIntl مهمة واحدة إلى نصفين واضحين: يمثل Date نقطة مطلقة في الزمن ويقرر Intl.DateTimeFormat كيفية التعبير عن تلك النقطة للغة ومنطقة زمنية معينة.`,
    ),
    sections: [
      {
        id: "date-instant",
        heading: bi("Date is a timestamp, not a calendar string", "Date طابع زمني لا نص تقويمي"),
        body: [
          bi(
            `A Date object wraps a single number: milliseconds since 1 January 1970 at 00:00:00 UTC. new Date() uses the current time, Date.now() returns that number directly, and new Date("2026-01-15T22:30:00.000Z") parses an ISO timestamp. Getters ending in UTC read fields in UTC; getters without UTC read the device's local time zone, so the same instant shows different calendar days in different places.`,
            `يلف كائن Date رقماً واحداً: عدد الملي ثوانٍ منذ 1 يناير 1970 الساعة 00:00:00 بتوقيت UTC. ويستخدم new Date() الوقت الحالي وتعيد Date.now() ذلك الرقم مباشرة ويحلل new Date("2026-01-15T22:30:00.000Z") طابعاً زمنياً بصيغة ISO. وتقرأ الدوال المنتهية بـ UTC الحقول بتوقيت UTC بينما تقرأ الدوال بلا UTC المنطقة الزمنية المحلية للجهاز لذا تُظهر اللحظة نفسها أياماً تقويمية مختلفة في أماكن مختلفة.`,
          ),
          bi(
            `Date objects are mutable: methods such as setDate, setHours and setTime modify the instance in place. Copy with new Date(date.getTime()) before doing calendar math in a pure function. An invalid Date produces NaN from getTime(), formats as Invalid Date and makes toISOString throw RangeError, so validate input with Number.isNaN(date.getTime()) before trusting it.`,
            `كائنات Date قابلة للتعديل: فدوال مثل setDate وsetHours وsetTime تغيّر المثيل مباشرة. وانسخ عبر new Date(date.getTime()) قبل إجراء حسابات تقويمية في دالة نقية. وينتج Date غير الصالح القيمة NaN من getTime() ويُنسّق كـ Invalid Date ويجعل toISOString يرمي RangeError لذا تحقق من المدخل عبر Number.isNaN(date.getTime()) قبل الثقة به.`,
          ),
        ],
        code: [
          {
            label: "UTC versus local fields",
            language: "ts",
            code: `const instant = new Date("2026-01-15T22:30:00.000Z");
console.log(instant.getTime());          // 1768516200000
console.log(instant.toISOString());      // "2026-01-15T22:30:00.000Z"
console.log(instant.getUTCDate(), instant.getUTCHours()); // 15 22

// Local getters depend on the device time zone:
// In Africa/Cairo (UTC+2 in January): getDate() is 16, getHours() is 0
// In America/New_York (UTC-5 in January): getDate() is 15, getHours() is 17

const invalid = new Date("not-a-date");
console.log(Number.isNaN(invalid.getTime())); // true
// invalid.toISOString(); // RangeError: Invalid time value`,
          },
        ],
        terms: [
          {
            term: "Epoch",
            definition: bi(
              "The reference point for timestamps: 1 January 1970 at 00:00:00 UTC; Date values count milliseconds from it.",
              "النقطة المرجعية للطوابع الزمنية: 1 يناير 1970 الساعة 00:00:00 بتوقيت UTC؛ وتعد قيم Date الملي ثواني منها.",
            ),
          },
          {
            term: "ISO 8601",
            definition: bi(
              "The international date and time text standard; JavaScript toISOString outputs YYYY-MM-DDTHH:mm:ss.sssZ in UTC.",
              "المعيار الدولي النصي للتاريخ والوقت؛ وتُخرج toISOString في JavaScript الصيغة YYYY-MM-DDTHH:mm:ss.sssZ بتوقيت UTC.",
            ),
          },
          {
            term: "UTC",
            definition: bi(
              "Coordinated Universal Time, the time standard with no daylight saving; trailing Z in an ISO string means UTC.",
              "التوقيت العالمي المنسق وهو معيار زمني بلا توقيت صيفي؛ والحرف Z في نهاية نص ISO يعني UTC.",
            ),
          },
          {
            term: "IANA time zone",
            definition: bi(
              "A region identifier with full historical rules, such as Africa/Cairo or America/New_York, accepted by Intl timeZone options.",
              "معرّف منطقة بقواعد تاريخية كاملة مثل Africa/Cairo أو America/New_York تقبله خيارات timeZone في Intl.",
            ),
          },
        ],
      },
      {
        id: "iso-storage",
        heading: bi("ISO strings for storage and transport", "نصوص ISO للتخزين والنقل"),
        body: [
          bi(
            `JSON has no date type, so APIs and local storage exchange dates as strings. Use ISO 8601 UTC strings from toISOString() for instants: they sort correctly as text, include the time zone marker Z and parse consistently with new Date(value). The Date constructor also accepts date-only ISO strings such as "2026-01-15", but the language treats that form as UTC midnight, not local midnight.`,
            `لا يملك JSON نوع تاريخ لذا تتبادل واجهات API والتخزين المحلي التواريخ كنصوص. استخدم نصوص ISO 8601 بتوقيت UTC من toISOString() للحظات: فهي تُرتَّب كنص بشكل صحيح وتحتوي علامة المنطقة الزمنية Z وتُحلَّل باتساق عبر new Date(value). ويقبل باني Date أيضاً نصوص ISO للتاريخ فقط مثل "2026-01-15" لكن اللغة تعامل تلك الصيغة كمنتصف ليل UTC لا كمنتصف ليل محلي.`,
          ),
          bi(
            `That distinction matters for birthdays, holidays and due dates. A value like "2026-01-15" is displayed as January 14 in a time zone west of UTC if formatted with local time zone rules, because UTC midnight happened during the previous evening there. For date-only values, either format with timeZone "UTC" or parse the year, month and day and construct a local date with new Date(year, month - 1, day). Avoid non-ISO strings such as "15/01/2026" because parsing depends on the engine and often yields an invalid or swapped date.`,
            `يهم هذا التمييز في أعياد الميلاد والعطلات وتواريخ الاستحقاق. فالقيمة مثل "2026-01-15" تُعرض كـ 14 يناير في منطقة غرب UTC إذا نُسّقت بقواعد المنطقة المحلية لأن منتصف ليل UTC يوافق مساء اليوم السابق هناك. ولقيم التاريخ فقط إما نسّق بخيار timeZone "UTC" أو حلّل السنة والشهر واليوم وابنِ تاريخاً محلياً عبر new Date(year, month - 1, day). وتجنّب النصوص غير ISO مثل "15/01/2026" لأن تحليلها يعتمد على المحرك وغالباً ينتج تاريخاً غير صالح أو معكوس الشهر واليوم.`,
          ),
        ],
        code: [
          {
            label: "Date-only values and the day shift",
            language: "ts",
            code: `const birthday = "2026-01-15";
const parsed = new Date(birthday); // 2026-01-15T00:00:00.000Z (UTC midnight)
console.log(parsed.toISOString()); // "2026-01-15T00:00:00.000Z"

const utcText = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(parsed);
const newYorkText = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "America/New_York",
}).format(parsed);

console.log(utcText);     // "January 15, 2026"
console.log(newYorkText); // "January 14, 2026" (UTC midnight is 19:00 the day before)

// For a local calendar date built from parts, month is zero-based:
const localBirthday = new Date(2026, 0, 15); // 15 January 2026 at 00:00 local time`,
          },
        ],
      },
      {
        id: "intl-format",
        heading: bi("Intl.DateTimeFormat: locale, options and time zone", "Intl.DateTimeFormat: اللغة والخيارات والمنطقة الزمنية"),
        body: [
          bi(
            `Intl.DateTimeFormat takes a BCP 47 language tag such as en-US, ar-EG, fr-FR or de-DE and an options object, then formats a Date as text. Use the dateStyle and timeStyle presets (short, medium, long, full) for common layouts, or pick fields explicitly with weekday, year, month, day, hour, minute and second. Always pass timeZone when output must be the same on every device; otherwise the device's current zone is used.`,
            `يأخذ Intl.DateTimeFormat وسماً لغوياً بصيغة BCP 47 مثل en-US أو ar-EG أو fr-FR أو de-DE وكائن خيارات ثم ينسّق كائن Date كنص. واستخدم إعدادات dateStyle وtimeStyle الجاهزة (short وmedium وlong وfull) للتخطيطات الشائعة أو اختر الحقول صراحةً عبر weekday وyear وmonth وday وhour وminute وsecond. ومرّر timeZone دائماً عندما يجب أن تكون المخرجات نفسها على كل جهاز وإلا فتُستخدم منطقة الجهاز الحالية.`,
          ),
          bi(
            `The formatter instances are reusable and can be cached instead of constructing one per render. Use formatToParts(date) to build custom layouts from labelled parts, and formatRange(start, end) for ranges. Locale data comes from the runtime's ICU data, so wording, separators, digits and currency symbols can differ slightly between engines and versions; for tests assert stable parts or compare against formatter output rather than hard-coded Arabic strings.`,
            `مثيلات المنسّق قابلة لإعادة الاستخدام ويمكن تخزينها مؤقتاً بدلاً من إنشاء واحد في كل عرض. واستخدم formatToParts(date) لبناء تخطيطات مخصصة من أجزاء مسماة وformatRange(start, end) للنطاقات. وتأتي بيانات اللغة من بيانات ICU في وقت التشغيل لذا قد تختلف الصياغة والفواصل والأرقام ورموز العملة قليلاً بين المحركات والإصدارات؛ وفي الاختبارات افحص الأجزاء المستقرة أو قارن بمخرجات المنسّق لا بنصوص عربية ثابتة.`,
          ),
        ],
        code: [
          {
            label: "One instant, several locales and zones",
            language: "ts",
            code: `const instant = new Date("2026-01-15T22:30:00.000Z");

function formatInstant(locale, timeZone, options = {}) {
  return new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(instant);
}

console.log(formatInstant("en-US", "America/New_York", { dateStyle: "medium", timeStyle: "short" }));
// "Jan 15, 2026, 5:30 PM"
console.log(formatInstant("en-US", "UTC", { dateStyle: "medium", timeStyle: "short" }));
// "Jan 15, 2026, 10:30 PM"
console.log(formatInstant("en-US", "Africa/Cairo", { dateStyle: "long" }));
// "January 16, 2026"
console.log(formatInstant("fr-FR", "Europe/Paris", { dateStyle: "long" }));
// "15 janvier 2026"
console.log(formatInstant("ar-EG", "Africa/Cairo", { dateStyle: "long" }));
// "١٦ يناير ٢٠٢٦" (wording and digits can vary with ICU data)`,
          },
        ],
        callout: {
          tone: "tip",
          title: bi("Be explicit for deterministic output", "كن صريحاً لمخرجات حتمية"),
          body: bi(
            "toLocaleDateString() with no arguments follows the device locale and time zone, so snapshots, tests and layouts differ between users. Pass an explicit locale and options, and include timeZone when the instant matters.",
            "تتبع toLocaleDateString() بلا معطيات لغة الجهاز ومنطقته الزمنية لذا تختلف اللقطات والاختبارات والتخطيطات بين المستخدمين. مرّر لغة وخيارات صريحة وأدرج timeZone عندما تهم اللحظة.",
          ),
        },
      },
      {
        id: "calendar-math",
        heading: bi("Calendar math, DST and relative formatting", "حسابات التقويم والتوقيت الصيفي والتنسيق النسبي"),
        body: [
          bi(
            `Adding 24 * 60 * 60 * 1000 milliseconds does not always mean the same local clock time tomorrow: across a daylight-saving change a local day can be 23 or 25 hours long. For local calendar days, copy the Date and call setDate(getDate() + days); for UTC date-only math use setUTCDate(getUTCDate() + days). Both methods handle month and year rollover, leap years and DST while returning the same Date instance you called them on.`,
            `إضافة 24 * 60 * 60 * 1000 ملي ثانية لا تعني دائماً الوقت المحلي نفسه في الغد: فخلال تغيير التوقيت الصيفي قد يطول اليوم المحلي 23 أو 25 ساعة. ولأيام التقويم المحلية انسخ كائن Date واستدعِ setDate(getDate() + days)؛ ولحسابات UTC للتاريخ فقط استخدم setUTCDate(getUTCDate() + days). وتتعامل الدالتان مع انتقال الشهر والسنة والسنوات الكبيسة والتوقيت الصيفي مع إعادة مثيل Date نفسه الذي استُدعيتا عليه.`,
          ),
          bi(
            `For friendly relative times such as 2 days ago, use Intl.RelativeTimeFormat with a locale and numeric: "auto". For prices and counts use Intl.NumberFormat with the user's locale and currency. Keep stored values in UTC or as plain epoch milliseconds, send ISO strings over APIs, and format only at the display edge so sorting, comparisons and duration math remain simple and correct.`,
            `للأوقات النسبية الودودة مثل قبل يومين استخدم Intl.RelativeTimeFormat مع اللغة والخيار numeric: "auto". وللأسعار والأعداد استخدم Intl.NumberFormat مع لغة المستخدم والعملة. وأبقِ القيم المخزّنة بتوقيت UTC أو كأعداد ملي ثوانٍ من الحقبة وأرسل نصوص ISO عبر واجهات API ونسّق فقط عند حافة العرض ليبقى الترتيب والمقارنات وحسابات المدد بسيطة وصحيحة.`,
          ),
        ],
        code: [
          {
            label: "Safe day arithmetic and relative time",
            language: "ts",
            code: `function addUtcDays(date, days) {
  const next = new Date(date.getTime()); // copy: Date is mutable
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

const jan31 = new Date("2026-01-31T12:00:00.000Z");
const feb1 = addUtcDays(jan31, 1);
console.log(feb1.toISOString());  // "2026-02-01T12:00:00.000Z"
console.log(jan31.toISOString()); // "2026-01-31T12:00:00.000Z" (original unchanged)

const leap = addUtcDays(new Date("2024-02-28T12:00:00.000Z"), 1);
console.log(leap.toISOString()); // "2024-02-29T12:00:00.000Z"

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(relative.format(-2, "day")); // "2 days ago"
console.log(new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(12.5));
// "12,50 €" (spacing may vary by ICU data)`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A world clock and a translator", "ساعة عالمية ومترجم"),
      body: bi(
        `A Date is the absolute instant shown on a world clock: the same moment for everyone, regardless of where they stand. Intl.DateTimeFormat is a translator that receives that instant, a language tag and a time zone, and writes it using the local calendar and wording. ISO strings are the shipping labels attached to the instant when it travels between systems. Reading local getters is like reading whatever wall clock happens to be in the room where the code runs.`,
        `كائن Date هو اللحظة المطلقة المعروضة على ساعة عالمية: اللحظة نفسها للجميع بصرف النظر عن مكانهم. وIntl.DateTimeFormat مترجم يستلم تلك اللحظة والوسم اللغوي والمنطقة الزمنية ويكتبها بالتقويم والصياغة المحلية. ونصوص ISO هي ملصقات الشحن الملحقة باللحظة عند انتقالها بين الأنظمة. وقراءة الدوال المحلية تشبه قراءة ساعة الحائط الموجودة في الغرفة التي يعمل فيها الكود.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `const d = new Date("2026-01-15T22:30:00.000Z");
const day = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  timeZone: "Africa/Cairo",
}).format(d);
console.log(d.getUTCDate(), day);`,
      },
      options: [
        {
          text: bi("15 16", "15 16"),
          correct: true,
          feedback: bi(
            "Correct. UTC date is still the 15th, while in Africa/Cairo (UTC+2 in January) the same instant is 00:30 on the 16th.",
            "صحيح. تاريخ UTC ما زال 15 بينما اللحظة نفسها في Africa/Cairo (UTC+2 في يناير) هي 00:30 من يوم 16.",
          ),
        },
        {
          text: bi("15 15", "15 15"),
          feedback: bi(
            "Incorrect. The Cairo formatter converts 22:30 UTC to 00:30 the next day, so day is 16.",
            "غير صحيح. يحوّل منسّق القاهرة 22:30 بتوقيت UTC إلى 00:30 من اليوم التالي لذا يكون day هو 16.",
          ),
        },
        {
          text: bi("16 15", "16 15"),
          feedback: bi(
            "Incorrect. getUTCDate reads UTC, which is still the 15th; the Cairo formatter shows the 16th.",
            "غير صحيح. تقرأ getUTCDate بتوقيت UTC الذي ما زال يوم 15 بينما يعرض منسّق القاهرة يوم 16.",
          ),
        },
        {
          text: bi("16 16", "16 16"),
          feedback: bi(
            "Incorrect. getUTCDate does not convert to local time, so it returns 15.",
            "غير صحيح. لا تحوّل getUTCDate إلى الوقت المحلي لذا تعيد 15.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the Dates & Intl lab on the right to switch locales, time zones and the birthday view, then run these scripts in Node.js and compare the real output.",
      "استخدم مختبر التواريخ وIntl على اليمين لتبديل اللغات والمناطق الزمنية وعرض تاريخ الميلاد ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية.",
    ),
    steps: [
      {
        id: "utc-step",
        title: bi("Create dates and read UTC fields", "أنشئ تواريخ واقرأ حقول UTC"),
        goal: bi(
          "Parse an ISO timestamp and print its epoch milliseconds, ISO string and UTC calendar fields.",
          "حلّل طابعاً زمنياً بصيغة ISO واطبع ملي ثواني الحقبة ونص ISO وحقول التقويم بتوقيت UTC.",
        ),
        explanation: [
          bi(
            "Create a Date from '2026-01-15T22:30:00.000Z'. Print getTime, toISOString, getUTCFullYear, getUTCMonth (remember 0 means January), getUTCDate and getUTCHours. Then parse an invalid string and check Number.isNaN on getTime.",
            "أنشئ كائن Date من '2026-01-15T22:30:00.000Z'. واطبع getTime وtoISOString وgetUTCFullYear وgetUTCMonth (تذكّر أن 0 تعني يناير) وgetUTCDate وgetUTCHours. ثم حلّل نصاً غير صالح وافحص Number.isNaN على getTime.",
          ),
        ],
        code: [
          {
            label: "utc.mjs",
            language: "ts",
            code: `const instant = new Date("2026-01-15T22:30:00.000Z");
console.log(instant.getTime());       // 1768516200000
console.log(instant.toISOString());   // "2026-01-15T22:30:00.000Z"
console.log(instant.getUTCFullYear(), instant.getUTCMonth(), instant.getUTCDate(), instant.getUTCHours());
// 2026 0 15 22
const bad = new Date("not-a-date");
console.log(Number.isNaN(bad.getTime())); // true`,
          },
        ],
        expected: bi(
          "It prints 1768516200000, the ISO string 2026-01-15T22:30:00.000Z, then 2026 0 15 22 and finally true for the invalid date.",
          "تطبع 1768516200000 ثم نص ISO 2026-01-15T22:30:00.000Z ثم 2026 0 15 22 وأخيراً true للتاريخ غير الصالح.",
        ),
        verify: bi(
          "Run node utc.mjs and confirm getUTCMonth returns 0 for January and invalid dates are detected with Number.isNaN.",
          "شغّل node utc.mjs وتأكد من أن getUTCMonth تعيد 0 لشهر يناير ومن اكتشاف التواريخ غير الصالحة عبر Number.isNaN.",
        ),
      },
      {
        id: "format-step",
        title: bi("Format one instant for two locales and zones", "نسّق لحظة واحدة للغتين ومنطقتين"),
        goal: bi(
          "Print the same UTC instant for en-US in UTC, en-US in Africa/Cairo, fr-FR in Europe/Paris and ar-EG in Africa/Cairo.",
          "اطبع اللحظة نفسها بتوقيت UTC لـ en-US في UTC وen-US في Africa/Cairo وfr-FR في Europe/Paris وar-EG في Africa/Cairo.",
        ),
        explanation: [
          bi(
            "Write formatInstant(locale, timeZone, options) using Intl.DateTimeFormat with an explicit timeZone. Use medium date with short time for en-US and long date for the other locales. Notice that the en-US Cairo line shows January 16 while UTC and New York still show January 15.",
            "اكتب formatInstant(locale, timeZone, options) باستخدام Intl.DateTimeFormat مع timeZone صريح. استخدم تاريخاً متوسطاً ووقتاً قصيراً لـ en-US وتاريخاً طويلاً للغات الأخرى. ولاحظ أن سطر en-US للقاهرة يعرض 16 يناير بينما ما زال UTC ونيويورك يعرضان 15 يناير.",
          ),
        ],
        code: [
          {
            label: "format.mjs",
            language: "ts",
            code: `const instant = new Date("2026-01-15T22:30:00.000Z");
function formatInstant(locale, timeZone, options = {}) {
  return new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(instant);
}
console.log(formatInstant("en-US", "UTC", { dateStyle: "medium", timeStyle: "short" }));
console.log(formatInstant("en-US", "America/New_York", { dateStyle: "medium", timeStyle: "short" }));
console.log(formatInstant("en-US", "Africa/Cairo", { dateStyle: "long" }));
console.log(formatInstant("fr-FR", "Europe/Paris", { dateStyle: "long" }));
console.log(formatInstant("ar-EG", "Africa/Cairo", { dateStyle: "long" }));`,
          },
        ],
        expected: bi(
          "The output is Jan 15, 2026, 10:30 PM in UTC; Jan 15, 2026, 5:30 PM in New York; January 16, 2026 in Cairo; 15 janvier 2026 in Paris; and an Arabic long date for 16 January in Cairo.",
          "المخرجات هي Jan 15, 2026, 10:30 PM في UTC وJan 15, 2026, 5:30 PM في نيويورك وJanuary 16, 2026 في القاهرة و15 janvier 2026 في باريس وتاريخ عربي طويل ليوم 16 يناير في القاهرة.",
        ),
        verify: bi(
          "Run node format.mjs and confirm the Cairo line shows the 16th while New York and UTC show the 15th; exact Arabic wording and digits may vary with ICU data.",
          "شغّل node format.mjs وتأكد من عرض سطر القاهرة لليوم 16 بينما تعرض نيويورك وUTC اليوم 15؛ وقد تختلف الصياغة والأرقام العربية قليلاً حسب بيانات ICU.",
        ),
      },
      {
        id: "birthday-step",
        title: bi("Keep a date-only birthday on the same day", "أبقِ تاريخ الميلاد المخزّن كتاريخ فقط في اليوم نفسه"),
        goal: bi(
          "Show that formatting 2026-01-15 with timeZone America/New_York shifts the day and that timeZone UTC fixes it.",
          "أظهر أن تنسيق 2026-01-15 بخيار timeZone America/New_York يزيح اليوم وأن timeZone UTC يصلح ذلك.",
        ),
        explanation: [
          bi(
            "Parse '2026-01-15' and format it twice with Intl.DateTimeFormat en-US dateStyle long: once with timeZone UTC and once with timeZone America/New_York. Compare the printed days and explain why UTC midnight falls on the previous evening in New York.",
            "حلّل '2026-01-15' ونسّقه مرتين بـ Intl.DateTimeFormat للغة en-US بنمط dateStyle long: مرة بخيار timeZone UTC ومرة بخيار timeZone America/New_York. قارن اليومين المطبوعين واشرح لماذا يقع منتصف ليل UTC في مساء اليوم السابق في نيويورك.",
          ),
        ],
        code: [
          {
            label: "birthday.mjs",
            language: "ts",
            code: `const birthday = new Date("2026-01-15");
const format = (timeZone) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone }).format(birthday);
console.log(birthday.toISOString()); // "2026-01-15T00:00:00.000Z"
console.log(format("UTC"));               // "January 15, 2026"
console.log(format("America/New_York"));  // "January 14, 2026"`,
          },
        ],
        expected: bi(
          "The UTC format prints January 15, 2026 and the New York format prints January 14, 2026 because date-only ISO strings are parsed as UTC midnight.",
          "يطبع تنسيق UTC التاريخ January 15, 2026 ويطبع تنسيق نيويورك التاريخ January 14, 2026 لأن نصوص ISO للتاريخ فقط تُحلَّل كمنتصف ليل UTC.",
        ),
        verify: bi(
          "Run node birthday.mjs and confirm the UTC line stays January 15; then replace the value with new Date(2026, 0, 15) and explain why New York now also shows January 15.",
          "شغّل node birthday.mjs وتأكد من بقاء سطر UTC في 15 يناير ثم استبدل القيمة بـ new Date(2026, 0, 15) واشرح لماذا تعرض نيويورك الآن 15 يناير أيضاً.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "A birthday stored as 2026-01-15 shows as January 14 for users in negative-offset time zones.",
              "يظهر عيد ميلاد مخزّن كـ 2026-01-15 كأنه 14 يناير للمستخدمين في مناطق زمنية بإزاحة سالبة.",
            ),
            fix: bi(
              "Format date-only values with timeZone: 'UTC', or build the date from parsed parts with new Date(year, month - 1, day) when the value represents a local calendar date.",
              "نسّق قيم التاريخ فقط بخيار timeZone: 'UTC' أو ابنِ التاريخ من الأجزاء المحللة عبر new Date(year, month - 1, day) عندما تمثل القيمة تاريخاً تقويمياً محلياً.",
            ),
          },
        ],
      },
      {
        id: "math-step",
        title: bi("Reject invalid dates and add calendar days safely", "ارفض التواريخ غير الصالحة وأضف أيام تقويم دون تعديل"),
        goal: bi(
          "Validate inputs with Number.isNaN and add UTC calendar days on a copy across month and leap-year boundaries.",
          "تحقق من المدخلات عبر Number.isNaN وأضف أيام تقويم بتوقيت UTC على نسخة عبر حدود الشهر والسنة الكبيسة.",
        ),
        explanation: [
          bi(
            "Write addUtcDays(date, days) that copies the Date first and calls setUTCDate. Test January 31 plus one day and February 28 2024 plus one day. Then write formatOrFallback(value) that returns Invalid date for bad input instead of passing an invalid Date to Intl.",
            "اكتب addUtcDays(date, days) التي تنسخ Date أولاً وتستدعي setUTCDate. اختبر 31 يناير زائد يوم و28 فبراير 2024 زائد يوم. ثم اكتب formatOrFallback(value) التي تعيد Invalid date للمدخل السيئ بدلاً من تمرير Date غير صالح إلى Intl.",
          ),
        ],
        code: [
          {
            label: "math.mjs",
            language: "ts",
            code: `function addUtcDays(date, days) {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}
function formatOrFallback(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}
const jan31 = new Date("2026-01-31T12:00:00.000Z");
console.log(addUtcDays(jan31, 1).toISOString()); // "2026-02-01T12:00:00.000Z"
console.log(jan31.toISOString());                // "2026-01-31T12:00:00.000Z"
console.log(addUtcDays(new Date("2024-02-28T12:00:00.000Z"), 1).toISOString()); // "2024-02-29T12:00:00.000Z"
console.log(formatOrFallback("2026-01-15T22:30:00.000Z")); // "Jan 15, 2026"
console.log(formatOrFallback("not-a-date"));               // "Invalid date"`,
          },
        ],
        expected: bi(
          "Jan 31 plus one day becomes 2026-02-01T12:00:00.000Z while the original stays unchanged, Feb 28 2024 becomes Feb 29, and the formatter returns Jan 15, 2026 for the valid timestamp and Invalid date for bad input.",
          "يصبح 31 يناير زائد يوم 2026-02-01T12:00:00.000Z بينما يبقى الأصل دون تغيير ويصبح 28 فبراير 2024 يوم 29 ويعيد المنسّق Jan 15, 2026 للطابع الصالح وInvalid date للمدخل السيئ.",
        ),
        verify: bi(
          "Run node math.mjs and confirm the original Date is unchanged and no RangeError or Invalid Date string reaches Intl formatting.",
          "شغّل node math.mjs وتأكد من عدم تغير كائن Date الأصلي ومن عدم وصول RangeError أو نص Invalid Date إلى تنسيق Intl.",
        ),
      },
    ],
    finalResult: bi(
      "You can store instants in UTC, format them for any locale and time zone with Intl, keep date-only values stable and do calendar arithmetic without mutation or DST drift.",
      "تستطيع تخزين اللحظات بتوقيت UTC وتنسيقها لأي لغة ومنطقة زمنية عبر Intl وإبقاء قيم التاريخ فقط مستقرة وإجراء حسابات التقويم دون تعديل أو انزياح التوقيت الصيفي.",
    ),
  },
  pitfalls: {
    intro: bi(
      "Date bugs usually come from ambiguous string parsing, mixing UTC and local fields, or treating days as fixed 24-hour blocks.",
      "تأتي أخطاء التواريخ عادةً من تحليل النصوص الغامضة أو خلط حقول UTC والمحلية أو معاملة الأيام ككتل ثابتة من 24 ساعة.",
    ),
    items: [
      {
        id: "ambiguous-parsing",
        title: bi("Parsing non-ISO date strings", "تحليل نصوص تواريخ غير ISO"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const a = new Date("15/01/2026"); // Invalid Date in most engines
const b = new Date("01/15/2026"); // parsed as local time, not UTC
console.log(a.toString());        // Invalid Date
console.log(b.toISOString());     // depends on the device time zone`,
        },
        why: bi(
          "The Date parser only guarantees ISO 8601 formats. Slash formats such as 15/01/2026 are implementation-defined and usually invalid, while 01/15/2026 is read as local time, which then converts to a different UTC instant depending on the device zone.",
          "لا يضمن محلل Date إلا صيغ ISO 8601. فصيغ الشرطة المائلة مثل 15/01/2026 معرّفة حسب المحرك وعادةً غير صالحة بينما تُقرأ 01/15/2026 كوقت محلي يتحول بعدها إلى لحظة UTC مختلفة حسب منطقة الجهاز.",
        ),
        error: "Invalid Date or a time that changes with the device time zone.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const iso = "2026-01-15T22:30:00.000Z";
const instant = new Date(iso);          // explicit UTC instant
const localDate = new Date(2026, 0, 15); // explicit local calendar date (month is 0-based)
console.log(instant.toISOString());      // "2026-01-15T22:30:00.000Z"`,
        },
        fixExplanation: bi(
          "Parse ISO 8601 strings with an explicit zone or Z, or construct dates from numeric components when you mean local calendar fields. Validate the result before using it.",
          "حلّل نصوص ISO 8601 بمنطقة صريحة أو Z أو ابنِ التواريخ من مكوّنات رقمية عندما تقصد حقول تقويم محلية. وتحقق من النتيجة قبل استخدامها.",
        ),
      },
      {
        id: "date-only-shift",
        title: bi("Formatting a UTC date-only value with the device time zone", "تنسيق قيمة تاريخ فقط بتوقيت UTC باستخدام منطقة الجهاز"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const birthday = "2026-01-15";
const text = new Date(birthday).toLocaleDateString("en-US", { dateStyle: "long" });
// On a device in America/New_York this prints "January 14, 2026"`,
        },
        why: bi(
          "A date-only ISO string is parsed as midnight UTC. Without an explicit timeZone, toLocaleDateString uses the device zone, and west of UTC that instant is still the previous evening, so the displayed day moves back by one.",
          "يُحلَّل نص ISO للتاريخ فقط كمنتصف ليل UTC. وبدون timeZone صريح تستخدم toLocaleDateString منطقة الجهاز وفي غرب UTC تكون تلك اللحظة ما زالت مساء اليوم السابق فيتراجع اليوم المعروض واحداً.",
        ),
        error: "Birthdays and holidays appear one day early for users in negative-offset time zones.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const birthday = "2026-01-15";
const text = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(birthday));
console.log(text); // "January 15, 2026"`,
        },
        fixExplanation: bi(
          "Format date-only values with timeZone UTC, or split the YYYY-MM-DD parts and build a local date with new Date(year, month - 1, day) when the date belongs to the user's calendar.",
          "نسّق قيم التاريخ فقط بخيار timeZone UTC أو قسّم أجزاء YYYY-MM-DD وابنِ تاريخاً محلياً عبر new Date(year, month - 1, day) عندما ينتمي التاريخ إلى تقويم المستخدم.",
        ),
      },
      {
        id: "dst-math",
        title: bi("Adding a day as 24 fixed hours across a DST change", "إضافة يوم كـ 24 ساعة ثابتة عبر تغيير التوقيت الصيفي"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `const reminder = new Date("2026-03-28T07:00:00.000Z");
const next = new Date(reminder.getTime() + 24 * 60 * 60 * 1000);
// In Europe/Paris the clocks spring forward on 29 March 2026,
// so next.toISOString() shows 07:00Z = 09:00 local instead of 08:00 local.`,
        },
        why: bi(
          "Milliseconds are absolute, but local calendar days are not always 24 hours. Adding a fixed millisecond count across a daylight-saving transition lands on a different local wall-clock time and can even skip or repeat a calendar day in some zones.",
          "الملي ثوانٍ مطلقة لكن أيام التقويم المحلية ليست دائماً 24 ساعة. وإضافة عدد ثابت من الملي ثوانٍ عبر انتقال التوقيت الصيفي تهبط في وقت جدار محلي مختلف وقد تتخطى يوماً تقويمياً أو تكرره في بعض المناطق.",
        ),
        error: "The reminder fires an hour early or late after a daylight-saving change.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `const reminder = new Date("2026-03-28T07:00:00.000Z");
const next = new Date(reminder.getTime());
next.setDate(next.getDate() + 1); // calendar day in local time; use setUTCDate for UTC values
console.log(next.toISOString());`,
        },
        fixExplanation: bi(
          "Copy the Date and use setDate with getDate for local calendar days, or setUTCDate with getUTCDate for UTC values, so month rollover and DST are handled by the date rules.",
          "انسخ كائن Date واستخدم setDate مع getDate لأيام التقويم المحلية أو setUTCDate مع getUTCDate لقيم UTC ليتولى منطق التواريخ انتقال الشهر والتوقيت الصيفي.",
        ),
      },
      {
        id: "invalid-date-format",
        title: bi("Passing invalid dates into formatters and comparisons", "تمرير تواريخ غير صالحة إلى المنسّقات والمقارنات"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function formatDueDate(raw: string) {
  const date = new Date(raw);
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}
console.log(formatDueDate("next friday")); // "Invalid Date"
console.log(new Date("next friday") > new Date()); // false without any error`,
        },
        why: bi(
          "An invalid Date is a real object whose time value is NaN. Intl formatters print Invalid Date, comparisons silently return false and arithmetic produces NaN, so bad API data slips through to the UI unless you check Number.isNaN(date.getTime()) first.",
          "التاريخ غير الصالح كائن حقيقي قيمته الزمنية NaN. فتطبع منسّقات Intl نص Invalid Date وتعيد المقارنات false بصمت وتنتج العمليات الحسابية NaN فيتسرب مدخل API السيئ إلى الواجهة ما لم تفحص Number.isNaN(date.getTime()) أولاً.",
        ),
        error: "The UI shows Invalid Date and due-date comparisons fail silently.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function formatDueDate(raw: string): string {
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return "Unknown due date";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}
console.log(formatDueDate("next friday")); // "Unknown due date"`,
        },
        fixExplanation: bi(
          "Validate the parsed Date with Number.isNaN(date.getTime()) at the boundary and return a fallback label or error before formatting or comparing.",
          "تحقق من كائن Date المحلل عبر Number.isNaN(date.getTime()) عند الحد وأعد تسمية بديلة أو خطأً قبل التنسيق أو المقارنة.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both tasks in Node.js with explicit time zones so the output does not depend on your machine's clock settings.",
      "اكتب المهمتين وشغّلهما في Node.js بمناطق زمنية صريحة كي لا تعتمد المخرجات على إعدادات ساعة جهازك.",
    ),
    tasks: [
      {
        id: "two-locales",
        kind: "code",
        title: bi("Format a UTC timestamp for two locales", "نسّق طابعاً زمنياً بتوقيت UTC للغتين"),
        instructions: [
          bi(
            "Write formatTimestamp(iso, locale, timeZone) using Intl.DateTimeFormat with dateStyle medium and timeStyle short. Return Invalid date when iso is missing or invalid.",
            "اكتب formatTimestamp(iso, locale, timeZone) باستخدام Intl.DateTimeFormat بخيار dateStyle medium وtimeStyle short. وأعد Invalid date عندما يكون iso مفقوداً أو غير صالح.",
          ),
          bi(
            "Format 2026-01-15T22:30:00.000Z for en-US in UTC and Africa/Cairo, and for ar-EG in Africa/Cairo. Print all three lines and explain why the Cairo lines show the 16th.",
            "نسّق 2026-01-15T22:30:00.000Z لـ en-US في UTC وAfrica/Cairo ولـ ar-EG في Africa/Cairo. اطبع الأسطر الثلاثة واشرح لماذا تعرض أسطر القاهرة اليوم 16.",
          ),
        ],
        hints: [
          bi(
            "Create the formatter with { dateStyle: 'medium', timeStyle: 'short', timeZone } and call format(date).",
            "أنشئ المنسّق بـ { dateStyle: 'medium', timeStyle: 'short', timeZone } واستدعِ format(date).",
          ),
          bi(
            "Check the result of new Date(iso) with Number.isNaN(date.getTime()) before formatting; 22:30 UTC plus a +2 hour offset crosses midnight.",
            "افحص نتيجة new Date(iso) عبر Number.isNaN(date.getTime()) قبل التنسيق؛ فـ 22:30 بتوقيت UTC مع إزاحة +2 ساعة تعبر منتصف الليل.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function formatTimestamp(iso, locale, timeZone) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(date);
}
const instant = "2026-01-15T22:30:00.000Z";
console.log(formatTimestamp(instant, "en-US", "UTC"));            // Jan 15, 2026, 10:30 PM
console.log(formatTimestamp(instant, "en-US", "Africa/Cairo"));   // Jan 16, 2026, 12:30 AM
console.log(formatTimestamp(instant, "ar-EG", "Africa/Cairo"));   // localized Arabic date for 16 January
console.log(formatTimestamp("not-a-date", "en-US", "UTC"));       // Invalid date`,
        },
        expected: bi(
          "en-US in UTC gives Jan 15, 2026, 10:30 PM; en-US in Cairo gives Jan 16, 2026, 12:30 AM; ar-EG in Cairo gives a localized Arabic date for the 16th; and bad input returns Invalid date.",
          "تعطي en-US في UTC القيمة Jan 15, 2026, 10:30 PM وتعطي en-US في القاهرة Jan 16, 2026, 12:30 AM وتعطي ar-EG في القاهرة تاريخاً عربياً محلياً لليوم 16 ويعيد المدخل السيئ القيمة Invalid date.",
        ),
        verify: bi(
          "Run the script, confirm both Cairo lines show the 16th, and compare the ar-EG line against the same formatter output rather than a hard-coded string.",
          "شغّل السكربت وتأكد من عرض سطري القاهرة لليوم 16 وقارن سطر ar-EG بمخرجات المنسّق نفسه لا بنص ثابت.",
        ),
      },
      {
        id: "birthday-helper",
        kind: "code",
        title: bi("Format a birthday and add calendar days safely", "نسّق عيد ميلاد وأضف أيام تقويم بأمان"),
        instructions: [
          bi(
            "Write formatBirthday(isoDate) that parses a YYYY-MM-DD value, rejects invalid input with Unknown date, and otherwise formats it in en-US with dateStyle long and timeZone UTC.",
            "اكتب formatBirthday(isoDate) التي تحلل قيمة YYYY-MM-DD وترفض المدخل غير الصالح بـ Unknown date وإلا تنسّقه بـ en-US مع dateStyle long وtimeZone UTC.",
          ),
          bi(
            "Write addUtcDays(iso, days) that returns a new ISO string without mutating its input Date. Test 2026-01-31 plus one day, 2024-02-28 plus one day and an invalid input returning null.",
            "اكتب addUtcDays(iso, days) التي تعيد نص ISO جديداً دون تعديل كائن Date المدخل. اختبر 2026-01-31 زائد يوم و2024-02-28 زائد يوم ومدخلاً غير صالح يعيد null.",
          ),
        ],
        hints: [
          bi(
            "For date-only values pass timeZone: 'UTC' explicitly so UTC midnight never becomes the previous day.",
            "لقيم التاريخ فقط مرّر timeZone: 'UTC' صراحةً كي لا يتحول منتصف ليل UTC إلى اليوم السابق.",
          ),
          bi(
            "In addUtcDays, create new Date(iso), validate with Number.isNaN(date.getTime()), then create a copy and call setUTCDate(copy.getUTCDate() + days).",
            "في addUtcDays أنشئ new Date(iso) وتحقق بـ Number.isNaN(date.getTime()) ثم أنشئ نسخة واستدعِ setUTCDate(copy.getUTCDate() + days).",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function formatBirthday(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(date);
}
function addUtcDays(iso, days) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString();
}
console.log(formatBirthday("2026-01-15"));                 // January 15, 2026
console.log(formatBirthday("not-a-date"));                 // Unknown date
console.log(addUtcDays("2026-01-31T12:00:00.000Z", 1));    // 2026-02-01T12:00:00.000Z
console.log(addUtcDays("2024-02-28T12:00:00.000Z", 1));    // 2024-02-29T12:00:00.000Z
console.log(addUtcDays("bad", 1));                         // null
const original = "2026-01-31T12:00:00.000Z";
addUtcDays(original, 5);
console.log(original);                                     // 2026-01-31T12:00:00.000Z`,
        },
        expected: bi(
          "formatBirthday returns January 15, 2026 and Unknown date for bad input. addUtcDays rolls Jan 31 to Feb 1 and Feb 28 2024 to Feb 29, returns null for invalid input and leaves the original string and Date untouched.",
          "تعيد formatBirthday القيمة January 15, 2026 وUnknown date للمدخل السيئ. وتنقل addUtcDays يوم 31 يناير إلى 1 فبراير و28 فبراير 2024 إلى 29 فبراير وتعيد null للمدخل غير الصالح وتترك النص وكائن Date الأصليين دون تغيير.",
        ),
        verify: bi(
          "Run the script and confirm the birthday never shows January 14, leap-year rollover is correct, and an invalid input produces null instead of throwing.",
          "شغّل السكربت وتأكد من عدم ظهور عيد الميلاد أبداً في 14 يناير ومن صحة انتقال السنة الكبيسة ومن إنتاج المدخل غير الصالح القيمة null بدلاً من إطلاق خطأ.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both tasks run with valid and invalid inputs and you can document the time-zone limitation you tested.",
      "حدّد معايير بعد تشغيل المهمتين بمدخلات صالحة وغير صالحة وقدرتك على توثيق قيد المنطقة الزمنية الذي اختبرته.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-iso",
        kind: "mcq",
        prompt: bi(
          "What does new Date(\"2026-01-15T22:30:00.000Z\").toISOString() return?",
          "ماذا تعيد new Date(\"2026-01-15T22:30:00.000Z\").toISOString()؟",
        ),
        options: [
          {
            text: bi(
              '"2026-01-15T22:30:00.000Z"',
              '"2026-01-15T22:30:00.000Z"',
            ),
            correct: true,
            feedback: bi(
              "Correct. toISOString always outputs the UTC instant in ISO 8601 format with milliseconds and Z.",
              "صحيح. تُخرج toISOString دائماً اللحظة بتوقيت UTC بصيغة ISO 8601 مع الملي ثواني وZ.",
            ),
          },
          {
            text: bi(
              "The local time string of the device",
              "نص الوقت المحلي للجهاز",
            ),
            feedback: bi(
              "Incorrect. toISOString uses UTC, not the device's local zone.",
              "غير صحيح. تستخدم toISOString توقيت UTC لا منطقة الجهاز المحلية.",
            ),
          },
          {
            text: bi('"2026-01-16T00:30:00.000Z"', '"2026-01-16T00:30:00.000Z"'),
            feedback: bi(
              "Incorrect. The instant does not change when formatted; 22:30 UTC stays 22:30Z.",
              "غير صحيح. لا تتغير اللحظة عند التنسيق فـ 22:30 بتوقيت UTC تبقى 22:30Z.",
            ),
          },
          {
            text: bi("A number of milliseconds", "عدد من الملي ثواني"),
            feedback: bi(
              "Incorrect. getTime returns milliseconds; toISOString returns text.",
              "غير صحيح. تعيد getTime الملي ثواني أما toISOString فتعيد نصاً.",
            ),
          },
        ],
      },
      {
        id: "quiz-cairo-day",
        kind: "mcq",
        prompt: bi(
          "Which day does en-US long date formatting with timeZone Africa/Cairo show for 2026-01-15T22:30:00.000Z?",
          "أي يوم يعرض تنسيق التاريخ الطويل en-US مع timeZone Africa/Cairo للقيمة 2026-01-15T22:30:00.000Z؟",
        ),
        options: [
          {
            text: bi("January 16, 2026", "January 16, 2026"),
            correct: true,
            feedback: bi(
              "Correct. Africa/Cairo is UTC+2 in January, so 22:30 UTC becomes 00:30 on the next day.",
              "صحيح. Africa/Cairo هي UTC+2 في يناير لذا تصبح 22:30 بتوقيت UTC الساعة 00:30 من اليوم التالي.",
            ),
          },
          {
            text: bi("January 15, 2026", "January 15, 2026"),
            feedback: bi(
              "Incorrect. That is the UTC calendar day, before applying the Cairo offset.",
              "غير صحيح. هذا يوم UTC التقويمي قبل تطبيق إزاحة القاهرة.",
            ),
          },
          {
            text: bi("January 14, 2026", "January 14, 2026"),
            feedback: bi(
              "Incorrect. A positive offset moves the clock forward, not backward.",
              "غير صحيح. الإزاحة الموجبة تقدّم الساعة إلى الأمام لا إلى الخلف.",
            ),
          },
          {
            text: bi("January 17, 2026", "January 17, 2026"),
            feedback: bi(
              "Incorrect. The offset is two hours, so the date rolls forward only one day.",
              "غير صحيح. الإزاحة ساعتان لذا يتقدم التاريخ يوماً واحداً فقط.",
            ),
          },
        ],
      },
      {
        id: "quiz-date-only",
        kind: "mcq",
        prompt: bi(
          "Why can formatting the date-only value \"2026-01-15\" without a timeZone show January 14 for a user in New York?",
          "لماذا يمكن أن يُظهر تنسيق قيمة التاريخ فقط \"2026-01-15\" دون timeZone يوم 14 يناير لمستخدم في نيويورك؟",
        ),
        options: [
          {
            text: bi(
              "Date-only ISO strings parse as UTC midnight, which is still the previous evening in New York (UTC-5 in January).",
              "تُحلَّل نصوص ISO للتاريخ فقط كمنتصف ليل UTC وهو ما زال مساء اليوم السابق في نيويورك (UTC-5 في يناير).",
            ),
            correct: true,
            feedback: bi(
              "Correct. Without timeZone: 'UTC' the formatter converts that UTC midnight to the device zone.",
              "صحيح. بدون timeZone: 'UTC' يحوّل المنسّق منتصف ليل UTC إلى منطقة الجهاز.",
            ),
          },
          {
            text: bi(
              "New York uses a different calendar with 30 days in January.",
              "تستخدم نيويورك تقويماً مختلفاً فيه 30 يوماً في يناير.",
            ),
            feedback: bi(
              "Incorrect. The calendar is the same; the time-zone conversion shifts the day.",
              "غير صحيح. التقويم نفسه لكن تحويل المنطقة الزمنية يزيح اليوم.",
            ),
          },
          {
            text: bi(
              "Intl.DateTimeFormat always subtracts one day from date-only strings.",
              "تطرح Intl.DateTimeFormat دائماً يوماً واحداً من نصوص التاريخ فقط.",
            ),
            feedback: bi(
              "Incorrect. It converts the instant to the target zone; the shift only happens in negative-offset zones.",
              "غير صحيح. تحوّل اللحظة إلى المنطقة الهدف والانزياح يحدث فقط في المناطق ذات الإزاحة السالبة.",
            ),
          },
          {
            text: bi(
              "January has 31 days so the date must roll over.",
              "يناير فيه 31 يوماً لذا يجب أن يتدحرج التاريخ.",
            ),
            feedback: bi(
              "Incorrect. The issue is the UTC-to-local conversion, not month length.",
              "غير صحيح. المشكلة في التحويل من UTC إلى المحلي لا في طول الشهر.",
            ),
          },
        ],
      },
      {
        id: "quiz-dst",
        kind: "mcq",
        prompt: bi(
          "What is the safest way to add one local calendar day to a Date across a daylight-saving change?",
          "ما أأمن طريقة لإضافة يوم تقويمي محلي واحد إلى Date عبر تغيير التوقيت الصيفي؟",
        ),
        options: [
          {
            text: bi(
              "Copy the Date, then call setDate(copy.getDate() + 1).",
              "انسخ كائن Date ثم استدعِ setDate(copy.getDate() + 1).",
            ),
            correct: true,
            feedback: bi(
              "Correct. setDate advances the calendar day in local time so DST shifts the clock hour appropriately.",
              "صحيح. تقدّم setDate يوم التقويم بالتوقيت المحلي فيزيح التوقيت الصيفي ساعة الساعة بشكل مناسب.",
            ),
          },
          {
            text: bi(
              "Add 24 * 60 * 60 * 1000 milliseconds to getTime().",
              "أضف 24 * 60 * 60 * 1000 ملي ثانية إلى getTime().",
            ),
            feedback: bi(
              "Incorrect. A DST day can be 23 or 25 hours, so fixed milliseconds drift the local hour.",
              "غير صحيح. قد يكون يوم التوقيت الصيفي 23 أو 25 ساعة لذا تزيح الملي ثواني الثابتة الساعة المحلية.",
            ),
          },
          {
            text: bi(
              "Round getTime() to the nearest day.",
              "قرّب getTime() إلى أقرب يوم.",
            ),
            feedback: bi(
              "Incorrect. Rounding absolute milliseconds does not respect local calendar boundaries or DST.",
              "غير صحيح. تقريب الملي ثواني المطلقة لا يحترم حدود التقويم المحلي ولا التوقيت الصيفي.",
            ),
          },
          {
            text: bi(
              "Call toISOString() and add one to the day text by hand.",
              "استدعِ toISOString() وأضف واحداً إلى نص اليوم يدوياً.",
            ),
            feedback: bi(
              "Incorrect. Manual text edits break month ends, leap years and local calendar intent.",
              "غير صحيح. التعديلات النصية اليدوية تكسر نهايات الشهر والسنوات الكبيسة وقصد التقويم المحلي.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How do you store and display dates and time zones in an app?",
          "كيف تخزّن التواريخ والمناطق الزمنية وتعرضها في تطبيق؟",
        ),
        answer: bi(
          "Store instants in UTC, either as ISO 8601 strings from toISOString() or as epoch milliseconds, and send ISO strings over APIs because JSON has no date type. Store date-only values such as birthdays as YYYY-MM-DD and format them with an explicit timeZone of UTC so they never shift. At the display edge, create an Intl.DateTimeFormat with an explicit locale and timeZone, cache the formatter and use dateStyle/timeStyle or explicit fields. Validate parsed input with Number.isNaN(date.getTime()) before formatting, and avoid persisting locale-formatted strings because their meaning depends on the reader's region.",
          "خزّن اللحظات بتوقيت UTC إما كنصوص ISO 8601 من toISOString() أو كملي ثوانٍ من الحقبة وأرسل نصوص ISO عبر واجهات API لأن JSON بلا نوع تاريخ. وخزّن قيم التاريخ فقط مثل أعياد الميلاد بصيغة YYYY-MM-DD ونسّقها بخيار timeZone صريح يساوي UTC كي لا تنزاح أبداً. وعند حافة العرض أنشئ Intl.DateTimeFormat بلغة ومنطقة زمنية صريحتين وخزّن المنسّق مؤقتاً واستخدم dateStyle/timeStyle أو حقولاً صريحة. وتحقق من المدخل المحلل عبر Number.isNaN(date.getTime()) قبل التنسيق وتجنّب تخزين نصوص منسّقة محلياً لأن معناها يعتمد على منطقة القارئ.",
        ),
      },
      {
        question: bi(
          "Why can \"2026-01-15\" show as January 14, and how do you avoid time-zone and DST bugs in date math?",
          "لماذا يمكن أن تظهر \"2026-01-15\" كـ 14 يناير وكيف تتجنب أخطاء المناطق الزمنية والتوقيت الصيفي في حسابات التواريخ؟",
        ),
        answer: bi(
          "The language parses date-only ISO strings as midnight UTC. Formatting with local time zone rules west of UTC converts that instant to the previous evening, so the displayed date becomes January 14. Fix it by formatting date-only values with timeZone UTC, or by constructing a local date from the parsed year, month and day. For calendar arithmetic, never add a fixed 24 hours when you mean a local day, because daylight-saving days can be 23 or 25 hours long; copy the Date and use setDate(getDate() + days) for local calendar days or setUTCDate(getUTCDate() + days) for UTC date-only values. Validate invalid dates with Number.isNaN before formatting or comparing.",
          "تحلل اللغة نصوص ISO للتاريخ فقط كمنتصف ليل UTC. والتنسيق بقواعد المنطقة المحلية غرب UTC يحوّل تلك اللحظة إلى مساء اليوم السابق فيصبح التاريخ المعروض 14 يناير. وأصلح ذلك بتنسيق قيم التاريخ فقط بخيار timeZone UTC أو ببناء تاريخ محلي من السنة والشهر واليوم المحللة. ولحسابات التقويم لا تضف أبداً 24 ساعة ثابتة عندما تقصد يوماً محلياً لأن أيام التوقيت الصيفي قد تكون 23 أو 25 ساعة؛ انسخ كائن Date واستخدم setDate(getDate() + days) لأيام التقويم المحلية أو setUTCDate(getUTCDate() + days) لقيم UTC للتاريخ فقط. وتحقق من التواريخ غير الصالحة عبر Number.isNaN قبل التنسيق أو المقارنة.",
        ),
      },
    ],
    summary: [
      bi(
        "Date stores one absolute instant as milliseconds since the epoch; UTC getters and local getters describe that instant in different time zones.",
        "يخزّن Date لحظة مطلقة واحدة كعدد ملي ثوانٍ منذ الحقبة؛ وتصف دوال UTC والدوال المحلية تلك اللحظة في مناطق زمنية مختلفة.",
      ),
      bi(
        "Store instants as ISO UTC strings or epoch milliseconds, and format them at the display edge with Intl.DateTimeFormat using explicit locale, options and timeZone.",
        "خزّن اللحظات كنصوص ISO بتوقيت UTC أو كملي ثوانٍ من الحقبة ونسّقها عند حافة العرض عبر Intl.DateTimeFormat بلغة وخيارات ومنطقة زمنية صريحة.",
      ),
      bi(
        "Date-only ISO strings parse as UTC midnight; format them with timeZone UTC or construct local dates from parts, and watch for the one-day shift west of UTC.",
        "تُحلَّل نصوص ISO للتاريخ فقط كمنتصف ليل UTC؛ فنسّقها بخيار timeZone UTC أو ابنِ تواريخ محلية من الأجزاء واحترس من انزياح اليوم غرب UTC.",
      ),
      bi(
        "Validate dates with Number.isNaN, copy Dates before mutating and add calendar days with setDate or setUTCDate rather than fixed 24-hour milliseconds.",
        "تحقق من التواريخ عبر Number.isNaN وانسخ كائنات Date قبل التعديل وأضف أيام التقويم عبر setDate أو setUTCDate بدلاً من 24 ساعة ثابتة بالملي ثواني.",
      ),
    ],
    mastery: [
      bi(
        "I can parse ISO timestamps and distinguish UTC getters from device-local getters.",
        "أستطيع تحليل الطوابع الزمنية بصيغة ISO والتمييز بين دوال UTC والدوال المحلية للجهاز.",
      ),
      bi(
        "I can format one instant for multiple locales and time zones with Intl.DateTimeFormat options.",
        "أستطيع تنسيق لحظة واحدة لعدة لغات ومناطق زمنية بخيارات Intl.DateTimeFormat.",
      ),
      bi(
        "I can keep date-only birthdays stable by formatting them in UTC and adding calendar days safely.",
        "أستطيع إبقاء أعياد الميلاد المخزّنة كتاريخ فقط مستقرة بتنسيقها بتوقيت UTC وإضافة أيام التقويم بأمان.",
      ),
      bi(
        "I can detect invalid dates instead of letting Invalid Date reach the UI.",
        "أستطيع اكتشاف التواريخ غير الصالحة بدلاً من ترك Invalid Date يصل إلى الواجهة.",
      ),
    ],
  },
};
