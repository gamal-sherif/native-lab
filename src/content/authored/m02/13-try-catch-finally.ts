import { bi, type AuthoredLesson } from "../types";

export const tryCatchFinally: AuthoredLesson = {
  id: "m02-l32",
  moduleId: "m02",
  demo: "jsErrors",
  cover: "jsErrors",
  qualityVerified: true,
  overview: {
    hook: bi(
      `Real apps fail: networks drop, JSON is malformed, storage is full and permissions are denied. try, catch and finally give JavaScript a structured path for failure: attempt risky work, handle what goes wrong and always run cleanup whether the attempt succeeded or not.`,
      `تفشل التطبيقات الحقيقية: تنقطع الشبكات ويتلف JSON ويمتلئ التخزين وتُرفض الأذونات. وتمنح try وcatch وfinally لغة JavaScript مساراً منظماً للفشل: جرّب العمل المحفوف بالمخاطر وعالج ما يخطئ ونفّذ التنظيف دائماً سواء نجحت المحاولة أم لا.`,
    ),
    why: bi(
      `A rejected request or thrown exception with no handler can crash a screen, leave a loading spinner spinning forever or make the UI claim success after a failed save. try/catch/finally keeps failures contained, gives users a clear error state and guarantees that flags, counters and resources are released on every path.`,
      `قد يؤدي طلب مرفوض أو استثناء غير معالج إلى انهيار شاشة أو ترك مؤشر تحميل يدور إلى الأبد أو جعل الواجهة تدّعي النجاح بعد فشل الحفظ. تُبقي try/catch/finally الفشل محتوىً وتمنح المستخدمين حالة خطأ واضحة وتضمن تحرير الأعلام والعدادات والموارد في كل المسارات.`,
    ),
    useCases: [
      {
        title: bi("Reading saved data", "قراءة البيانات المحفوظة"),
        detail: bi(
          "Wrap AsyncStorage reads and JSON.parse in try/catch so corrupted or missing data falls back to a safe default instead of crashing the screen.",
          "غلّف قراءات AsyncStorage وJSON.parse بـ try/catch لتعود البيانات التالفة أو المفقودة إلى قيمة افتراضية آمنة بدلاً من انهيار الشاشة.",
        ),
      },
      {
        title: bi("Handling failed requests", "معالجة الطلبات الفاشلة"),
        detail: bi(
          "In an async handler, catch a rejected request into an error state and clear the loading flag in finally so the spinner never gets stuck.",
          "في المعالج غير المتزامن التقط الطلب المرفوض في حالة خطأ وأطفئ علم التحميل في finally كي لا يعلق مؤشر التحميل أبداً.",
        ),
      },
      {
        title: bi("Validating inputs", "التحقق من المدخلات"),
        detail: bi(
          "Throw a RangeError or TypeError from a helper when a caller passes impossible values, and let the calling boundary decide how to recover.",
          "ارمِ RangeError أو TypeError من الدالة المساعدة عندما يمرر المستدعي قيماً مستحيلة ودع حدود الاستدعاء تقرر كيفية التعافي.",
        ),
      },
    ],
    prerequisites: [
      bi(
        "You can write functions and return values, and you know what undefined means.",
        "تستطيع كتابة الدوال وإعادة القيم وتعرف معنى undefined.",
      ),
      bi(
        "You have seen rejected promises and the idea that a failing operation does not return a normal value.",
        "رأيت الوعود المرفوضة وفكرة أن العملية الفاشلة لا تعيد قيمة عادية.",
      ),
    ],
    objectives: [
      bi(
        "Use try, catch and finally correctly, including catch bindings and output order with return statements.",
        "استخدم try وcatch وfinally بشكل صحيح بما في ذلك ارتباط catch وترتيب المخرجات مع عبارات return.",
      ),
      bi(
        "Create and throw Error objects with meaningful messages, then catch them with instanceof checks.",
        "أنشئ وارمِ كائنات Error برسائل مفيدة ثم التقطها بفحوص instanceof.",
      ),
      bi(
        "Handle awaited promise rejections and guarantee cleanup in finally while deciding whether to recover or rethrow.",
        "عالج رفض الوعود المنتظرة واضمن التنظيف في finally مع تقرير التعافي أو إعادة الرمي.",
      ),
    ],
    outcomes: [
      bi(
        "You can write an async loader that sets a loading flag, catches failures and always clears the flag in finally.",
        "تستطيع كتابة محمّل غير متزامن يضبط علم تحميل والتقط الفشل ويطفئ العلم دائماً في finally.",
      ),
      bi(
        "You can predict the output order of try, catch and finally including a return inside try.",
        "تستطيع توقع ترتيب مخرجات try وcatch وfinally بما في ذلك return داخل try.",
      ),
      bi(
        "You can explain why a rejecting promise called without await escapes try/catch and how to fix it.",
        "تستطيع شرح سبب هروب وعد مرفوض استُدعي دون await من try/catch وكيفية إصلاح ذلك.",
      ),
    ],
  },
  concept: {
    intro: bi(
      `An exception interrupts normal execution and unwinds the call stack until some try block provides a catch. finally is the cleanup hook attached to that attempt: it runs no matter which path the try block takes.`,
      `يقاطع الاستثناء التنفيذ الطبيعي ويفك مكدس الاستدعاءات حتى يوفّر كتلة try معالج catch. أما finally فهو خطاف التنظيف المرتبط بالمحاولة: يعمل مهما كان المسار الذي تسلكه كتلة try.`,
    ),
    sections: [
      {
        id: "throw-catch",
        heading: bi("Throw errors as values and catch them nearby", "ارمِ الأخطاء كقيم والتقطها قريباً"),
        body: [
          bi(
            `Use throw to signal that a function cannot continue normally. Always throw an Error instance or a subclass such as RangeError or TypeError: it carries a message, a name and a stack trace that debugging tools understand. Throwing a string works technically but loses the stack and breaks instanceof checks.`,
            `استخدم throw للإشارة إلى أن الدالة لا تستطيع المتابعة بشكل طبيعي. وارمِ دائماً مثيل Error أو صنفاً فرعياً مثل RangeError أو TypeError: فهو يحمل message وname وتتبع مكدس تفهمه أدوات التصحيح. ورمي نص يعمل تقنياً لكنه يفقد التتبع ويكسر فحوص instanceof.`,
          ),
          bi(
            `When an error is thrown, JavaScript skips the rest of the try block and jumps to the nearest catch, binding the thrown value to the catch variable. That binding lives only inside the catch block. If no catch exists up the call stack, the runtime reports an uncaught error and shows it in the console or a red error overlay.`,
            `عند رمي خطأ تتخطى JavaScript بقية كتلة try وتقفز إلى أقرب catch وتربط القيمة المرمية بمتغير catch. ويعيش هذا الارتباط داخل كتلة catch فقط. وإذا لم يوجد catch في مكدس الاستدعاءات يبلغ وقت التشغيل عن خطأ غير ملتقط ويعرضه في الطرفية أو كطبقة خطأ حمراء.`,
          ),
        ],
        code: [
          {
            label: "Throwing and catching an Error",
            language: "ts",
            code: `function parsePositiveInt(text: string): number {
  const value = Number(text);
  if (!Number.isInteger(value) || value <= 0) {
    throw new RangeError("Expected a positive integer, got: " + text);
  }
  return value;
}

try {
  console.log(parsePositiveInt("42"));
} catch (error) {
  console.log("caught", error);
}

try {
  parsePositiveInt("abc");
} catch (error) {
  if (error instanceof RangeError) {
    console.log("RangeError:", error.message);
  }
}`,
          },
        ],
        terms: [
          {
            term: "Exception",
            definition: bi(
              "A value thrown when code cannot complete normally; it interrupts flow until caught.",
              "قيمة تُرمى عندما يتعذر على الكود الإكمال بشكل طبيعي فتقاطع التدفق حتى تُلتقط.",
            ),
          },
          {
            term: "Unwinding",
            definition: bi(
              "Leaving the current functions one by one while searching for a matching catch block.",
              "مغادرة الدوال الحالية واحدة تلو الأخرى بحثاً عن كتلة catch مناسبة.",
            ),
          },
          {
            term: "Catch binding",
            definition: bi(
              "The local variable in catch (error) that holds the thrown value inside that catch block only.",
              "المتغير المحلي في catch (error) الذي يحمل القيمة المرمية داخل كتلة catch هذه فقط.",
            ),
          },
          {
            term: "finally",
            definition: bi(
              "A block that always executes after try or catch, used for cleanup that must happen on every path.",
              "كتلة تُنفَّذ دائماً بعد try أو catch وتُستخدم للتنظيف الذي يجب حدوثه في كل المسارات.",
            ),
          },
        ],
      },
      {
        id: "structure-order",
        heading: bi("try, catch and finally output order", "ترتيب مخرجات try وcatch وfinally"),
        body: [
          bi(
            `The shape is try { risky code } catch (error) { handle failure } finally { cleanup }. The catch block can be omitted when you only need guaranteed cleanup with try/finally. finally runs after a successful try, after a catch handler, and even when catch is absent and the error is about to propagate to the caller.`,
            `الشكل هو try { كود محفوف بالمخاطر } catch (error) { عالج الفشل } finally { نظّف }. ويمكن حذف كتلة catch عندما تحتاج فقط تنظيفاً مضموناً عبر try/finally. ويعمل finally بعد try الناجحة وبعد معالج catch وحتى عند غياب catch وقبل انتقال الخطأ إلى المستدعي.`,
          ),
          bi(
            `A subtle rule involves return: a return inside try or catch is evaluated first, then finally runs, and only then does the function actually return. For that reason cleanup belongs in finally, but return statements do not. A return inside finally overrides the earlier return value and can even swallow a thrown error, so avoid it entirely.`,
            `ثمة قاعدة دقيقة تتعلق بـ return: تُقيَّم عبارة return داخل try أو catch أولاً ثم يعمل finally وبعدها فقط تعود الدالة فعلاً. ولهذا ينتمي التنظيف إلى finally ولا تنتمي عبارات return إليه. فعبارة return داخل finally تستبدل قيمة الإعادة السابقة ويمكن أن تبتلع خطأً مرفوعاً أيضاً لذا تجنّبها كلياً.`,
          ),
        ],
        code: [
          {
            label: "finally runs before the return completes",
            language: "ts",
            code: `function demo(shouldFail: boolean): string {
  try {
    console.log("try");
    if (shouldFail) throw new Error("boom");
    return "from try";
  } catch (error) {
    console.log("catch", error instanceof Error ? error.message : error);
    return "from catch";
  } finally {
    console.log("finally");
  }
}

console.log(demo(false));
// try
// finally
// from try

console.log(demo(true));
// try
// catch boom
// finally
// from catch`,
          },
        ],
        callout: {
          tone: "warning",
          title: bi("Never return from finally", "لا تُعد قيمة من finally"),
          body: bi(
            "A return or throw inside finally replaces whatever the try or catch was about to produce, hiding real errors and making return values unpredictable. Use finally only for cleanup such as clearing flags or closing resources.",
            "عبارة return أو throw داخل finally تستبدل ما كانت try أو catch على وشك إنتاجه فتخفي الأخطاء الحقيقية وتجعل قيم الإعادة غير متوقعة. استخدم finally للتنظيف فقط مثل إطفاء الأعلام أو إغلاق الموارد.",
          ),
        },
      },
      {
        id: "async-errors",
        heading: bi("Async errors: catch only catches what you await", "أخطاء غير المتزامنة: catch لا يلتقط إلا ما تنتظره"),
        body: [
          bi(
            `try/catch is synchronous. If you call a function that returns a rejected promise inside try and do not await or return that promise, the try block finishes normally, catch never runs and the rejection escapes as an unhandled rejection. You must await the promise inside try or return it to a chain that has catch.`,
            `try/catch متزامن. فإذا استدعيت دالة تعيد وعداً مرفوضاً داخل try ولم تنتظر الوعد بـ await ولم تعده فستكتمل كتلة try بشكل طبيعي ولن يعمل catch أبداً وسيهرب الرفض كرفض غير معالج. عليك انتظار الوعد بـ await داخل try أو إعادته إلى سلسلة تملك catch.`,
          ),
          bi(
            `In async functions, await turns a rejection into a thrown exception at that line, so catch can handle it and finally still runs after the awaited operation settles. This gives one readable structure for loading flags: set loading true before try, update data or error inside the blocks, and set loading false in finally.`,
            `في الدوال غير المتزامنة يحوّل await الرفض إلى استثناء مرمي عند ذلك السطر فيستطيع catch معالجته ويعمل finally بعد حسم العملية المنتظرة. ويمنح ذلك بنية مقروءة واحدة لأعلام التحميل: اضبط loading على true قبل try وحدّث البيانات أو الخطأ داخل الكتل واضبط loading على false في finally.`,
          ),
        ],
        code: [
          {
            label: "Async loading with guaranteed cleanup",
            language: "ts",
            code: `function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadProfile(shouldFail: boolean) {
  let loading = true;
  try {
    await wait(50);
    if (shouldFail) throw new Error("Network down");
    return { ok: true as const, name: "Alex" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { ok: false as const, message };
  } finally {
    loading = false;
    console.log("loading cleared:", loading);
  }
}

console.log(await loadProfile(false));
// prints: loading cleared: false, then { ok: true, name: "Alex" }`,
          },
        ],
        callout: {
          tone: "info",
          title: bi("Promise chains have the same three steps", "سلاسل الوعود تملك الخطوات الثلاث نفسها"),
          body: bi(
            "A .then(...).catch(...).finally(...) chain mirrors try/catch/finally, and promise.finally runs whether the promise fulfills or rejects. The cleanup logic is identical; async/await simply lets it read top to bottom.",
            "تعكس سلسلة .then(...).catch(...).finally(...) بنية try/catch/finally ويعمل promise.finally سواء تحقق الوعد أم رُفض. ومنطق التنظيف مطابق تماماً؛ وasync/await يجعله يُقرأ من الأعلى إلى الأسفل فقط.",
          ),
        },
      },
      {
        id: "recover-rethrow",
        heading: bi("Decide whether to recover, fall back or rethrow", "قرر هل تتعافى أم تستخدم بديلاً أم تعيد الرمي"),
        body: [
          bi(
            `A catch block should do something meaningful with the failure: return a fallback value, translate the error into a user-facing message, update an error state or log and rethrow so the caller can decide. An empty catch swallows the error and lets the app continue as if everything succeeded, which is how failed saves look successful.`,
            `يجب أن تفعل كتلة catch شيئاً ذا معنى بالفشل: إعادة قيمة بديلة أو ترجمة الخطأ إلى رسالة للمستخدم أو تحديث حالة خطأ أو تسجيل الخطأ وإعادة رميه ليقرر المستدعي. أما catch الفارغة فتبتلع الخطأ وتترك التطبيق يكمل كأن كل شيء نجح وهكذا تبدو عمليات الحفظ الفاشلة ناجحة.`,
          ),
          bi(
            `Keep try blocks narrow around the calls that can realistically fail, and let unexpected programming errors surface during development instead of hiding them under one giant try block. When a lower-level function catches only to add context, rethrow the original error or throw a new Error that preserves the cause so the final handler still has the details.`,
            `أبقِ كتل try ضيقة حول الاستدعاءات التي يمكن أن تفشل فعلياً ودع أخطاء البرمجة غير المتوقعة تظهر أثناء التطوير بدلاً من إخفائها تحت كتلة try عملاقة واحدة. وعندما تلتقط دالة منخفضة المستوى الخطأ فقط لإضافة سياق فأعد رمي الخطأ الأصلي أو ارمِ Error جديداً يحفظ السبب ليبقى لدى المعالج النهائي التفاصيل.`,
          ),
        ],
        code: [
          {
            label: "Recover at the boundary and rethrow when needed",
            language: "ts",
            code: `async function loadWithFallback<T>(loader: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    console.warn("Loader failed:", error instanceof Error ? error.message : error);
    return fallback;
  }
}

async function saveOrReport(save: () => Promise<void>): Promise<void> {
  try {
    await save();
  } catch (error) {
    console.error("save failed, reporting to caller");
    throw error; // caller decides how to retry or notify
  } finally {
    console.log("save attempt finished");
  }
}`,
          },
        ],
      },
    ],
    mentalModel: {
      title: bi("A safety net with a cleanup crew", "شبكة أمان مع طاقم تنظيف"),
      body: bi(
        `Picture a trapeze artist performing in try. If something goes wrong, the net in catch catches the fall and decides what happens next: recover with a fallback, show an error or rethrow upward. The cleanup crew in finally always tidies the stage after the act, whether it succeeded or fell, and always before the next performance starts. If a thrown promise is never awaited, it falls outside the tent where no net can reach it.`,
        `تخيّل بهلواناً يؤدي عرضه في try. وإذا حدث خطأ تلتقط شبكة catch السقطة وتقرر ما يحدث بعدها: التعافي بقيمة بديلة أو إظهار خطأ أو إعادة الرمي للأعلى. أما طاقم التنظيف في finally فيرتّب المسرح دائماً بعد العرض سواء نجح أو سقط ودائماً قبل بدء العرض التالي. وإذا سقط وعد مرفوض دون انتظار فإنه يسقط خارج الخيمة حيث لا تصل إليه أي شبكة.`,
      ),
    },
    check: {
      prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
      code: {
        label: "Console",
        language: "ts",
        code: `function run() {
  try {
    console.log("A");
    throw new Error("boom");
  } catch (error) {
    console.log("B", error.message);
    return "handled";
  } finally {
    console.log("C");
  }
}
console.log(run());`,
      },
      options: [
        {
          text: bi("A, B boom, C, handled", "A, B boom, C, handled"),
          correct: true,
          feedback: bi(
            "Correct. The try logs A and throws, catch logs B boom and returns handled, finally logs C before the return value is delivered.",
            "صحيح. تطبع try الحرف A ثم ترمي خطأً وتطبع catch السطر B boom وتعيد handled ثم تطبع finally الحرف C قبل تسليم قيمة الإعادة.",
          ),
        },
        {
          text: bi("A, B boom, handled, C", "A, B boom, handled, C"),
          feedback: bi(
            "Incorrect. finally runs before the function actually returns, so C prints before handled.",
            "غير صحيح. يعمل finally قبل عودة الدالة فعلياً لذا تُطبع C قبل handled.",
          ),
        },
        {
          text: bi("A, C, B boom, handled", "A, C, B boom, handled"),
          feedback: bi(
            "Incorrect. finally runs after try and catch finish, not before catch handles the error.",
            "غير صحيح. يعمل finally بعد انتهاء try وcatch لا قبل معالجة catch للخطأ.",
          ),
        },
        {
          text: bi("A, handled", "A, handled"),
          feedback: bi(
            "Incorrect. C still prints because finally always runs, even when catch returns a value.",
            "غير صحيح. تُطبع C رغم ذلك لأن finally يعمل دائماً حتى عندما تعيد catch قيمة.",
          ),
        },
      ],
    },
  },
  walkthrough: {
    intro: bi(
      "Use the error-handling lab on the right to compare safe and buggy cleanup, then run these scripts in Node.js and compare the real output.",
      "استخدم مختبر معالجة الأخطاء على اليمين لمقارنة التنظيف الآمن والمعطوب ثم شغّل هذه السكربتات في Node.js وقارن المخرجات الحقيقية.",
    ),
    steps: [
      {
        id: "throw-step",
        title: bi("Throw and catch your own Error", "ارمِ والتقط Error خاصاً بك"),
        goal: bi(
          "Validate an input with a thrown RangeError and recover in a try/catch block.",
          "تحقق من مدخل عبر RangeError مرمي وتعافَ داخل كتلة try/catch.",
        ),
        explanation: [
          bi(
            "Write parsePositiveInt(text) that throws RangeError for non-integers or values <= 0. Call it with '42' and 'abc' inside separate try/catch blocks and print error.name and error.message in the failure path.",
            "اكتب parsePositiveInt(text) التي ترمي RangeError للأعداد غير الصحيحة أو القيم <= 0. استدعها بـ '42' و'abc' داخل كتلتي try/catch منفصلتين واطبع error.name وerror.message في مسار الفشل.",
          ),
        ],
        code: [
          {
            label: "throw.mjs",
            language: "ts",
            code: `function parsePositiveInt(text) {
  const value = Number(text);
  if (!Number.isInteger(value) || value <= 0) {
    throw new RangeError("Expected a positive integer, got: " + text);
  }
  return value;
}
for (const input of ["42", "abc", "0"]) {
  try {
    console.log("parsed", parsePositiveInt(input));
  } catch (error) {
    console.log(error.name + ":", error.message);
  }
}`,
          },
        ],
        expected: bi(
          "It prints parsed 42, then RangeError: Expected a positive integer, got: abc, and the same RangeError message for 0.",
          "تطبع parsed 42 ثم RangeError: Expected a positive integer, got: abc ورسالة RangeError نفسها للقيمة 0.",
        ),
        verify: bi(
          "Run node throw.mjs and confirm every invalid input reaches catch while the valid input returns a number.",
          "شغّل node throw.mjs وتأكد من أن كل مدخل غير صالح يصل إلى catch بينما يعيد المدخل الصالح رقماً.",
        ),
      },
      {
        id: "order-step",
        title: bi("Observe finally before a return completes", "لاحظ finally قبل اكتمال return"),
        goal: bi(
          "Prove the order try, finally, return on success and try, catch, finally, return on failure.",
          "أثبت الترتيب try ثم finally ثم return عند النجاح وtry ثم catch ثم finally ثم return عند الفشل.",
        ),
        explanation: [
          bi(
            "Write demo(shouldFail) with try, catch and finally blocks that log their own names and return different strings. Call demo(false) and demo(true) inside console.log and observe where the finally line appears relative to the returned value.",
            "اكتب demo(shouldFail) بكتل try وcatch وfinally تطبع أسماءها وتعید نصوصاً مختلفة. استدعِ demo(false) وdemo(true) داخل console.log ولاحظ أين يظهر سطر finally بالنسبة للقيمة المعادة.",
          ),
        ],
        code: [
          {
            label: "order.mjs",
            language: "ts",
            code: `function demo(shouldFail) {
  try {
    console.log("try");
    if (shouldFail) throw new Error("boom");
    return "from try";
  } catch (error) {
    console.log("catch", error.message);
    return "from catch";
  } finally {
    console.log("finally");
  }
}
console.log(demo(false));
console.log(demo(true));`,
          },
        ],
        expected: bi(
          "The first call prints try, finally, from try. The second prints try, catch boom, finally, from catch.",
          "يطبع الاستدعاء الأول try ثم finally ثم from try. ويطبع الثاني try ثم catch boom ثم finally ثم from catch.",
        ),
        verify: bi(
          "Run node order.mjs and confirm finally always prints before the returned string from its call.",
          "شغّل node order.mjs وتأكد من أن finally يُطبع دائماً قبل النص المعاد من استدعائه.",
        ),
      },
      {
        id: "loading-step",
        title: bi("Catch an awaited rejection and clear loading", "التقط رفضاً منتظراً وأطفئ التحميل"),
        goal: bi(
          "Write an async loader that sets loading true, handles failure with catch and always clears loading in finally.",
          "اكتب محمّلاً غير متزامناً يضبط loading على true ويعالج الفشل بـ catch ويطفئ loading دائماً في finally.",
        ),
        explanation: [
          bi(
            "Write wait(ms) and loadProfile(shouldFail) using await wait(50) inside try. On failure throw Error('Network down'), catch it into a result object, and set loading false in finally. Call both the success and failure paths and print the loading flag after each.",
            "اكتب wait(ms) وloadProfile(shouldFail) باستخدام await wait(50) داخل try. عند الفشل ارمِ Error('Network down') والتقطه في كائن نتيجة واضبط loading على false في finally. استدعِ مساري النجاح والفشل واطبع علم loading بعد كل منهما.",
          ),
        ],
        code: [
          {
            label: "loading.mjs",
            language: "ts",
            code: `function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function loadProfile(shouldFail) {
  let loading = true;
  try {
    await wait(50);
    if (shouldFail) throw new Error("Network down");
    return { ok: true, profile: { name: "Alex" } };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "Unknown error" };
  } finally {
    loading = false;
    console.log("loading:", loading);
  }
}
console.log(await loadProfile(false));
console.log(await loadProfile(true));`,
          },
        ],
        expected: bi(
          "Both calls print loading: false. The success result is ok true with profile Alex; the failure result is ok false with message Network down.",
          "يطبع الاستدعاءان loading: false. نتيجة النجاح ok بقيمة true مع الملف الشخصي Alex ونتيجة الفشل ok بقيمة false مع الرسالة Network down.",
        ),
        verify: bi(
          "Run node loading.mjs and confirm loading is false in both outcomes, including the rejected request.",
          "شغّل node loading.mjs وتأكد من أن loading قيمتها false في النتيجتين بما فيها الطلب المرفوض.",
        ),
        troubleshoot: [
          {
            problem: bi(
              "The catch block never runs and Node reports an unhandled rejection.",
              "لا تعمل كتلة catch أبداً ويبلغ Node عن رفض غير معالج.",
            ),
            fix: bi(
              "Make sure the rejecting call is awaited inside try or its promise is returned to a chain with catch. Calling an async function without await inside try does not route its rejection to that catch.",
              "تأكد من انتظار الاستدعاء المرفوض بـ await داخل try أو إعادة وعده إلى سلسلة تملك catch. فاستدعاء دالة غير متزامنة دون await داخل try لا يوجه رفضها إلى ذلك catch.",
            ),
          },
        ],
      },
      {
        id: "rethrow-step",
        title: bi("Log and rethrow while finally still cleans up", "سجّل وأعد الرمي بينما ينظّف finally"),
        goal: bi(
          "Rethrow an error after adding context and confirm the outer handler receives it and finally runs once.",
          "أعد رمي الخطأ بعد إضافة سياق وتأكد من استلام المعالج الخارجي له وعمل finally مرة واحدة.",
        ),
        explanation: [
          bi(
            "Write saveOrder(shouldFail) that logs cleanup in finally, rethrows the error from catch, and is called inside an outer try/catch. Compare with a version that swallows the error and returns false so the caller cannot distinguish success from failure.",
            "اكتب saveOrder(shouldFail) التي تطبع التنظيف في finally وتعید رمي الخطأ من catch وتُستدعى داخل try/catch خارجية. وقارنها بنسخة تبتلع الخطأ وتعيد false فلا يستطيع المستدعي التمييز بين النجاح والفشل.",
          ),
        ],
        code: [
          {
            label: "rethrow.mjs",
            language: "ts",
            code: `async function saveOrder(shouldFail) {
  try {
    if (shouldFail) throw new Error("Storage full");
    console.log("saved");
  } catch (error) {
    console.log("inner log:", error.message);
    throw error;
  } finally {
    console.log("cleanup done");
  }
}
try {
  await saveOrder(true);
} catch (error) {
  console.log("outer caught:", error.message); // outer caught: Storage full
}
await saveOrder(false); // saved, cleanup done`,
          },
        ],
        expected: bi(
          "The failing save prints inner log: Storage full, cleanup done and outer caught: Storage full. The successful save prints saved and cleanup done.",
          "يطبع الحفظ الفاشل inner log: Storage full ثم cleanup done ثم outer caught: Storage full. ويطبع الحفظ الناجح saved ثم cleanup done.",
        ),
        verify: bi(
          "Run node rethrow.mjs and confirm the outer catch receives the original Storage full message while cleanup still printed exactly once.",
          "شغّل node rethrow.mjs وتأكد من أن catch الخارجية تستلم رسالة Storage full الأصلية بينما طُبع التنظيف مرة واحدة بالضبط.",
        ),
      },
    ],
    finalResult: bi(
      "You can raise meaningful errors, catch awaited failures at the right boundary, predict finally ordering and guarantee cleanup on every path.",
      "تستطيع رفع أخطاء ذات معنى والتقاط الإخفاقات المنتظرة عند الحد الصحيح وتوقع ترتيب finally وضمان التنظيف في كل مسار.",
    ),
  },
  pitfalls: {
    intro: bi(
      "These four mistakes either let errors escape the net or make cleanup unreliable.",
      "تترك هذه الأخطاء الأربعة إما الأخطاء تهرب من الشبكة أو تجعل التنظيف غير موثوق.",
    ),
    items: [
      {
        id: "missing-await",
        title: bi("Calling a rejecting async function inside try without await", "استدعاء دالة غير متزامنة مرفوضة داخل try دون await"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function refresh() {
  try {
    loadProfile(); // rejected promise is not awaited
  } catch (error) {
    setError(error.message); // never runs
  } finally {
    setLoading(false);
  }
}`,
        },
        why: bi(
          "An async call returns a promise immediately. Without await or return, the try block finishes successfully and the rejection happens later outside catch, becoming an unhandled rejection while the UI reports no error.",
          "يعيد الاستدعاء غير المتزامن وعداً فوراً. وبدون await أو return تنتهي كتلة try بنجاح ويحدث الرفض لاحقاً خارج catch فيصبح رفضاً غير معالجاً بينما لا تبدي الواجهة أي خطأ.",
        ),
        error: "UnhandledPromiseRejection; the catch block never executes.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function refresh() {
  try {
    await loadProfile(); // rejection is routed to catch
  } catch (error) {
    setError(error instanceof Error ? error.message : "Unknown error");
  } finally {
    setLoading(false);
  }
}`,
        },
        fixExplanation: bi(
          "Await the promise inside try so a rejection is thrown at that line and caught, or return the promise to a caller that attaches catch.",
          "انتظر الوعد بـ await داخل try ليُرمى الرفض عند ذلك السطر ويُلتقط، أو أعد الوعد إلى مستدعٍ يرفق catch.",
        ),
      },
      {
        id: "loading-stuck",
        title: bi("Clearing loading only after success", "إطفاء التحميل بعد النجاح فقط"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function load() {
  setLoading(true);
  try {
    const profile = await loadProfile();
    setProfile(profile);
    setLoading(false); // skipped when loadProfile rejects
  } catch (error) {
    setError("Could not load profile");
  }
}`,
        },
        why: bi(
          "Putting cleanup at the end of try runs only on the happy path. When the awaited call throws, execution jumps to catch and the loading flag stays true, leaving a spinner on screen forever.",
          "وضع التنظيف في نهاية try ينفذه فقط في مسار النجاح. وعندما يرمي الاستدعاء المنتظر ينتقل التنفيذ إلى catch ويبقى علم التحميل true فيترك مؤشر تحميل على الشاشة إلى الأبد.",
        ),
        error: "The spinner never stops after a failed request.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function load() {
  setLoading(true);
  try {
    const profile = await loadProfile();
    setProfile(profile);
  } catch (error) {
    setError("Could not load profile");
  } finally {
    setLoading(false); // runs for both success and failure
  }
}`,
        },
        fixExplanation: bi(
          "Move flag resets and resource cleanup into finally so they execute whether the try block succeeds, throws or returns early.",
          "انقل إعادة ضبط الأعلام وتنظيف الموارد إلى finally لتعمل سواء نجحت كتلة try أم رمت خطأً أم عادت مبكراً.",
        ),
      },
      {
        id: "swallowed-error",
        title: bi("Swallowing errors with an empty catch", "ابتلاع الأخطاء بكتلة catch فارغة"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `async function save(order) {
  try {
    await saveOrder(order);
    return true;
  } catch {
    return true; // failure looks like success
  }
}`,
        },
        why: bi(
          "An empty catch or one that returns the success value hides the failure from both the UI and logs. The caller believes the save worked, retries never happen and the bug becomes invisible until data is lost.",
          "كتلة catch الفارغة أو التي تعيد قيمة النجاح تخفي الفشل عن الواجهة والسجلات معاً. فيعتقد المستدعي أن الحفظ نجح ولا تحدث إعادة محاولة ويصبح الخطأ غير مرئي حتى تُفقد البيانات.",
        ),
        error: "The app reports success while no data was saved.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `async function save(order) {
  try {
    await saveOrder(order);
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Save failed";
    console.warn("save failed:", message);
    return { ok: false, error: message };
  }
}`,
        },
        fixExplanation: bi(
          "Return a result that distinguishes success from failure and log or show the message. If the caller must handle the error itself, rethrow it instead of returning.",
          "أعد نتيجة تميز النجاح من الفشل وسجّل الرسالة أو اعرضها. وإذا وجب على المستدعي معالجة الخطأ بنفسه فأعد رميه بدلاً من إعادته.",
        ),
      },
      {
        id: "return-in-finally",
        title: bi("Returning from finally overrides results and errors", "الإعادة من finally تستبدل النتائج والأخطاء"),
        wrong: {
          label: "Bug",
          language: "ts",
          code: `function getValue() {
  try {
    return 1;
  } finally {
    return 2; // overrides the try return
  }
}
console.log(getValue()); // 2, and thrown errors would be swallowed too`,
        },
        why: bi(
          "The finally block runs before the pending return or thrown error leaves the function. A return inside finally replaces that outcome, so the original value disappears and a thrown error is silently discarded.",
          "تعمل كتلة finally قبل مغادرة return المعلّق أو الخطأ المرمي للدالة. فاستبدال return داخل finally لتلك النتيجة يزيل القيمة الأصلية ويتجاهل الخطأ المرمي بصمت.",
        ),
        error: "The function returns 2 instead of 1; thrown errors vanish.",
        fix: {
          label: "Fix",
          language: "ts",
          code: `function getValue() {
  let result = 1;
  try {
    return result;
  } finally {
    console.log("cleanup only");
  }
}`,
        },
        fixExplanation: bi(
          "Keep finally free of return and throw statements. Let try or catch decide the result and use finally only for side-effect cleanup.",
          "أبقِ finally خالية من عبارات return وthrow. ودع try أو catch يقرران النتيجة واستخدم finally لتنظيف الآثار الجانبية فقط.",
        ),
      },
    ],
  },
  practice: {
    intro: bi(
      "Write and run both scripts in Node.js, checking the success path and the failure path.",
      "اكتب السكربتين وشغّلهما في Node.js مع فحص مسار النجاح ومسار الفشل.",
    ),
    tasks: [
      {
        id: "loading-flag",
        kind: "code",
        title: bi("Handle rejection and always clear a loading flag", "عالج الرفض وأطفئ علم التحميل دائماً"),
        instructions: [
          bi(
            "Write runWithLoading(task) where task is a function returning a Promise. Set loading = true, await task() inside try, return { ok: true, value }, and in catch return { ok: false, error } using the Error message. Clear loading in finally and print it after every run.",
            "اكتب runWithLoading(task) حيث task دالة تعيد Promise. اضبط loading = true وانتظر task() داخل try وأعد { ok: true, value } وفي catch أعد { ok: false, error } باستخدام رسالة الخطأ. وأطفئ loading في finally واطبعه بعد كل تشغيل.",
          ),
          bi(
            "Test a resolving task and a rejecting task and confirm loading is false for both. Also remove await from the try block once to observe the unhandled rejection, then restore it.",
            "اختبر مهمة ناجحة ومهمة مرفوضة وتأكد من أن loading قيمتها false في الحالتين. واحذف await من كتلة try مرة واحدة لملاحظة الرفض غير المعالج ثم أعدها.",
          ),
        ],
        hints: [
          bi(
            "Always read the message with error instanceof Error ? error.message : String(error).",
            "اقرأ الرسالة دائماً عبر error instanceof Error ? error.message : String(error).",
          ),
          bi(
            "Put loading = false and its console.log in finally; anything after the try/catch/finally runs only after cleanup.",
            "ضع loading = false وconsole.log الخاص به في finally؛ فأي شيء بعد try/catch/finally يعمل فقط بعد التنظيف.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function runWithLoading<T>(task: () => Promise<T>) {
  let loading = true;
  return (async () => {
    try {
      const value = await task();
      return { ok: true as const, value };
    } catch (error) {
      return {
        ok: false as const,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    } finally {
      loading = false;
      console.log("loading:", loading);
    }
  })();
}

const okTask = () => Promise.resolve("profile");
const badTask = () => Promise.reject(new Error("Network down"));
console.log(await runWithLoading(okTask));  // loading: false then { ok: true, value: "profile" }
console.log(await runWithLoading(badTask)); // loading: false then { ok: false, error: "Network down" }`,
        },
        expected: bi(
          "Both calls print loading: false; the first returns ok true with value profile and the second returns ok false with error Network down.",
          "يطبع الاستدعاءان loading: false؛ ويعيد الأول ok بقيمة true مع value profile ويعيد الثاني ok بقيمة false مع error Network down.",
        ),
        verify: bi(
          "Run the script and confirm the loading line appears before each returned result and no unhandled rejection warning appears.",
          "شغّل السكربت وتأكد من ظهور سطر loading قبل كل نتيجة معادة ومن عدم ظهور تحذير رفض غير معالج.",
        ),
      },
      {
        id: "finally-order",
        kind: "code",
        title: bi("Predict and verify try/catch/finally order", "توقع ترتيب try/catch/finally وتحقق منه"),
        instructions: [
          bi(
            "Write runJob(shouldFail) that logs startLoading, sets loading = true, logs job or throws inside try, logs recovered in catch and logs cleanup plus loading = false in finally. Return done on success and recovered on failure, and log the returned value after the call.",
            "اكتب runJob(shouldFail) تطبع startLoading وتضبط loading = true وتطبع job أو ترمي داخل try وتطبع recovered في catch وتطبع cleanup مع loading = false في finally. وأعد done عند النجاح وrecovered عند الفشل واطبع القيمة المعادة بعد الاستدعاء.",
          ),
          bi(
            "Call runJob(false) and runJob(true) and write the exact output order of each before running. Explain why the returned value is printed after cleanup.",
            "استدعِ runJob(false) وrunJob(true) واكتب ترتيب المخرجات الدقيق لكل منهما قبل التشغيل. واشرح لماذا تُطبع القيمة المعادة بعد cleanup.",
          ),
        ],
        hints: [
          bi(
            "finally runs after try or catch finishes but before the function hands its return value to the caller.",
            "يعمل finally بعد انتهاء try أو catch لكن قبل أن تسلّم الدالة قيمة إعادتها إلى المستدعي.",
          ),
          bi(
            "If catch logs recovered and returns a string, the finally cleanup line still comes before that returned string is printed by the outer console.log.",
            "إذا طبعت catch كلمة recovered وأعادت نصاً فسيظل سطر تنظيف finally قبل طباعة النص المعاد بواسطة console.log الخارجي.",
          ),
        ],
        solution: {
          label: "Reference",
          language: "ts",
          code: `function runJob(shouldFail: boolean): string {
  let loading = true;
  try {
    console.log("startLoading", loading);
    if (shouldFail) throw new Error("job failed");
    console.log("job finished");
    return "done";
  } catch (error) {
    console.log("recovered:", error instanceof Error ? error.message : error);
    return "recovered";
  } finally {
    loading = false;
    console.log("cleanup", loading);
  }
}
console.log("result:", runJob(false));
console.log("result:", runJob(true));
// startLoading true / job finished / cleanup false / result: done
// startLoading true / recovered: job failed / cleanup false / result: recovered`,
        },
        expected: bi(
          "Success prints startLoading true, job finished, cleanup false, result: done. Failure prints startLoading true, recovered: job failed, cleanup false, result: recovered.",
          "يطبع النجاح startLoading true ثم job finished ثم cleanup false ثم result: done. ويطبع الفشل startLoading true ثم recovered: job failed ثم cleanup false ثم result: recovered.",
        ),
        verify: bi(
          "Run the script and confirm cleanup false prints before result in both calls, proving finally runs before the return is delivered.",
          "شغّل السكربت وتأكد من طباعة cleanup false قبل result في الاستدعاءين ما يثبت أن finally يعمل قبل تسليم القيمة المعادة.",
        ),
      },
    ],
    rubricIntro: bi(
      "Tick the rubric after both scripts run on success and failure paths and you can explain the output order.",
      "حدّد معايير بعد تشغيل السكربتين على مساري النجاح والفشل وقدرتك على شرح ترتيب المخرجات.",
    ),
  },
  review: {
    quiz: [
      {
        id: "quiz-order",
        kind: "output-prediction",
        prompt: bi("What does this snippet print?", "ماذا تطبع هذه القطعة؟"),
        code: {
          label: "Console",
          language: "ts",
          code: `function run() {
  try {
    return "try";
  } finally {
    console.log("cleanup");
  }
}
console.log(run());`,
        },
        options: [
          {
            text: bi("cleanup then try", "cleanup ثم try"),
            correct: true,
            feedback: bi(
              "Correct. finally logs cleanup before the pending return value try is delivered to console.log.",
              "صحيح. يطبع finally كلمة cleanup قبل تسليم قيمة الإعادة المعلقة try إلى console.log.",
            ),
          },
          {
            text: bi("try then cleanup", "try ثم cleanup"),
            feedback: bi(
              "Incorrect. The return value is not printed until finally finishes, so cleanup appears first.",
              "غير صحيح. لا تُطبع قيمة الإعادة قبل انتهاء finally لذا تظهر cleanup أولاً.",
            ),
          },
          {
            text: bi("cleanup only", "cleanup فقط"),
            feedback: bi(
              "Incorrect. The function still returns try after cleanup runs.",
              "غير صحيح. لا تزال الدالة تعيد try بعد عمل cleanup.",
            ),
          },
          {
            text: bi("try only", "try فقط"),
            feedback: bi(
              "Incorrect. finally always runs when leaving the try block, including on return.",
              "غير صحيح. يعمل finally دائماً عند مغادرة كتلة try بما في ذلك عند return.",
            ),
          },
        ],
      },
      {
        id: "quiz-await",
        kind: "mcq",
        prompt: bi(
          "An async function rejects. Inside an async handler you write try { loadProfile(); } catch (error) { ... } without await. What happens?",
          "ترفض دالة غير متزامنة. وداخل معالج غير متزامن تكتب try { loadProfile(); } catch (error) { ... } دون await. ماذا يحدث؟",
        ),
        options: [
          {
            text: bi(
              "The try block finishes, catch never runs and the rejection surfaces as an unhandled rejection.",
              "تنتهي كتلة try ولا يعمل catch أبداً ويظهر الرفض كرفض غير معالج.",
            ),
            correct: true,
            feedback: bi(
              "Correct. try/catch only catches synchronous throws; a rejected promise must be awaited or returned to reach catch.",
              "صحيح. يلتقط try/catch الرميات المتزامنة فقط؛ والوعد المرفوض يجب انتظاره أو إعادته ليصل إلى catch.",
            ),
          },
          {
            text: bi(
              "catch runs with the rejection reason automatically.",
              "يعمل catch تلقائياً بسبب الرفض.",
            ),
            feedback: bi(
              "Incorrect. Without await or return, the promise is detached from the try block's control flow.",
              "غير صحيح. بدون await أو return ينفصل الوعد عن تدفق تحكم كتلة try.",
            ),
          },
          {
            text: bi(
              "The async handler throws a SyntaxError.",
              "يرمي المعالج غير المتزامن خطأ SyntaxError.",
            ),
            feedback: bi(
              "Incorrect. The code is valid syntax; the problem is runtime rejection routing.",
              "غير صحيح. الكود صالح نحوياً والمشكلة في توجيه الرفض وقت التشغيل.",
            ),
          },
          {
            text: bi(
              "finally does not run because the promise rejected.",
              "لا يعمل finally لأن الوعد رُفض.",
            ),
            feedback: bi(
              "Incorrect. finally runs when the try block completes, even though the rejection itself escapes catch.",
              "غير صحيح. يعمل finally عند اكتمال كتلة try رغم أن الرفض نفسه يهرب من catch.",
            ),
          },
        ],
      },
      {
        id: "quiz-finally",
        kind: "mcq",
        prompt: bi(
          "When does a finally block run?",
          "متى تعمل كتلة finally؟",
        ),
        options: [
          {
            text: bi(
              "Always: after a successful try, after catch handles an error, or before an uncaught error propagates.",
              "دائماً: بعد try الناجحة أو بعد معالجة catch لخطأ أو قبل انتقال خطأ غير ملتقط.",
            ),
            correct: true,
            feedback: bi(
              "Correct. finally is guaranteed on every exit path of try/catch, including return and throw.",
              "صحيح. finally مضمون في كل مسار خروج من try/catch بما في ذلك return وthrow.",
            ),
          },
          {
            text: bi(
              "Only when the try block succeeds.",
              "فقط عندما تنجح كتلة try.",
            ),
            feedback: bi(
              "Incorrect. Cleanup is needed most when the try block fails, so finally also runs after catch.",
              "غير صحيح. التنظيف مطلوب أكثر عند فشل كتلة try لذا يعمل finally أيضاً بعد catch.",
            ),
          },
          {
            text: bi(
              "Only when catch handles an error.",
              "فقط عندما يعالج catch خطأً.",
            ),
            feedback: bi(
              "Incorrect. finally runs after success too.",
              "غير صحيح. يعمل finally بعد النجاح أيضاً.",
            ),
          },
          {
            text: bi(
              "Only when the function contains a return statement.",
              "فقط عندما تحتوي الدالة على عبارة return.",
            ),
            feedback: bi(
              "Incorrect. finally runs regardless of whether the function returns a value.",
              "غير صحيح. يعمل finally بصرف النظر عن إعادة الدالة لقيمة.",
            ),
          },
        ],
      },
      {
        id: "quiz-catch-choice",
        kind: "mcq",
        prompt: bi(
          "Which catch block is the healthiest choice for an operation the UI should report?",
          "أي كتلة catch هي الخيار الأفضل لعملية يجب أن تعرضها الواجهة؟",
        ),
        options: [
          {
            text: bi(
              "Translate the error into a failure result or error state, log it, and rethrow if the caller must handle it.",
              "حوّل الخطأ إلى نتيجة فشل أو حالة خطأ وسجّله وأعد رميه إذا وجب على المستدعي معالجته.",
            ),
            correct: true,
            feedback: bi(
              "Correct. The UI learns about the failure and the error is not silently lost.",
              "صحيح. تتعلم الواجهة بالفشل ولا يُفقد الخطأ بصمت.",
            ),
          },
          {
            text: bi(
              "Leave it empty so the app keeps running.",
              "اتركها فارغة ليكمل التطبيق عمله.",
            ),
            feedback: bi(
              "Incorrect. An empty catch swallows the failure and can make the UI claim success.",
              "غير صحيح. تبتلع catch الفارغة الفشل ويمكن أن تجعل الواجهة تدّعي النجاح.",
            ),
          },
          {
            text: bi(
              "Return the success value so the user is not worried.",
              "أعد قيمة النجاح كي لا يقلق المستخدم.",
            ),
            feedback: bi(
              "Incorrect. Hiding failures prevents retries and misleads users about saved data.",
              "غير صحيح. إخفاء الفشل يمنع إعادة المحاولة ويضلل المستخدمين بشأن البيانات المحفوظة.",
            ),
          },
          {
            text: bi(
              "Wrap the entire app in one try/catch and ignore the error object.",
              "غلّف التطبيق كله في try/catch واحدة وتجاهل كائن الخطأ.",
            ),
            feedback: bi(
              "Incorrect. That hides unexpected bugs and discards the message you need for recovery.",
              "غير صحيح. يخفي ذلك الأخطاء غير المتوقعة ويتجاهل الرسالة التي تحتاجها للتعافي.",
            ),
          },
        ],
      },
    ],
    interview: [
      {
        question: bi(
          "Explain try, catch and finally, including what happens when try returns a value.",
          "اشرح try وcatch وfinally بما في ذلك ما يحدث عندما تعيد try قيمة.",
        ),
        answer: bi(
          "try runs risky code. If it throws, execution jumps to catch, which receives the thrown value in its local binding and can recover, translate the error or rethrow. finally always runs after try succeeds, after catch handles an error, or before an uncaught error leaves the function. When try or catch executes return, the return value is computed first, then finally runs, and then the function returns, so code in finally cannot be skipped by return. Avoid return or throw inside finally because it overrides the pending outcome and can swallow errors.",
          "تشغّل try الكود المحفوف بالمخاطر. وإذا رمى خطأً ينتقل التنفيذ إلى catch الذي يستلم القيمة المرمية في ارتباطه المحلي ويستطيع التعافي أو ترجمة الخطأ أو إعادة الرمي. ويعمل finally دائماً بعد نجاح try أو بعد معالجة catch لخطأ أو قبل مغادرة خطأ غير ملتقط للدالة. وعندما تنفذ try أو catch عبارة return تُحسب قيمة الإعادة أولاً ثم يعمل finally ثم تعود الدالة لذا لا تستطيع عبارة return تخطي كود finally. وتجنّب return أو throw داخل finally لأنهما يستبدلان النتيجة المعلقة ويمكن أن يبتلعا الأخطاء.",
        ),
      },
      {
        question: bi(
          "How do you handle a rejected async operation while guaranteeing a loading flag is cleared?",
          "كيف تعالج عملية غير متزامنة مرفوضة مع ضمان إطفاء علم التحميل؟",
        ),
        answer: bi(
          "Set the loading flag true before try, await the async call inside try, store the result on success, and in catch turn the error into a user-facing error state or failure result. Put the loading reset in finally so it runs whether the awaited promise fulfills, rejects or an early return happens. The key detail is await: calling a promise-returning function inside try without await or return does not route its rejection to catch and produces an unhandled rejection. In promise chains the equivalent is .then().catch().finally(), and if a higher layer must also react, log and rethrow or use try/catch with await there.",
          "اضبط علم التحميل على true قبل try وانتظر الاستدعاء غير المتزامن بـ await داخل try وخزّن النتيجة عند النجاح وحوّل الخطأ في catch إلى حالة خطأ للمستخدم أو نتيجة فشل. وضع إعادة ضبط التحميل في finally ليعمل سواء تحقق الوعد المنتظر أم رُفض أم حدث return مبكر. والتفصيل المهم هو await: فاستدعاء دالة تعيد وعداً داخل try دون await أو return لا يوجّه رفضها إلى catch وينتج رفضاً غير معالجاً. وفي سلاسل الوعود المكافئ هو .then().catch().finally() وإن وجب على طبقة أعلى أن تتفاعل أيضاً فسجّل وأعد الرمي أو استخدم try/catch مع await هناك.",
        ),
      },
    ],
    summary: [
      bi(
        "throw an Error instance to signal failure; the nearest catch receives it and the rest of the try block is skipped.",
        "ارمِ مثيل Error للإشارة إلى الفشل؛ يستلمه أقرب catch وتُتخطى بقية كتلة try.",
      ),
      bi(
        "finally always runs after try or catch and before a pending return or thrown error leaves the function; never put return in finally.",
        "يعمل finally دائماً بعد try أو catch وقبل مغادرة return المعلّق أو الخطأ المرمي للدالة؛ ولا تضع return في finally أبداً.",
      ),
      bi(
        "try/catch only catches awaited or synchronous errors; always await a promise inside try or attach catch to its chain.",
        "يلتقط try/catch الأخطاء المتزامنة أو المنتظرة فقط؛ انتظر الوعد دائماً بـ await داخل try أو أرفق catch بسلسلته.",
      ),
      bi(
        "Use catch to recover with a fallback or error state, and rethrow when callers must know; never swallow errors silently.",
        "استخدم catch للتعافي بقيمة بديلة أو حالة خطأ وأعد الرمي عندما يجب أن يعرف المستدعون؛ ولا تبتلع الأخطاء بصمت أبداً.",
      ),
    ],
    mastery: [
      bi(
        "I can write try/catch/finally blocks and predict their output order with returns and throws.",
        "أستطيع كتابة كتل try/catch/finally وتوقع ترتيب مخرجاتها مع عبارات return وthrow.",
      ),
      bi(
        "I can throw meaningful RangeError or Error objects and handle them with instanceof checks.",
        "أستطيع رمي كائنات RangeError أو Error ذات معنى ومعالجتها بفحوص instanceof.",
      ),
      bi(
        "I can handle an awaited rejection and always clear a loading flag in finally.",
        "أستطيع معالجة رفض منتظر وإطفاء علم التحميل دائماً في finally.",
      ),
      bi(
        "I can spot missing await, swallowed errors, stuck loading flags and return-in-finally bugs.",
        "أستطيع اكتشاف await المفقود والأخطاء المبتلعة وأعلام التحميل العالقة وأخطاء return داخل finally.",
      ),
    ],
  },
};
