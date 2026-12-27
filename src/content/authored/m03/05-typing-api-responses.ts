import { bi, type AuthoredLesson } from "../types";

export const apiResponsesLesson: AuthoredLesson = {
  id: "m03-l12",
  moduleId: "m03",
  demo: "tsApiResponses",
  cover: "tsApiResponses",
  qualityVerified: true,
  overview: {
    hook: bi(
      `An HTTP response arrives as text, not as the TypeScript interface you wrote. Typing API responses means two separate jobs: describing the success and error envelopes in types, and validating the actual JSON at runtime before any screen trusts it.`,
      `تصل استجابة HTTP كنص لا كواجهة TypeScript التي كتبتها. وتهيكل استجابات API مهمتان منفصلتان: وصف أغلفة النجاح والخطأ في الأنواع والتحقق من JSON الفعلي وقت التشغيل قبل أن تثق به أي شاشة.`,
    ),
    why: bi(
      `A generic fetch<T>(url): Promise<T> looks safe but promises a type the server never agreed to provide; the type argument is erased and no field is checked. A missing name, a null body or a 500 HTML page then crashes far from the request. Modelling ApiResponse<T> with success and error branches forces callers to handle failures, runtime guards convert unknown JSON into verified data, and mapping DTOs to domain models keeps snake_case transport details and string dates out of the UI.`,
      `تبدو الدالة العامة fetch<T>(url): Promise<T> آمنة لكنها تعد بنوع لم يوافق الخادم على تقديمه أبداً؛ فمعطى النوع يُمحى ولا يُفحص أي حقل. وعندها يسبب اسم مفقود أو جسم null أو صفحة HTML بخطأ 500 انهياراً بعيداً عن الطلب. وتُمثيل ApiResponse<T> بفرعي نجاح وخطأ يجبر المستدعين على معالجة الفشل وتحوّل حرّاس وقت التشغيل JSON غير المعروف إلى بيانات موثقة كما تُبقي خريطة DTO إلى نموذج المجال تفاصيل النقل بأسماء snake_case والتواريخ النصية خارج الواجهة.`,
    ),
    useCases: [
      {
        title: bi("Typed fetch clients and hooks", "عملاء fetch والخطافات المهيكلة"),
        detail: bi(
          "Return ApiResponse<User[]> or a Result so loading, success, empty and error states are explicit and checked by the compiler.",
          "أعد ApiResponse<User[]> أو Result لتصبح حالات التحميل والنجاح والفراغ والخطأ صريحة ويفحصها المترجم.",
        ),
      },
      {
        title: bi("Validating cached and offline payloads", "التحقق من الحمولات المخزنة وغير المتصلة"),
        detail: bi(
          "Data read from AsyncStorage, SQLite or a cache was JSON once; revalidate it at the boundary instead of casting it back to a domain type.",
          "البيانات المقروءة من AsyncStorage أو SQLite أو ذاكرة مؤقتة كانت JSON يوماً فتحقق منها عند الحد بدلاً من تحويلها مجدداً إلى نوع مجال.",
        ),
      },
      {
        title: bi("Mapping transport DTOs to domain models", "خريطة DTO النقل إلى نماذج المجال"),
        detail: bi(
          "Convert created_at strings to Date objects, cents to currency amounts and error bodies to typed codes before updating state.",
          "حوّل نصوص created_at إلى كائنات Date والسنتات إلى مبالغ عملة وأجسام الأخطاء إلى رموز مهيكلة قبل تحديث الحالة.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can narrow unknown values with typeof, Array.isArray, null checks and custom type predicates.",
        "تستطيع تضييق قيم unknown بـ typeof وArray.isArray وفحوص null ومحمولات أنواع مخصصة.",
      ),
      bi(
        "You can declare generic types such as Result<T, E> and discriminated unions with a literal tag.",
        "تستطيع إعلان أنواع عامة مثل Result<T, E> واتحادات مميّزة بوسم حرفي.",
      ),
    ],
    objectives: [
      bi(
        "Model success and failure responses with a generic ApiResponse<T> envelope and a Paginated<T> wrapper.",
        "انمذج استجابات النجاح والفشل بغلاف ApiResponse<T> عام وغلاف Paginated<T>.",
      ),
      bi(
        "Distinguish static response types from runtime validation and validate unknown JSON with type guards.",
        "ميّز أنواع الاستجابة الساكنة عن التحقق وقت التشغيل وتحقّق من JSON غير المعروف بحرّاس أنواع.",
      ),
      bi(
        "Map transport DTOs to domain models and return typed errors for HTTP, network, parse and shape failures.",
        "حوّل DTO النقل إلى نماذج مجال وأعد أخطاء مهيكلة لفشل HTTP والشبكة والتحليل والشكل.",
      ),
    ],
    outcomes: [
      bi(
        "You can write ApiResponse<T> with ok, status and data or error fields and narrow it before use.",
        "تستطيع كتابة ApiResponse<T> بحقول ok وstatus وdata أو error وتضييقه قبل الاستخدام.",
      ),
      bi(
        "You can write validateUsers(payload: unknown) that accepts valid payloads and reports exact field errors.",
        "تستطيع كتابة validateUsers(payload: unknown) التي تقبل الحمولات الصالحة وتبلغ عن أخطاء الحقول الدقيقة.",
      ),
      bi(
        "You can build a fetchUsers(fetcher) flow that maps 200, 404, invalid JSON and network failures into typed envelopes.",
        "تستطيع بناء تدفق fetchUsers(fetcher) يحوّل 200 و404 وJSON غير الصالح وأعطال الشبكة إلى أغلفة مهيكلة.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `TypeScript only checks the types you write, and HTTP payloads arrive at runtime with no type at all. A safe API layer therefore uses types to describe the expected contract and runtime guards to prove that each response actually satisfies it before the rest of the app sees it.`,
      `يفحص TypeScript الأنواع التي تكتبها فقط أما حمولات HTTP فتصل وقت التشغيل بلا أي نوع. لذا تستخدم طبقة API الآمنة الأنواع لوصف العقد المتوقع وحرّاس وقت التشغيل لإثبات أن كل استجابة تحققه فعلاً قبل أن يراها باقي التطبيق.`,
    ),
    sections: [
      {
        id: "static-vs-runtime",
        heading: bi("Static types vanish while network data keeps arriving", "الأنواع الساكنة تختفي بينما تستمر بيانات الشبكة في الوصول"),
        body: [
          bi(
            `A type annotation is a promise about a value, not a check performed on it. When you write const payload: unknown = await response.json(), TypeScript forces you to narrow payload before reading properties. If you instead write response.json() as User or call a generic get<User>(url), the compiler believes you without inspecting the bytes; a missing field, null body or HTML error page still reaches your code.`,
            `تعليق النوع وعد حول القيمة لا فحص يُجرى عليها. فعندما تكتب const payload: unknown = await response.json() يجبرك TypeScript على تضييق payload قبل قراءة الخصائص. أما إذا كتبت response.json() as User أو استدعيت الدالة العامة get<User>(url) فإن المترجم يصدقك دون فحص البايتات فيصل الحقل المفقود أو جسم null أو صفحة HTML الخطأ إلى كودك.`,
          ),
          bi(
            `The `+ "`lib.dom`" + ` types return Promise<any> from Response.json(), so an explicit unknown annotation at that line is the safest habit. Static typing still matters: it documents the shape you expect, powers autocomplete and catches mistakes after validation. Runtime validation answers a different question: does this particular payload from the server, cache or storage actually contain the fields with the right types? Keep both layers, and do not let a generic type parameter pretend it is a validator.`,
            `تعيد تعريفات `+ "`lib.dom`" + ` النوع Promise<any> من Response.json() لذا فإن تعليق unknown الصريح عند ذلك السطر هو العادة الأكثر أماناً. ويظل للهيكلة الساكنة دورها: فهي توثق الشكل المتوقع وتغذي الإكمال التلقائي وتكشف الأخطاء بعد التحقق. أما التحقق وقت التشغيل فيجيب سؤالاً مختلفاً: هل تحتوي هذه الحمولة تحديداً من الخادم أو الذاكرة المؤقتة أو التخزين الحقول فعلاً وبالأنواع الصحيحة؟ أبقِ الطبقتين ولا تدع معطى نوع عام يتظاهر بأنه مدقق.`,
          ),
        ],
        code: [
          {
            label: "Fetching a typed value only after validation",
            language: "ts",
            code: `interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}

async function fetchUser(id: number): Promise<User> {
  const response = await fetch("/api/users/" + id);
  if (!response.ok) throw new Error("HTTP " + response.status);
  const payload: unknown = await response.json();
  if (!isUser(payload)) throw new Error("Invalid user payload");
  return payload;
}

// After isUser(payload) returns true, TypeScript narrows payload to User.`,
          },
        ],
        terms: [
          {
            term: "Static type",
            definition: bi(
              "A compile-time description of values that is erased when JavaScript runs and performs no runtime checks.",
              "وصف وقت الترجمة للقيم يُمحى عند تشغيل JavaScript ولا يجري أي فحوص وقت التشغيل.",
            ),
          },
          {
            term: "Runtime validation",
            definition: bi(
              "Code that inspects an actual value at execution time, such as checking typeof and Array.isArray, before trusting it.",
              "كود يفحص قيمة فعلية وقت التنفيذ مثل فحص typeof وArray.isArray قبل الثقة بها.",
            ),
          },
          {
            term: "Boundary",
            definition: bi(
              "The edge of the app where untrusted data enters, such as a network response, storage read or JSON.parse call.",
              "حد التطبيق الذي تدخله البيانات غير الموثوقة مثل استجابة شبكة أو قراءة تخزين أو استدعاء JSON.parse.",
            ),
          },
        ],
      },
      {
        id: "response-envelopes",
        heading: bi("Modelling envelopes with ApiResponse<T> and Paginated<T>", "نمذجة الأغلفة بـ ApiResponse<T> وPaginated<T>"),
        body: [
          bi(
            `An envelope is a small wrapper type around every response. ApiResponse<T> has an ok branch containing status and data: T, and an error branch containing status and a typed error with a code and a human message. Because ok is a literal boolean, checking if (response.ok) narrows the union and the compiler prevents reading data on an error or error on a success. The same pattern works for list responses through Paginated<T>, which carries items: T[], page and totalPages.`,
            `الغلاف نوع صغير يحيط بكل استجابة. فـ ApiResponse<T> يملك فرع ok يحتوي status وdata: T وفرع خطأ يحتوي status وخطأً مهيكلاً برمز ورسالة مقروءة. ولأن ok قيمة منطقية حرفية فإن فحص if (response.ok) يضيّق الاتحاد ويمنع المترجم قراءة data من خطأ أو error من نجاح. ويعمل النمط نفسه لاستجابات القوائم عبر Paginated<T> الذي يحمل items: T[] وpage وtotalPages.`,
          ),
          bi(
            `Envelopes are more expressive than a bare array because every consumer must acknowledge failure. okResponse and errorResponse helpers keep construction consistent and let error codes stay a closed union such as NOT_FOUND, SERVER_ERROR, INVALID_RESPONSE and NETWORK_ERROR. You may also throw for exceptional cases, but a typed envelope is usually easier to render and test: status 404 becomes a value the UI can branch on instead of an exception that skips cleanup.`,
            `تكون الأغلفة أكثر تعبيراً من مصفوفة مجردة لأن على كل مستهلك الإقرار بالفشل. وتُبقي الدالتان المساعدتان okResponse وerrorResponse الإنشاء متسقاً وتتيح لرموز الخطأ البقاء اتحاداً مغلقاً مثل NOT_FOUND وSERVER_ERROR وINVALID_RESPONSE وNETWORK_ERROR. ويمكنك أيضاً الرمي في الحالات الاستثنائية لكن الغلاف المهيكل عادةً أسهل في العرض والاختبار: فالحالة 404 تصبح قيمة تتفرع عليها الواجهة بدلاً من استثناء يتجاوز التنظيف.`,
          ),
        ],
        code: [
          {
            label: "Typed response envelopes",
            language: "ts",
            code: `type ErrorCode =
  | "NOT_FOUND"
  | "SERVER_ERROR"
  | "INVALID_RESPONSE"
  | "NETWORK_ERROR";

type ApiError = { code: ErrorCode; message: string };

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: ApiError };

interface User {
  id: number;
  name: string;
}

function okResponse<T>(data: T, status = 200): ApiResponse<T> {
  return { ok: true, status, data };
}

function errorResponse<T = never>(status: number, code: ErrorCode, message: string): ApiResponse<T> {
  return { ok: false, status, error: { code, message } };
}

function describeUser(response: ApiResponse<User>): string {
  if (response.ok) return "Loaded " + response.data.name + " (HTTP " + response.status + ")";
  return "Failed " + response.status + " " + response.error.code + ": " + response.error.message;
}

const loaded = okResponse({ id: 1, name: "Alex" });
const missing = errorResponse<User>(404, "NOT_FOUND", "User not found");

console.log(describeUser(loaded)); // Loaded Alex (HTTP 200)
console.log(describeUser(missing)); // Failed 404 NOT_FOUND: User not found`,
          },
        ],
        terms: [
          {
            term: "Response envelope",
            definition: bi(
              "A wrapper type that carries success data or structured error information for every API call.",
              "نوع غلاف يحمل بيانات النجاح أو معلومات خطأ مهيكلة لكل استدعاء API.",
            ),
          },
          {
            term: "DTO",
            definition: bi(
              "A data transfer object whose shape mirrors the transport payload, such as snake_case fields and string dates.",
              "كائن نقل بيانات يحاكي شكله حمولة النقل مثل حقول snake_case والتواريخ النصية.",
            ),
          },
          {
            term: "Paginated<T>",
            definition: bi(
              "A generic list envelope with items: T[], page and totalPages so paging metadata travels with the records.",
              "غلاف قائمة عام فيه items: T[] وpage وtotalPages لتنتقل بيانات التصفح مع السجلات.",
            ),
          },
        ],
      },
      {
        id: "runtime-guards",
        heading: bi("Validating unknown payloads with runtime guards", "التحقق من الحمولات غير المعروفة بحرّاس وقت التشغيل"),
        body: [
          bi(
            `Validation starts by rejecting values that are not plain objects: typeof payload !== "object", payload === null and Array.isArray(payload) must all be handled before reading any key. A small isRecord helper captures that check. Then each required field is tested with typeof: numbers for ids, strings for names, booleans for flags, Array.isArray for lists. For arrays, loop through every row so a single malformed item is reported with its index instead of being silently accepted.`,
            `يبدأ التحقق برفض القيم التي ليست كائنات عادية: فيجب التعامل مع typeof payload !== "object" وpayload === null وArray.isArray(payload) قبل قراءة أي مفتاح. وتلتقط دالة isRecord الصغيرة هذا الفحص. ثم يُختبر كل حقل مطلوب بـ typeof: أعداد للمعرفات ونصوص للأسماء وقيم منطقية للأعلام وArray.isArray للقوائم. وللمصفوفات مرّ على كل صف ليُبلَّغ عن أي عنصر تالف برقمه بدلاً من قبوله بصمت.`,
          ),
          bi(
            `A validator should return structured errors rather than throwing on every field, because forms and UI states need to display all problems at once. Validation<T> with ok and errors, or ApiResponse<T> with an INVALID_RESPONSE code, both work. Only after every field passes should the function return the typed data. Remember that guards are ordinary runtime code: keep them honest and complete, and reuse them in tests so malformed payloads such as null, arrays, missing keys and wrong primitive types are always covered.`,
            `ينبغي أن تعيد المدققات أخطاءً مهيكلة بدلاً من الرمي عند كل حقل لأن النماذج وحالات الواجهة تحتاج عرض كل المشكلات معاً. فـ Validation<T> بحقلي ok وerrors أو ApiResponse<T> برمز INVALID_RESPONSE كلاهما يصلح. ولا تُعد الدالة البيانات المهيكلة إلا بعد نجاح كل الحقول. وتذكّر أن الحرّاس كود عادي وقت التشغيل: أبقهم صادقين وشاملين وأعد استخدامهم في الاختبارات لتغطية الحمولات التالفة مثل null والمصفوفات والمفاتيح المفقودة والأنواع الأولية الخاطئة دائماً.`,
          ),
        ],
        code: [
          {
            label: "validateUsers: a runtime guard with detailed errors",
            language: "ts",
            code: `interface UserDto {
  id: number;
  name: string;
}

type Validation<T> =
  | { ok: true; data: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateUsers(payload: unknown): Validation<UserDto[]> {
  if (!isRecord(payload)) return { ok: false, errors: ["payload must be an object"] };
  const rows = payload.users;
  if (!Array.isArray(rows)) return { ok: false, errors: ["users must be an array"] };
  const errors: string[] = [];
  const users: UserDto[] = [];
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      errors.push("users[" + index + "] must be an object");
      return;
    }
    if (typeof row.id !== "number") errors.push("users[" + index + "].id must be a number");
    if (typeof row.name !== "string") errors.push("users[" + index + "].name must be a string");
    if (typeof row.id === "number" && typeof row.name === "string") {
      users.push({ id: row.id, name: row.name });
    }
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, data: users };
}

const valid: unknown = JSON.parse('{"users":[{"id":1,"name":"Alex"},{"id":2,"name":"Sara"}]}');
const missingName: unknown = JSON.parse('{"users":[{"id":1}]}');
const nullBody: unknown = JSON.parse("null");

const validResult = validateUsers(valid);
const missingResult = validateUsers(missingName);
const nullResult = validateUsers(nullBody);

console.log(validResult.ok ? validResult.data.map((user) => user.name).join(", ") : validResult.errors.join("; "));
// Alex, Sara
console.log(missingResult.ok ? "valid" : missingResult.errors.join("; "));
// users[0].name must be a string
console.log(nullResult.ok ? "valid" : nullResult.errors.join("; "));
// payload must be an object`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Casts do not validate anything", "التحويلات لا تتحقق من أي شيء"),
          body: bi(
            "Writing payload as User[] or using a generic parse<T> only silences the compiler. Every external value must pass a runtime guard before the typed code reads its properties.",
            "كتابة payload as User[] أو استخدام تحليل عام parse<T> تُسكت المترجم فقط. ويجب أن تمر كل قيمة خارجية بحارس وقت تشغيل قبل أن يقرأ الكود المهيكل خصائصها.",
          ),
        },
      },
      {
        id: "dtos-and-fetching",
        heading: bi("DTOs, domain models and a typed fetch flow", "كائنات النقل ونماذج المجال وتدفق fetch المهيكل"),
        body: [
          bi(
            `Transport DTOs often differ from the models your screens use. An API might send created_at as an ISO string, total_cents as an integer and status as a plain string. Define a UserDto or OrderDto that describes exactly what travels over the wire, validate it, then map it to a domain model with createdAt: Date, total: number and a narrowed status union. This keeps formatting and business rules in one place and prevents string dates from leaking into date methods.`,
            `تختلف كائنات نقل البيانات غالباً عن النماذج التي تستخدمها الشاشات. فقد يرسل API الحقل created_at كنص ISO وtotal_cents كعدد صحيح وstatus كنص عادي. عرّف UserDto أو OrderDto يصف بالضبط ما ينتقل عبر الشبكة وتحقّق منه ثم حوّله إلى نموذج مجال فيه createdAt: Date وtotal: number وstatus كاتحاد مضيّق. ويُبقي ذلك التنسيق وقواعد العمل في مكان واحد ويمنع تسرب التواريخ النصية إلى دوال التاريخ.`,
          ),
          bi(
            `A typed fetch flow separates transport errors from shape errors. Reject network failures in catch, check response.ok before reading the body and map 404 or 5xx to typed codes with the HTTP status. Parsing the body can fail even on a 200 response, so wrap response.json() in try/catch and return INVALID_RESPONSE. Finally run the validator: only a valid payload becomes ok data; a malformed one becomes a typed error with an exact reason. Injecting a small fetcher function also makes the flow testable offline without a real server.`,
            `يفصل تدفق fetch المهيكل أخطاء النقل عن أخطاء الشكل. ارفض أعطال الشبكة في catch وافحص response.ok قبل قراءة الجسم وحوّل 404 أو 5xx إلى رموز مهيكلة مع حالة HTTP. وقد يفشل تحليل الجسم حتى في استجابة 200 لذا لفّ response.json() في try/catch وأعد INVALID_RESPONSE. وأخيراً شغّل المدقق: فلا تصبح الحمولة الصالحة فقط بيانات ok بينما تصبح التالفة خطأً مهيكلاً بسببه الدقيق. كما أن تمرير دالة fetcher صغيرة يجعل التدفق قابلاً للاختبار دون اتصال ودون خادم حقيقي.`,
          ),
        ],
        code: [
          {
            label: "Mapping DTOs to domain models",
            language: "ts",
            code: `interface UserDto {
  id: number;
  name: string;
  created_at: string;
}

interface User {
  id: number;
  name: string;
  createdAt: Date;
}

function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    name: dto.name,
    createdAt: new Date(dto.created_at),
  };
}

function formatUser(user: User): string {
  return user.name + " joined " + user.createdAt.toISOString().slice(0, 10);
}

const dto: UserDto = { id: 1, name: "Alex", created_at: "2026-01-15T09:00:00Z" };
const user: User = toUser(dto);

console.log(formatUser(user)); // Alex joined 2026-01-15

// Invalid without mapping — TS2322: Type 'string' is not assignable to type 'Date'.
// const broken: User = dto;

type TransportResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

type Fetcher = (url: string) => Promise<TransportResponse>;

async function fetchJson(fetcher: Fetcher, url: string): Promise<unknown> {
  const response = await fetcher(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}`,
          },
        ],
        terms: [
          {
            term: "Domain model",
            definition: bi(
              "The typed shape the app uses internally, with parsed dates and business-friendly field names.",
              "الشكل المهيكل الذي يستخدمه التطبيق داخلياً بتواريخ محللة وأسماء حقول مناسبة للعمل.",
            ),
          },
          {
            term: "Mapper",
            definition: bi(
              "A small function such as toUser(dto) that converts a validated transport DTO into a domain model.",
              "دالة صغيرة مثل toUser(dto) تحوّل DTO نقل موثقاً إلى نموذج مجال.",
            ),
          },
          {
            term: "Fetcher injection",
            definition: bi(
              "Passing the transport function as a parameter so tests can supply deterministic fake responses offline.",
              "تمرير دالة النقل كمعطى لتستطيع الاختبارات تقديم استجابات وهمية حتمية دون اتصال.",
            ),
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("Customs inspection at the border", "تفتيش الجمارك عند الحدود"),
      body: bi(
        `A network response is cargo arriving at a border. The TypeScript interface is only the label on the manifest; nobody at the border checks the boxes because the label says User. Runtime validation is the customs officer who opens each crate, checks that ids are numbers and names are strings, and writes a rejection slip with the exact problem. Only accepted cargo gets unpacked into domain models for the city inside. ApiResponse<T> is the standard receipt that says whether the shipment arrived intact or was refused.`,
        `استجابة الشبكة حمولة تصل إلى الحدود. وواجهة TypeScript مجرد ملصق على البيان ولا يفحص أحد عند الحدوة الصناديق لأن الملصق يقول User. أما التحقق وقت التشغيل فهو موظف الجمارك الذي يفتح كل صندوق ويتأكد أن المعرفات أعداد والأسماء نصوص ويكتب ورقة رفض بالمشكلة الدقيقة. ولا تُفرَّغ إلا الحمولة المقبولة إلى نماذج مجال للمدينة بالداخل. وApiResponse<T> هو الإيصال القياسي الذي يوضح هل وصلت الشحنة سليمة أم رُفضت.`,
      ),
    },
    check: {
      prompt: bi(
        "What does this generic helper guarantee about the server response at runtime?",
        "ما الذي تضمنه هذه الدالة العامة حول استجابة الخادم وقت التشغيل؟",
      ),
      code: {
        label: "TypeScript (strict)",
        language: "ts",
        code: `async function get<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return (await response.json()) as T;
}`,
      },
      options: [
        {
          text: bi(
            "Nothing. The payload is only asserted to be T and is never inspected at runtime.",
            "لا شيء. الحمولة تُؤكَّد فقط كـ T ولا تُفحص أبداً وقت التشغيل.",
          ),
          correct: true,
          feedback: bi(
            "Correct. Type arguments are erased, so get<User[]> can resolve with data that has no User fields.",
            "صحيح. تُمحى معطيات النوع لذا قد تحل get<User[]> ببيانات لا تحمل حقول User.",
          ),
        },
        {
          text: bi(
            "It guarantees the server returned JSON that matches T or rejects with a TypeError.",
            "تضمن أن الخادم أعاد JSON يطابق T أو ترفض بخطأ TypeError.",
          ),
          feedback: bi(
            "Incorrect. JSON.parse and json() do not know T, so no shape error is raised for a mismatched payload.",
            "غير صحيح. لا تعرف JSON.parse ولا json() النوع T لذا لا يُرفع خطأ شكل لحمولة غير متطابقة.",
          ),
        },
        {
          text: bi(
            "It automatically checks HTTP status codes and throws for 404 responses.",
            "تتحقق تلقائياً من رموز حالة HTTP وترمي خطأً لاستجابات 404.",
          ),
          feedback: bi(
            "Incorrect. This helper never reads response.ok or response.status, so a 404 body is returned like a success.",
            "غير صحيح. لا تقرأ هذه الدالة response.ok ولا response.status لذا يُعاد جسم 404 كأنه نجاح.",
          ),
        },
        {
          text: bi(
            "It validates every property listed in T using reflection before returning.",
            "تتحقق من كل خاصية مذكورة في T بالانعكاس قبل الإعادة.",
          ),
          feedback: bi(
            "Incorrect. TypeScript types do not exist at runtime and there is no reflection over T to inspect.",
            "غير صحيح. لا توجد أنواع TypeScript وقت التشغيل ولا يوجد انعكاس على T لفحصه.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the API response lab on the right to compare a blind cast with a runtime guard and to map error statuses into envelopes. Then build the four files below in Command Prompt and verify each one with npx tsc --noEmit --strict and node.",
      "استخدم مختبر استجابات API على اليمين لمقارنة التحويل الأعمى بحارس وقت التشغيل ولتحويل حالات الخطأ إلى أغلفة. ثم ابنِ الملفات الأربعة أدناه في Command Prompt وتحقّق من كلاً منها بـ npx tsc --noEmit --strict وnode.",
    ),
    steps: [
      {
        id: "envelope-step",
        title: bi("Define ApiResponse<T> and Paginated<T> envelopes", "عرّف غلافي ApiResponse<T> وPaginated<T>"),
        goal: bi(
          "Create generic success and error helpers plus a paginated list wrapper, then narrow envelopes by checking ok.",
          "أنشئ دالتين عامتين للنجاح والخطأ وغلاف قائمة مرقمة ثم ضيّق الأغلفة بفحص ok.",
        ),
        explanation: [
          bi(
            "Create envelope.ts with ErrorCode, ApiError, ApiResponse<T>, okResponse, errorResponse and Paginated<T>. Add a small summary function that checks response.ok. Print one success envelope and one 404 error envelope, run tsc and node, then add a wrong data type to confirm TS2322.",
            "أنشئ envelope.ts فيه ErrorCode وApiError وApiResponse<T> وokResponse وerrorResponse وPaginated<T>. وأضف دالة تلخيص صغيرة تفحص response.ok. واطبع غلاف نجاح وغلاف خطأ 404 وشغّل tsc وnode ثم أضف نوع بيانات خاطئاً لتأكيد TS2322.",
          ),
        ],
        code: [
          {
            label: "envelope.ts",
            language: "ts",
            code: `type ErrorCode = "NOT_FOUND" | "SERVER_ERROR" | "INVALID_RESPONSE" | "NETWORK_ERROR";

type ApiError = { code: ErrorCode; message: string };

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: ApiError };

interface Paginated<T> {
  items: T[];
  page: number;
  totalPages: number;
}

interface UserDto {
  id: number;
  name: string;
}

function okResponse<T>(data: T, status = 200): ApiResponse<T> {
  return { ok: true, status, data };
}

function errorResponse<T = never>(status: number, code: ErrorCode, message: string): ApiResponse<T> {
  return { ok: false, status, error: { code, message } };
}

function envelopeStatus<T>(response: ApiResponse<T>): string {
  return response.ok ? "ok " + response.status : "error " + response.status + " " + response.error.code;
}

const page: Paginated<UserDto> = {
  items: [{ id: 1, name: "Alex" }],
  page: 1,
  totalPages: 3,
};

const ok = okResponse(page);
const notFound = errorResponse<Paginated<UserDto>>(404, "NOT_FOUND", "Page not found");

console.log(envelopeStatus(ok)); // ok 200
console.log(envelopeStatus(notFound)); // error 404 NOT_FOUND

// Invalid data type for the envelope — TS2322:
// const bad: ApiResponse<Paginated<UserDto>> = okResponse("not a page");`,
          },
        ],
        expected: bi(
          "Strict checking passes and node prints ok 200 then error 404 NOT_FOUND. Uncommenting the bad assignment produces TS2322 because a string is not a Paginated<UserDto>.",
          "يمر الفحص الصارم ويطبع node القيمة ok 200 ثم error 404 NOT_FOUND. وإزالة التعليق عن الإسناد الخاطئ تنتج TS2322 لأن النص ليس Paginated<UserDto>.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict envelope.ts and node envelope.ts. Then uncomment the bad assignment and confirm the compiler names the missing page fields.",
          "شغّل npx tsc --noEmit --strict envelope.ts وnode envelope.ts ثم أزل التعليق عن الإسناد الخاطئ وتأكد من أن المترجم يذكر حقول الصفحة المفقودة.",
        ),
      },
      {
        id: "validate-step",
        title: bi("Validate unknown JSON at the boundary", "تحقّق من JSON غير المعروف عند الحد"),
        goal: bi(
          "Write validateUsers(payload: unknown) and test valid, missing-name, null and non-object payloads.",
          "اكتب validateUsers(payload: unknown) واختبر الحمولات الصالحة والناقصة الاسم وnull وغير الكائنية.",
        ),
        explanation: [
          bi(
            "Create validate.ts with UserDto, Validation<T>, isRecord and validateUsers. Parse four JSON strings into unknown constants: valid users, a user missing name, null and an array. Print each result and confirm the error strings name the exact field and index. Try reading payload.users without isRecord first to see the compiler error.",
            "أنشئ validate.ts فيه UserDto وValidation<T> وisRecord وvalidateUsers. وحلّل أربعة نصوص JSON إلى ثوابت unknown: مستخدمون صالحون ومستخدم بلا اسم وnull ومصفوفة. واطبع كل نتيجة وتأكد من أن نصوص الخطأ تسمي الحقل والرقم الدقيقين. وجرّب قراءة payload.users دون isRecord أولاً لترى خطأ المترجم.",
          ),
        ],
        code: [
          {
            label: "validate.ts",
            language: "ts",
            code: `interface UserDto {
  id: number;
  name: string;
}

type Validation<T> =
  | { ok: true; data: T }
  | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateUsers(payload: unknown): Validation<UserDto[]> {
  if (!isRecord(payload)) return { ok: false, errors: ["payload must be a non-null object"] };
  const rows = payload.users;
  if (!Array.isArray(rows)) return { ok: false, errors: ["users must be an array"] };
  const errors: string[] = [];
  const users: UserDto[] = [];
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      errors.push("users[" + index + "] must be an object");
      return;
    }
    if (typeof row.id !== "number") errors.push("users[" + index + "].id must be a number");
    if (typeof row.name !== "string") errors.push("users[" + index + "].name must be a string");
    if (typeof row.id === "number" && typeof row.name === "string") {
      users.push({ id: row.id, name: row.name });
    }
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, data: users };
}

function parseUsers(raw: string): Validation<UserDto[]> {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ["body is not valid JSON"] };
  }
  return validateUsers(payload);
}

function report(raw: string): string {
  const result = parseUsers(raw);
  return result.ok ? "valid: " + result.data.map((user) => user.name).join(", ") : "invalid: " + result.errors.join("; ");
}

console.log(report('{"users":[{"id":1,"name":"Alex"},{"id":2,"name":"Sara"}]}'));
// valid: Alex, Sara
console.log(report('{"users":[{"id":1}]}'));
// invalid: users[0].name must be a string
console.log(report("null"));
// invalid: payload must be a non-null object
console.log(report("[]"));
// invalid: payload must be a non-null object
console.log(report("{}"));
// invalid: users must be an array
console.log(report("{broken"));
// invalid: body is not valid JSON`,
          },
        ],
        expected: bi(
          "The strict compile passes and node prints valid: Alex, Sara followed by the five invalid lines: missing string name, non-null object for null and array, users must be an array and body is not valid JSON.",
          "يمر التصريف الصارم ويطبع node السطر valid: Alex, Sara ثم الأسطر الخمسة غير الصالحة: اسم النص المفقود والكائن غير null لـ null والمصفوفة وusers must be an array وbody is not valid JSON.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict validate.ts and node validate.ts. Then change const rows = payload.users to run before the isRecord check and confirm TS2339 blocks property access on unknown.",
          "شغّل npx tsc --noEmit --strict validate.ts وnode validate.ts ثم انقل قراءة payload.users قبل فحص isRecord وتأكد من أن TS2339 يمنع الوصول للخاصية على unknown.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "TS18046: 'payload' is of type 'unknown'.",
              "الخطأ TS18046: النوع 'payload' هو 'unknown'.",
            ),
            fix: bi(
              "Narrow payload with isRecord or an Array.isArray check before reading payload.users. Do not cast to any.",
              "ضيّق payload بـ isRecord أو فحص Array.isArray قبل قراءة payload.users ولا تحوّله إلى any.",
            ),
          },
        ],
      },
      {
        id: "client-step",
        title: bi("Build a typed fetch flow with a fake transport", "ابنِ تدفق fetch مهيكلاً بناقل وهمي"),
        goal: bi(
          "Create fetchUsers(fetcher) that maps valid data, 404, invalid JSON, invalid shape and network errors into ApiResponse envelopes.",
          "أنشئ fetchUsers(fetcher) تحوّل البيانات الصالحة و404 وJSON غير الصالح والشكل غير الصالح وأخطاء الشبكة إلى أغلفة ApiResponse.",
        ),
        explanation: [
          bi(
            "Create client.ts with TransportResponse and Fetcher types. Implement fetchUsers: catch network errors, check response.ok before reading JSON, wrap response.json() in try/catch, validate the payload and return okResponse or errorResponse with typed codes. Write a fake fetcher backed by a Record of responses and print all five outcomes from main().",
            "أنشئ client.ts فيه نوعا TransportResponse وFetcher. ونفّذ fetchUsers: التقط أخطاء الشبكة وافحص response.ok قبل قراءة JSON ولفّ response.json() في try/catch وتحقّق من الحمولة وأعد okResponse أو errorResponse برموز مهيكلة. واكتب fetcher وهمياً مدعوماً بسجل استجابات واطبع النتائج الخمس من main().",
          ),
        ],
        code: [
          {
            label: "client.ts",
            language: "ts",
            code: `type ErrorCode = "NOT_FOUND" | "SERVER_ERROR" | "INVALID_RESPONSE" | "NETWORK_ERROR";

type ApiError = { code: ErrorCode; message: string };

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: ApiError };

interface UserDto {
  id: number;
  name: string;
}

type Validation<T> =
  | { ok: true; data: T }
  | { ok: false; errors: string[] };

type TransportResponse = {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
};

type Fetcher = (url: string) => Promise<TransportResponse>;

function okResponse<T>(data: T, status = 200): ApiResponse<T> {
  return { ok: true, status, data };
}

function errorResponse<T = never>(status: number, code: ErrorCode, message: string): ApiResponse<T> {
  return { ok: false, status, error: { code, message } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateUsers(payload: unknown): Validation<UserDto[]> {
  if (!isRecord(payload)) return { ok: false, errors: ["payload must be an object"] };
  const rows = payload.users;
  if (!Array.isArray(rows)) return { ok: false, errors: ["users must be an array"] };
  const errors: string[] = [];
  const users: UserDto[] = [];
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      errors.push("users[" + index + "] must be an object");
      return;
    }
    if (typeof row.id !== "number") errors.push("users[" + index + "].id must be a number");
    if (typeof row.name !== "string") errors.push("users[" + index + "].name must be a string");
    if (typeof row.id === "number" && typeof row.name === "string") {
      users.push({ id: row.id, name: row.name });
    }
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, data: users };
}

async function fetchUsers(fetcher: Fetcher, url: string): Promise<ApiResponse<UserDto[]>> {
  let response: TransportResponse;
  try {
    response = await fetcher(url);
  } catch {
    return errorResponse<UserDto[]>(0, "NETWORK_ERROR", "Network request failed");
  }
  if (!response.ok) {
    const code: ErrorCode = response.status === 404 ? "NOT_FOUND" : "SERVER_ERROR";
    const message = response.status === 404 ? "Users endpoint not found" : "Server replied " + response.status;
    return errorResponse<UserDto[]>(response.status, code, message);
  }
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return errorResponse<UserDto[]>(502, "INVALID_RESPONSE", "Body is not valid JSON");
  }
  const result = validateUsers(payload);
  if (!result.ok) {
    return errorResponse<UserDto[]>(422, "INVALID_RESPONSE", result.errors.join("; "));
  }
  return okResponse(result.data);
}

const routes: Record<string, TransportResponse> = {
  "/valid": {
    ok: true,
    status: 200,
    json: async () => ({ users: [{ id: 1, name: "Alex" }, { id: 2, name: "Sara" }] }),
  },
  "/invalid": { ok: true, status: 200, json: async () => ({ users: [{ id: 1 }] }) },
  "/missing": { ok: false, status: 404, json: async () => ({}) },
  "/broken": {
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError("Bad JSON");
    },
  },
};

const fakeFetcher: Fetcher = async (url) => {
  if (url === "/offline") throw new Error("offline");
  return routes[url];
};

function summarize(result: ApiResponse<UserDto[]>): string {
  if (result.ok) return "ok " + result.status + ": " + result.data.map((user) => user.name).join(", ");
  return result.status + " " + result.error.code + ": " + result.error.message;
}

async function main(): Promise<void> {
  console.log(summarize(await fetchUsers(fakeFetcher, "/valid"))); // ok 200: Alex, Sara
  console.log(summarize(await fetchUsers(fakeFetcher, "/invalid"))); // 422 INVALID_RESPONSE: users[0].name must be a string
  console.log(summarize(await fetchUsers(fakeFetcher, "/missing"))); // 404 NOT_FOUND: Users endpoint not found
  console.log(summarize(await fetchUsers(fakeFetcher, "/broken"))); // 502 INVALID_RESPONSE: Body is not valid JSON
  console.log(summarize(await fetchUsers(fakeFetcher, "/offline"))); // 0 NETWORK_ERROR: Network request failed
}

void main();`,
          },
        ],
        expected: bi(
          "The strict check passes and node prints five lines: ok 200: Alex, Sara; 422 INVALID_RESPONSE with users[0].name must be a string; 404 NOT_FOUND: Users endpoint not found; 502 INVALID_RESPONSE: Body is not valid JSON; and 0 NETWORK_ERROR: Network request failed.",
          "يمر الفحص الصارم ويطبع node خمسة أسطر: ok 200: Alex, Sara و422 INVALID_RESPONSE مع users[0].name must be a string و404 NOT_FOUND: Users endpoint not found و502 INVALID_RESPONSE: Body is not valid JSON و0 NETWORK_ERROR: Network request failed.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict client.ts and node client.ts. Then change /valid to return null and confirm the validator returns a 422 INVALID_RESPONSE envelope instead of throwing.",
          "شغّل npx tsc --noEmit --strict client.ts وnode client.ts ثم غيّر /valid ليعيد null وتأكد من أن المدقق يعيد غلاف 422 INVALID_RESPONSE بدلاً من الرمي.",
        ),
      },
      {
        id: "domain-step",
        title: bi("Map a DTO into a domain model", "حوّل DTO إلى نموذج مجال"),
        goal: bi(
          "Convert created_at into a Date, map success data generically and reject assigning a raw DTO to a domain model.",
          "حوّل created_at إلى Date واربط بيانات النجاح بصورة عامة وارفض إسناد DTO الخام إلى نموذج مجال.",
        ),
        explanation: [
          bi(
            "Create domain.ts with UserDto (created_at: string), User (createdAt: Date), toUser and mapData<T, U>. Build an ok response from a DTO, map it to a User envelope and print the formatted join date. Run tsc and node, then uncomment const broken: User = dto and confirm TS2322 shows that the DTO is not a domain model.",
            "أنشئ domain.ts فيه UserDto بحقل created_at: string وUser بحقل createdAt: Date وtoUser وmapData<T, U>. وابنِ استجابة ok من DTO واربطها بغلاف User واطبع تاريخ الانضمام منسقاً. وشغّل tsc وnode ثم أزل التعليق عن const broken: User = dto وتأكد من أن TS2322 يبيّن أن DTO ليس نموذج مجال.",
          ),
        ],
        code: [
          {
            label: "domain.ts",
            language: "ts",
            code: `type ApiError = { code: string; message: string };

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: ApiError };

interface UserDto {
  id: number;
  name: string;
  created_at: string;
}

interface User {
  id: number;
  name: string;
  createdAt: Date;
}

function okResponse<T>(data: T, status = 200): ApiResponse<T> {
  return { ok: true, status, data };
}

function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    name: dto.name,
    createdAt: new Date(dto.created_at),
  };
}

function mapData<T, U>(response: ApiResponse<T>, map: (data: T) => U): ApiResponse<U> {
  return response.ok
    ? { ok: true, status: response.status, data: map(response.data) }
    : response;
}

const dto: UserDto = { id: 1, name: "Alex", created_at: "2026-01-15T09:00:00Z" };
const mapped = mapData(okResponse(dto), toUser);

if (mapped.ok) {
  console.log(mapped.data.name + " joined " + mapped.data.createdAt.toISOString().slice(0, 10));
  // Alex joined 2026-01-15
} else {
  console.log(mapped.error.message);
}

// Invalid without mapping — TS2322 because created_at is not createdAt and string is not Date:
// const broken: User = dto;`,
          },
        ],
        expected: bi(
          "Strict checking passes and node prints Alex joined 2026-01-15. Uncommenting the broken assignment produces TS2322 because the DTO shape does not match User.",
          "يمر الفحص الصارم ويطبع node القيمة Alex joined 2026-01-15. وإزالة التعليق عن الإسناد المعطوب تنتج TS2322 لأن شكل DTO لا يطابق User.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict domain.ts and node domain.ts. Then uncomment const broken: User = dto and read the missing createdAt property in the error.",
          "شغّل npx tsc --noEmit --strict domain.ts وnode domain.ts ثم أزل التعليق عن const broken: User = dto واقرأ خاصية createdAt المفقودة في الخطأ.",
        ),
      },
    ],
    finalResult: bi(
      "You can model typed API envelopes, validate unknown JSON with honest runtime guards, map HTTP failures to structured error codes and convert validated DTOs into domain models before any screen uses them.",
      "تستطيع نمذجة أغلفة API مهيكلة والتحقق من JSON غير المعروف بحرّاس وقت تشغيل صادقة وربط أخطاء HTTP برموز خطأ مهيكلة وتحويل DTO الموثقة إلى نماذج مجال قبل أن تستخدمها أي شاشة.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These mistakes either let an unchecked cast stand in for validation or keep transport concerns mixed into UI code.",
      "تسمح هذه الأخطاء إما لتحويل غير مفحوص بأن يقوم مقام التحقق أو تُبقي هموم النقل مختلطة بكود الواجهة.",
    ),
    items: [
      {
        id: "generic-fetch-lie",
        title: bi("Letting a generic fetch<T> promise an unchecked type", "ترك fetch<T> العامة تعد بنوع غير مفحوص"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface User {
  id: number;
  name: string;
}

async function get<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return (await response.json()) as T;
}

async function loadFirstUser(): Promise<string> {
  const users = await get<User[]>("/api/users");
  return users[0].name.toUpperCase();
}

// Compiles. If loadFirstUser runs and the server returns { "error": "down" },
// users[0] is undefined: TypeError: Cannot read properties of undefined (reading 'name').`,
        },
        why: bi(
          "The generic type parameter T is chosen by the caller and erased at runtime. get<User[]> never checks response.ok, never validates the body and never verifies that the array contains User objects. One error payload from the server becomes a crash deep inside the UI.",
          "يختار المستدعي معطى النوع العام T ويُمحى وقت التشغيل. فلا تفحص get<User[]> أبداً response.ok ولا تتحقق من الجسم ولا تؤكد أن المصفوفة تحتوي كائنات User. وتتحول حمولة خطأ واحدة من الخادم إلى انهيار عميق داخل الواجهة.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'name')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}

async function getPayload(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

async function loadFirstUser(): Promise<string> {
  const payload = await getPayload("/api/users");
  if (Array.isArray(payload) && isUser(payload[0])) {
    return payload[0].name.toUpperCase();
  }
  throw new Error("Invalid users payload");
}

// loadFirstUser returns a label only after response.ok and a runtime isUser check.`,
        },
        fixExplanation: bi(
          "Return unknown from the transport helper, check response.ok and validate the specific shape you need before using fields. A generic signature can wrap the result afterward, not replace validation.",
          "أعد unknown من دالة النقل وافحص response.ok وتحقّق من الشكل المحدد الذي تحتاجه قبل استخدام الحقول. ويمكن للتوقيع العام أن يلف النتيجة لاحقاً لا أن يستبدل التحقق.",
        ),
      },
      {
        id: "ignored-http-status",
        title: bi("Parsing the body before checking response.ok", "تحليل الجسم قبل فحص response.ok"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface User {
  id: number;
  name: string;
}

async function loadUser(url: string): Promise<User> {
  const response = await fetch(url);
  return (await response.json()) as User;
}

// When loadUser("/api/users/99") runs, the HTTP 404 body { "error": "Not found" }
// is returned as a User. Reading user.name.toUpperCase() throws TypeError at runtime.`,
        },
        why: bi(
          "fetch only rejects on network errors; HTTP 404 and 500 still resolve with ok set to false. Reading the JSON first treats an error body as a valid success value. Calling code then sees a User with undefined fields and fails later when it formats or renders it.",
          "لا ترفض fetch إلا أخطاء الشبكة أما 404 و500 فتُحلان مع ok مساوية لـ false. وقراءة JSON أولاً تعامل جسم الخطأ كقيمة نجاح صالحة. ثم يرى الكود المستدعي User بحقول undefined فيفشل لاحقاً عند تنسيقه أو عرضه.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface User {
  id: number;
  name: string;
}

type LoadResult =
  | { ok: true; user: User }
  | { ok: false; message: string };

async function loadUser(url: string): Promise<LoadResult> {
  const response = await fetch(url);
  if (!response.ok) return { ok: false, message: "HTTP " + response.status };
  const payload: unknown = await response.json();
  if (typeof payload !== "object" || payload === null) {
    return { ok: false, message: "Invalid payload" };
  }
  const record = payload as Record<string, unknown>;
  if (typeof record.id !== "number" || typeof record.name !== "string") {
    return { ok: false, message: "Invalid user" };
  }
  return { ok: true, user: { id: record.id, name: record.name } };
}

// loadUser("/api/users/99") resolves to { ok: false, message: "HTTP 404" } for a 404 response.`,
        },
        fixExplanation: bi(
          "Check response.ok before reading successful data and return a typed error branch with the status. Validate the body only after the status confirms success.",
          "افحص response.ok قبل قراءة بيانات النجاح وأعد فرع خطأ مهيكلاً مع الحالة. ولا تتحقق من الجسم إلا بعد أن تؤكد الحالة النجاح.",
        ),
      },
      {
        id: "trusted-json-parse",
        title: bi("Trusting JSON.parse with a type parameter", "الثقة بـ JSON.parse مع معطى نوع"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function parseBody<T>(raw: string): T {
  return JSON.parse(raw);
}

interface User {
  id: number;
  name: string;
}

const user = parseBody<User>('{"id":1}');
console.log(user.name.toUpperCase());
// compiles because JSON.parse returns any, then throws at runtime`,
        },
        why: bi(
          "JSON.parse returns any, so TypeScript accepts returning it as T without checking. The caller annotation User is pure fiction until a guard proves name exists. The failure appears as a TypeError at the first string method, not at the parse line.",
          "تعيد JSON.parse النوع any لذا يقبل TypeScript إعادتها كـ T دون فحص. وتعليق المستدعي User محض خيال حتى يثبت حارس وجود name. ويظهر الفشل كخطأ TypeError عند أول دالة نصية لا عند سطر التحليل.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}

const parsed: unknown = JSON.parse('{"id":1}');
console.log(isUser(parsed) ? parsed.name.toUpperCase() : "Invalid user"); // Invalid user`,
        },
        fixExplanation: bi(
          "Type parsed values as unknown and narrow them with a guard before reading fields. Keep generic helpers for transformations after validation.",
          "هيكل القيم المحللة كـ unknown وضيّقها بحارس قبل قراءة الحقول. واحتفظ بالدوال العامة للتحويلات بعد التحقق.",
        ),
      },
      {
        id: "dto-domain-cast",
        title: bi("Casting a DTO directly into a domain model", "تحويل DTO مباشرةً إلى نموذج مجال"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `interface UserDto {
  id: number;
  name: string;
  created_at: string;
}

interface User {
  id: number;
  name: string;
  createdAt: Date;
}

function toUserUnsafe(dto: UserDto): User {
  return dto as unknown as User;
}

const user = toUserUnsafe({ id: 1, name: "Alex", created_at: "2026-01-15T09:00:00Z" });
console.log(user.createdAt.getFullYear());
// compiles, throws TypeError at runtime because createdAt is undefined (the DTO only has created_at)`,
        },
        why: bi(
          "A double assertion turns off both type checks. The returned object still has created_at as a string and no createdAt property, so calling getFullYear on the supposed Date throws. Casting DTOs also hides field renames and unit changes such as cents to currency.",
          "يعطّل التأكيد المزدوج كلا الفحصين. فالكائن المعاد ما زال يحمل created_at كنص ولا يحمل خاصية createdAt لذا يرمي استدعاء getFullYear على Date المفترض. ويخفي تحويل DTO أيضاً إعادة تسمية الحقول وتغيير الوحدات مثل السنتات إلى عملة.",
        ),
        error: "TypeError: Cannot read properties of undefined (reading 'getFullYear')",
        fix: {
          label: "Fix",
          language: "ts",
          code: `interface UserDto {
  id: number;
  name: string;
  created_at: string;
}

interface User {
  id: number;
  name: string;
  createdAt: Date;
}

function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    name: dto.name,
    createdAt: new Date(dto.created_at),
  };
}

const user = toUser({ id: 1, name: "Alex", created_at: "2026-01-15T09:00:00Z" });
console.log(user.createdAt.getFullYear()); // 2026`,
        },
        fixExplanation: bi(
          "Write an explicit mapper from the validated DTO to the domain model. It converts dates, units and names in one testable place and lets the compiler verify every required field.",
          "اكتب دالة ربط صريحة من DTO الموثق إلى نموذج المجال تحوّل التواريخ والوحدات والأسماء في مكان واحد قابل للاختبار وتدع المترجم يتحقق من كل حقل مطلوب.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Create each file in Command Prompt and verify it with npx tsc --noEmit --strict before running node. Keep invalid static types as commented lines so you can show the compiler rejecting them.",
      "أنشئ كل ملف في Command Prompt وتحقّق منه بـ npx tsc --noEmit --strict قبل تشغيل node. وأبقِ الأنواع الساكنة غير الصالحة كأسطر معلّقة لتُظهر رفض المترجم لها.",
    ),
    tasks: [
      {
        id: "model-response-validation",
        kind: "code",
        title: bi("Model a response and distinguish static types from runtime validation", "انمذج استجابة وميّز الأنواع الساكنة عن التحقق وقت التشغيل"),
        instructions: [
          bi(
            "Create api-response.ts with ErrorCode, ApiResponse<T>, okResponse, errorResponse, UserDto, isRecord and validateUsers(payload: unknown): ApiResponse<UserDto[]>.",
            "أنشئ api-response.ts فيه ErrorCode وApiResponse<T> وokResponse وerrorResponse وUserDto وisRecord وvalidateUsers(payload: unknown): ApiResponse<UserDto[]>.",
          ),
          bi(
            "Add parseUsers(raw: string) that catches JSON syntax errors and calls validateUsers. Test a valid users payload, a missing name, a null body and malformed JSON. Add a commented static-type error such as assigning okResponse(\"not users\") to ApiResponse<UserDto[]> and confirm TS2322.",
            "أضف parseUsers(raw: string) تلتقط أخطاء صياغة JSON وتستدعي validateUsers. واختبر حمولة مستخدمين صالحة واسماً مفقوداً وجسم null وJSON تالفاً. وأضف خطأ نوع ساكناً معلقاً مثل إسناد okResponse(\"not users\") إلى ApiResponse<UserDto[]> وتأكد من TS2322.",
          ),
        ],
        hints: [
          bi(
            "Return a union with ok and status on every path so callers can format both success and failure consistently.",
            "أعد اتحاداً فيه ok وstatus في كل المسارات ليتمكن المستدعون من تنسيق النجاح والفشل باتساق.",
          ),
          bi(
            "Validate the structure before mapping rows; report each bad row with its index and field name in the message.",
            "تحقق من البنية قبل ربط الصفوف وأبلغ عن كل صف تالف برقمه واسم حقله في الرسالة.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type ErrorCode = "NOT_FOUND" | "SERVER_ERROR" | "INVALID_RESPONSE" | "NETWORK_ERROR";

type ApiError = { code: ErrorCode; message: string };

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: ApiError };

interface UserDto {
  id: number;
  name: string;
}

function okResponse<T>(data: T, status = 200): ApiResponse<T> {
  return { ok: true, status, data };
}

function errorResponse<T = never>(status: number, code: ErrorCode, message: string): ApiResponse<T> {
  return { ok: false, status, error: { code, message } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateUsers(payload: unknown): ApiResponse<UserDto[]> {
  if (!isRecord(payload)) {
    return errorResponse<UserDto[]>(422, "INVALID_RESPONSE", "payload must be an object with a users array");
  }
  const rows = payload.users;
  if (!Array.isArray(rows)) {
    return errorResponse<UserDto[]>(422, "INVALID_RESPONSE", "payload.users must be an array");
  }
  const errors: string[] = [];
  const users: UserDto[] = [];
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      errors.push("users[" + index + "] must be an object");
      return;
    }
    if (typeof row.id !== "number") errors.push("users[" + index + "].id must be a number");
    if (typeof row.name !== "string") errors.push("users[" + index + "].name must be a string");
    if (typeof row.id === "number" && typeof row.name === "string") {
      users.push({ id: row.id, name: row.name });
    }
  });
  return errors.length > 0
    ? errorResponse<UserDto[]>(422, "INVALID_RESPONSE", errors.join("; "))
    : okResponse(users);
}

function parseUsers(raw: string): ApiResponse<UserDto[]> {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return errorResponse<UserDto[]>(422, "INVALID_RESPONSE", "Body is not valid JSON");
  }
  return validateUsers(payload);
}

function summarize(response: ApiResponse<UserDto[]>): string {
  if (response.ok) {
    return "ok " + response.status + " " + response.data.map((user) => user.name).join(", ");
  }
  return "error " + response.status + " " + response.error.code + ": " + response.error.message;
}

console.log(summarize(parseUsers('{"users":[{"id":1,"name":"Alex"},{"id":2,"name":"Sara"}]}')));
// ok 200 Alex, Sara
console.log(summarize(parseUsers('{"users":[{"id":1}]}')));
// error 422 INVALID_RESPONSE: users[0].name must be a string
console.log(summarize(parseUsers("null")));
// error 422 INVALID_RESPONSE: payload must be an object with a users array
console.log(summarize(parseUsers("{broken")));
// error 422 INVALID_RESPONSE: Body is not valid JSON

// Static type error — must be rejected with TS2322:
// const wrong: ApiResponse<UserDto[]> = okResponse("not users");`,
        },
        expected: bi(
          "The strict check passes and node prints ok 200 Alex, Sara, the missing-name error with users[0].name must be a string, the null-body error and Body is not valid JSON. Uncommenting wrong produces TS2322.",
          "يمر الفحص الصارم ويطبع node القيمة ok 200 Alex, Sara وخطأ الاسم المفقود مع users[0].name must be a string وخطأ جسم null وBody is not valid JSON. وإزالة التعليق عن wrong تنتج TS2322.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict api-response.ts and node api-response.ts, then uncomment the wrong assignment and confirm the compiler rejects it without any or as.",
          "شغّل npx tsc --noEmit --strict api-response.ts وnode api-response.ts ثم أزل التعليق عن الإسناد الخاطئ وتأكد من رفض المترجم له دون any أو as.",
        ),
      },
      {
        id: "parse-order-dto",
        kind: "code",
        title: bi("Validate an Order DTO and map it to a domain model", "تحقّق من Order DTO وحوّله إلى نموذج مجال"),
        instructions: [
          bi(
            "Create order-api.ts with OrderStatus, OrderDto (id, status, total_cents, created_at) and Order (id, status, total, createdAt: Date). Write parseOrder(raw: string): ApiResponse<Order> that catches JSON errors, validates every DTO field and maps total_cents / 100 and new Date(created_at).",
            "أنشئ order-api.ts فيه OrderStatus وOrderDto بالحقول id وstatus وtotal_cents وcreated_at وOrder بالحقول id وstatus وtotal وcreatedAt: Date. واكتب parseOrder(raw: string): ApiResponse<Order> تلتقط أخطاء JSON وتتحقق من كل حقل في DTO وتربط total_cents / 100 وnew Date(created_at).",
          ),
          bi(
            "Test a valid paid order, a shipped status, a missing total_cents and an invalid created_at string. Print each result and verify that the valid order prints its total with two decimals and its ISO date. Add a commented static error assigning a string total to Order and confirm TS2322.",
            "اختبر طلباً مدفوعاً صالحاً وحالة shipped ومجموع total_cents مفقود ونص created_at غير صالح. واطبع كل نتيجة وتأكد من أن الطلب الصالح يطبع مجموعه بخانتين عشريتين وتاريخه بنص ISO. وأضف خطأ نوع ساكناً معلقاً بإسناد مجموع نصي إلى Order وتأكد من TS2322.",
          ),
        ],
        hints: [
          bi(
            "Validate status against the three literal values with direct comparisons so TypeScript narrows record.status to OrderStatus.",
            "تحقق من status مقابل القيم الحرفية الثلاث بمقارنات مباشرة ليضيّق TypeScript النوع record.status إلى OrderStatus.",
          ),
          bi(
            "Check total_cents with Number.isInteger and a non-negative bound; divide by 100 only after validation, and reject dates where Number.isNaN(date.getTime()).",
            "افحص total_cents بـ Number.isInteger وحد غير سالب واقسم على 100 بعد التحقق فقط وارفض التواريخ التي تكون فيها Number.isNaN(date.getTime()) صحيحة.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `type OrderStatus = "pending" | "paid" | "cancelled";

type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: string };

interface OrderDto {
  id: string;
  status: string;
  total_cents: number;
  created_at: string;
}

interface Order {
  id: string;
  status: OrderStatus;
  total: number;
  createdAt: Date;
}

function okResponse<T>(data: T): ApiResponse<T> {
  return { ok: true, status: 200, data };
}

function invalid<T = never>(message: string): ApiResponse<T> {
  return { ok: false, status: 422, error: message };
}

function parseOrder(raw: string): ApiResponse<Order> {
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return invalid("Body is not valid JSON");
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return invalid("Order must be an object");
  }
  const record = payload as Record<string, unknown>;
  if (typeof record.id !== "string") return invalid("id must be a string");
  if (record.status !== "pending" && record.status !== "paid" && record.status !== "cancelled") {
    return invalid("status must be pending, paid or cancelled");
  }
  if (typeof record.total_cents !== "number" || !Number.isInteger(record.total_cents) || record.total_cents < 0) {
    return invalid("total_cents must be a non-negative integer");
  }
  if (typeof record.created_at !== "string") return invalid("created_at must be a string");
  const createdAt = new Date(record.created_at);
  if (Number.isNaN(createdAt.getTime())) return invalid("created_at must be an ISO date");
  return okResponse<Order>({
    id: record.id,
    status: record.status,
    total: record.total_cents / 100,
    createdAt,
  });
}

function summarize(response: ApiResponse<Order>): string {
  if (!response.ok) return "error " + response.status + ": " + response.error;
  const order = response.data;
  return "ok " + order.id + " " + order.status + " " + order.total.toFixed(2) + " " + order.createdAt.toISOString().slice(0, 10);
}

console.log(summarize(parseOrder('{"id":"o-1","status":"paid","total_cents":2599,"created_at":"2026-01-15T10:00:00Z"}')));
// ok o-1 paid 25.99 2026-01-15
console.log(summarize(parseOrder('{"id":"o-2","status":"shipped","total_cents":100,"created_at":"2026-01-15T10:00:00Z"}')));
// error 422: status must be pending, paid or cancelled
console.log(summarize(parseOrder('{"id":"o-3","status":"paid","created_at":"2026-01-15T10:00:00Z"}')));
// error 422: total_cents must be a non-negative integer
console.log(summarize(parseOrder('{"id":"o-4","status":"paid","total_cents":500,"created_at":"not-a-date"}')));
// error 422: created_at must be an ISO date

// Static type error — must be rejected with TS2322:
// const wrong: Order = { id: "o-1", status: "paid", total: "25.99", createdAt: "2026-01-15" };`,
        },
        expected: bi(
          "The strict check passes and node prints ok o-1 paid 25.99 2026-01-15 plus three error 422 lines for shipped status, missing total_cents and invalid created_at. Uncommenting wrong produces TS2322.",
          "يمر الفحص الصارم ويطبع node السطر ok o-1 paid 25.99 2026-01-15 وثلاثة أسطر error 422 لحالة shipped وtotal_cents المفقود وcreated_at غير الصالح. وإزالة التعليق عن wrong تنتج TS2322.",
        ),
        verify: bi(
          "Run npx tsc --noEmit --strict order-api.ts and node order-api.ts, then confirm no any, as or @ts-ignore appears in the final file.",
          "شغّل npx tsc --noEmit --strict order-api.ts وnode order-api.ts ثم تأكد من عدم وجود any أو as أو @ts-ignore في الملف النهائي.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both files pass strict checking, runtime validation is demonstrated on the invalid payloads and you can explain why static types alone do not validate API data.",
      "حدّد معايير بعد نجاح الملفين في الفحص الصارم وإظهار التحقق وقت التشغيل على الحمولات غير الصالحة وقدرتك على شرح سبب عدم تحقق الأنواع الساكنة وحدها من بيانات API.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-generic-fetch",
        kind: "mcq",
        prompt: bi(
          "What is wrong with async function get<T>(url: string): Promise<T> { return (await (await fetch(url)).json()) as T; }?",
          "ما الخطأ في async function get<T>(url: string): Promise<T> { return (await (await fetch(url)).json()) as T; }؟",
        ),
        options: [
          {
            text: bi(
              "It never checks response.ok or validates the JSON, so T is an unchecked promise at runtime.",
              "لا تفحص response.ok ولا تتحقق من JSON لذا تظل T وعداً غير مفحوص وقت التشغيل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The cast erases T and neither HTTP errors nor wrong field types are detected.",
              "صحيح. يمحي التحويل T ولا يكتشف أخطاء HTTP ولا أنواع الحقول الخاطئة.",
            ),
          },
          {
            text: bi(
              "TypeScript forbids generic functions around fetch, so it cannot compile.",
              "يمنع TypeScript الدوال العامة حول fetch لذا لا يمكن أن تُترجم.",
            ),
            feedback: bi(
              "Incorrect. It compiles under strict mode, which is exactly why the unsafe pattern is dangerous.",
              "غير صحيح. تُترجم تحت الوضع الصارم وهذا بالضبط سبب خطورة النمط غير الآمن.",
            ),
          },
          {
            text: bi(
              "It always throws an error for 404 responses because fetch rejects on any error status.",
              "ترمي دائماً خطأً لاستجابات 404 لأن fetch ترفض أي حالة خطأ.",
            ),
            feedback: bi(
              "Incorrect. fetch resolves for 404 and 500; only network failures reject the promise.",
              "غير صحيح. تحل fetch للقيمتين 404 و500 ولا ترفض الوعد إلا في أعطال الشبكة.",
            ),
          },
          {
            text: bi(
              "It validates the response body at runtime but forgets to return the status code.",
              "تتحقق من جسم الاستجابة وقت التشغيل لكنها تنسى إعادة رمز الحالة.",
            ),
            feedback: bi(
              "Incorrect. No runtime validation occurs at all; the type argument is erased.",
              "غير صحيح. لا يحدث أي تحقق وقت التشغيل إطلاقاً فمعطى النوع يُمحى.",
            ),
          },
        ],
      },
      {
        id: "quiz-envelope-narrowing",
        kind: "mcq",
        prompt: bi(
          "Given ApiResponse<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: ApiError }, which handler is type-safe in strict mode?",
          "بمعطى ApiResponse<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: ApiError } أي معالج آمن نوعياً تحت الوضع الصارم؟",
        ),
        options: [
          {
            text: bi(
              "if (result.ok) render(result.data); else showError(result.error.message);",
              "if (result.ok) render(result.data); else showError(result.error.message);",
            ),
            correct: true,
            feedback: bi(
              "Correct. The literal ok field narrows result to the success or error branch before accessing fields.",
              "صحيح. يضيّق الحقل الحرفي ok النوع result إلى فرع النجاح أو الخطأ قبل الوصول للحقول.",
            ),
          },
          {
            text: bi(
              "render(result.data ?? result.error);",
              "render(result.data ?? result.error);",
            ),
            feedback: bi(
              "Incorrect. data does not exist on the error branch and error does not exist on the success branch.",
              "غير صحيح. data غير موجودة في فرع الخطأ وerror غير موجودة في فرع النجاح.",
            ),
          },
          {
            text: bi(
              "if (result.status === 200) render(result.data);",
              "if (result.status === 200) render(result.data);",
            ),
            feedback: bi(
              "Incorrect. status is a number shared by both branches, so checking it does not narrow the union.",
              "غير صحيح. status عدد مشترك بين الفرعين لذا لا يضيّق فحصه الاتحاد.",
            ),
          },
          {
            text: bi(
              "const data = result.data; render(data);",
              "const data = result.data; render(data);",
            ),
            feedback: bi(
              "Incorrect. Reading data before narrowing is a compile error because the error branch has no data.",
              "غير صحيح. قراءة data قبل التضييق خطأ ترجمة لأن فرع الخطأ لا يملك data.",
            ),
          },
        ],
      },
      {
        id: "quiz-guard-order",
        kind: "mcq",
        prompt: bi(
          "Which runtime check is required before safely reading payload.users from payload: unknown?",
          "أي فحص وقت تشغيل مطلوب قبل قراءة payload.users بأمان من payload: unknown؟",
        ),
        options: [
          {
            text: bi(
              "Confirm payload is a non-null, non-array object, then confirm users is an array and validate each item's fields.",
              "تأكد من أن payload كائن غير null وغير مصفوفة ثم تأكد من أن users مصفوفة وتحقّق من حقول كل عنصر.",
            ),
            correct: true,
            feedback: bi(
              "Correct. null, arrays and primitives all fail a naive typeof check and need explicit guards.",
              "صحيح. يفشل null والمصفوفات والأساسيات في فحص typeof الساذج وتحتاج حرّاساً صريحة.",
            ),
          },
          {
            text: bi(
              "Cast payload with as { users: UserDto[] } and trust the assertion.",
              "حوّل payload بـ as { users: UserDto[] } وثق بالتأكيد.",
            ),
            feedback: bi(
              "Incorrect. Assertions are erased and provide no runtime guarantee about users.",
              "غير صحيح. تُمحى التأكيدات ولا تقدم أي ضمان وقت التشغيل حول users.",
            ),
          },
          {
            text: bi(
              "Check typeof payload === \"object\" only, because arrays cannot pass that check.",
              "افحص typeof payload === \"object\" فقط لأن المصفوفات لا تستطيع عبور ذلك الفحص.",
            ),
            feedback: bi(
              "Incorrect. Arrays and null also satisfy typeof === \"object\", so that check is not enough.",
              "غير صحيح. تحقق المصفوفات وnull أيضاً شرط typeof === \"object\" لذا لا يكفي ذلك الفحص.",
            ),
          },
          {
            text: bi(
              "Wrap JSON.parse in try/catch; a successful parse proves the fields exist.",
              "لفّ JSON.parse في try/catch فنجاح التحليل يثبت وجود الحقول.",
            ),
            feedback: bi(
              "Incorrect. try/catch catches syntax errors only; a valid JSON object may still lack or mistype fields.",
              "غير صحيح. يلتقط try/catch أخطاء الصياغة فقط وكائن JSON الصالح قد يفتقر للحقول أو يخطئ أنواعها.",
            ),
          },
        ],
      },
      {
        id: "quiz-dto-mapping",
        kind: "mcq",
        prompt: bi(
          "Why map a validated UserDto with created_at: string to a User with createdAt: Date instead of casting it?",
          "لماذا نحوّل UserDto الموثق بحقل created_at: string إلى User بحقل createdAt: Date بدلاً من تحويله؟",
        ),
        options: [
          {
            text: bi(
              "The field name and runtime type both differ, so a mapper converts and renames explicitly while a cast leaves a string at runtime.",
              "يختلف اسم الحقل ونوعه وقت التشغيل معاً لذا تحوّل دالة الربط وتعيد التسمية صراحةً بينما يترك التحويل نصاً وقت التشغيل.",
            ),
            correct: true,
            feedback: bi(
              "Correct. Mapping performs the real conversion to Date and exposes the rename to the compiler.",
              "صحيح. يجري الربط التحويل الحقيقي إلى Date ويكشف إعادة التسمية للمترجم.",
            ),
          },
          {
            text: bi(
              "A cast automatically calls new Date on string fields when strict mode is enabled.",
              "يستدعي التحويل تلقائياً new Date على الحقول النصية عند تفعيل الوضع الصارم.",
            ),
            feedback: bi(
              "Incorrect. Casts never run code; they only change the compiler's view of the value.",
              "غير صحيح. لا تشغّل التحويلات أي كود بل تغيّر نظرة المترجم إلى القيمة فقط.",
            ),
          },
          {
            text: bi(
              "Dates cannot be used in interfaces, so mapping is only a naming convention.",
              "لا يمكن استخدام Date في الواجهات لذا الربط مجرد اصطلاح تسمية.",
            ),
            feedback: bi(
              "Incorrect. Interfaces can use Date, and mapping converts the actual string into a real Date object.",
              "غير صحيح. تستطيع الواجهات استخدام Date والربط يحول النص الفعلي إلى كائن Date حقيقي.",
            ),
          },
          {
            text: bi(
              "Mapping is required by TypeScript only when the DTO has more than five fields.",
              "يشترط TypeScript الربط فقط عندما يملك DTO أكثر من خمسة حقول.",
            ),
            feedback: bi(
              "Incorrect. Mapping is a design choice driven by shape and semantic differences, not field count.",
              "غير صحيح. الربط قرار تصميمي يفرضه اختلاف الشكل والمعنى لا عدد الحقول.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "How do you type an API response safely in TypeScript, from fetch to the UI model?",
          "كيف تهيكل استجابة API بأمان في TypeScript من fetch إلى نموذج الواجهة؟",
        ),
        answer: bi(
          "First describe the transport DTO and a generic envelope such as ApiResponse<T> with ok, status and either data or a typed error. In the fetch layer, check response.ok before reading the body, map network and HTTP failures to typed error codes, and parse the body into an unknown variable inside try/catch. Then run a runtime validator that rejects null, arrays and non-objects and checks every required field, returning structured errors such as INVALID_RESPONSE. Only a valid payload is mapped through a DTO-to-domain function like toUser that converts dates and renames fields. Screens consume the envelope, so loading, empty, success and error states are explicit and the compiler enforces narrowing on ok before data is read.",
          "ابدأ بوصف DTO النقل وغلاف عام مثل ApiResponse<T> فيه ok وstatus وإما data أو خطأ مهيكل. وفي طبقة fetch افحص response.ok قبل قراءة الجسم واربط أعطال الشبكة وHTTP برموز أخطاء مهيكلة وحلّل الجسم إلى متغير unknown داخل try/catch. ثم شغّل مدقق وقت تشغيل يرفض null والمصفوفات وغير الكائنات ويفحص كل حقل مطلوب ويعيد أخطاء مهيكلة مثل INVALID_RESPONSE. ولا تُربط إلا الحمولة الصالحة عبر دالة DTO إلى مجال مثل toUser تحوّل التواريخ وتعيد تسمية الحقول. وتستهلك الشاشات الغلاف فتصبح حالات التحميل والفراغ والنجاح والخطأ صريحة ويفرض المترجم تضييق ok قبل قراءة data.",
        ),
      },
      {
        question: bi(
          "Why are static types not enough for API data, and what is the difference between a type guard and a type assertion?",
          "لماذا لا تكفي الأنواع الساكنة لبيانات API وما الفرق بين حارس النوع وتأكيد النوع؟",
        ),
        answer: bi(
          "Static types exist only while compiling and are erased from JavaScript, so an interface or a generic type argument does not inspect a network response. A type assertion such as payload as User[] is a promise to the compiler with zero runtime effect; if the data is wrong, the program crashes later at a property access. A type guard is executable code, for example function isUser(value: unknown): value is User, that checks typeof, null, arrays and each required field and returns a boolean. When it returns true, TypeScript narrows the value in that branch, and the guard protects the running program too. Use unknown, guards, validators and DTO mappers at every boundary; never use any, double assertions or generic casts as a shortcut for validation.",
          "توجد الأنواع الساكنة أثناء الترجمة فقط وتُمحى من JavaScript لذا لا تفحص الواجهة أو معطى النوع العام استجابة الشبكة. وتأكيد النوع مثل payload as User[] وعد للمترجم بلا أثر وقت التشغيل فإن كانت البيانات خاطئة انهار البرنامج لاحقاً عند الوصول لخاصية. أما حارس النوع فكود قابل للتنفيذ مثل function isUser(value: unknown): value is User يفحص typeof وnull والمصفوفات وكل حقل مطلوب ويعيد قيمة منطقية. وعندما يعيد true يضيّق TypeScript القيمة في ذلك الفرع ويحمي الحارس البرنامج العامل أيضاً. استخدم unknown والحرّاس والمدققات ودوال ربط DTO عند كل حد ولا تستخدم any أو التأكيدات المزدوجة أو تحويلات الأنواع العامة اختصاراً للتحقق أبداً.",
        ),
      },
    ],
    summary: [
      bi(
        "API types describe expectations; only runtime guards verify that a particular JSON payload actually matches them.",
        "تصف أنواع API التوقعات ولا يتحقق من مطابقة حمولة JSON معينة لها فعلاً إلا حرّاس وقت التشغيل.",
      ),
      bi(
        "ApiResponse<T> and Paginated<T> envelopes with an ok discriminant force callers to handle success and typed errors before reading data.",
        "تُجبر أغلفة ApiResponse<T> وPaginated<T> بمميّز ok المستدعين على معالجة النجاح والأخطاء المهيكلة قبل قراءة البيانات.",
      ),
      bi(
        "A safe fetch flow checks response.ok, catches JSON parse errors, validates unknown data and maps 404/5xx/network failures to typed codes.",
        "يفحص تدفق fetch الآمن response.ok ويلتقط أخطاء تحليل JSON ويتحقق من البيانات غير المعروفة ويربط 404 و5xx وأعطال الشبكة برموز مهيكلة.",
      ),
      bi(
        "DTOs mirror transport payloads; explicit mappers convert validated DTOs into domain models with Date objects and narrowed unions.",
        "تحاكي كائنات DTO حمولات النقل وتربط الدوال الصريحة DTO الموثقة بنماذج مجال بكائنات Date واتحادات مضيّقة.",
      ),
    ],
    mastery: [
      bi(
        "I can explain why generic fetch<T> and as assertions do not validate API data at runtime.",
        "أستطيع شرح سبب عدم تحقق fetch<T> العامة وتأكيدات as من بيانات API وقت التشغيل.",
      ),
      bi(
        "I can model ApiResponse<T> and Paginated<T> and narrow them by checking ok.",
        "أستطيع نمذجة ApiResponse<T> وPaginated<T> وتضييقهما بفحص ok.",
      ),
      bi(
        "I can write runtime guards that validate JSON fields and report precise errors for malformed payloads.",
        "أستطيع كتابة حرّاس وقت تشغيل يتحققون من حقول JSON ويبلغون عن أخطاء دقيقة للحمولات التالفة.",
      ),
      bi(
        "I can map validated DTOs to domain models and handle HTTP, network, parse and shape failures as typed envelopes.",
        "أستطيع ربط DTO الموثقة بنماذج مجال ومعالجة أعطال HTTP والشبكة والتحليل والشكل كأغلفة مهيكلة.",
      ),
    ],
  },
};
