export const criteriaAr: Record<string, string> = {
  "TASK. Provide runnable code and expected output.":
    "TASK. قدّم شيفرة قابلة للتشغيل والناتج المتوقع.",
  "Provide one normal-case and one boundary or failure-case example relevant to TITLE.":
    "قدّم مثالًا عاديًا وآخر لحدّ أو حالة فشل في موضوع TITLE.",
  "Demonstrate a state or prop change and verify the rendered result.":
    "غيّر حالة أو خاصية وتحقق من نتيجة العرض.",
  "Predict state preservation by key": "توقّع بقاء الحالة عند تغيير المفتاح.",
  "Identify unnecessary effects": "حدّد التأثيرات غير الضرورية.",
  "Fallback renders": "تأكد من ظهور الواجهة البديلة.",
  "Recovery resets boundary": "أعد ضبط حد الخطأ عند الاسترداد.",
  "Record before and after render counts":
    "سجّل عدد مرات الرسم قبل التعديل وبعده.",
  "Explain tradeoff": "اشرح المكسب والتكلفة.",
  TASK: "TASK",
  "Provide reproducible steps and evidence of the expected result":
    "قدّم خطوات قابلة للتكرار ودليلًا على النتيجة المتوقعة.",
  "Document one relevant limitation or failure case": "وثّق قيدًا أو حالة فشل.",
  "Run the example on Android and verify the relevant interaction or UI state.":
    "شغّل المثال على أندرويد وتحقق من التفاعل أو حالة الواجهة.",
  "Back behavior verified on Android": "اختبر سلوك الرجوع على أندرويد.",
  "Platform branch tested": "اختبر الفرع الخاص بالمنصة.",
  "Long list virtualized": "تحقق من استخدام قائمة افتراضية للبيانات الطويلة.",
  "Short form scrolls": "تحقق من التمرير في النموذج القصير.",
  "Dismiss and confirm work": "جرّب الإلغاء والتأكيد.",
  "Back dismisses modal": "أغلق النافذة بزر الرجوع.",
  "Invalid input blocks submission": "امنع إرسال البيانات غير الصحيحة.",
  "Focus moves predictably and duplicate submissions are prevented":
    "تحقق من انتقال التركيز بترتيب واضح ومنع الإرسال المكرر.",
  "Verify the layout on narrow and wide Android screens.":
    "تحقّق من التخطيط على شاشات أندرويد الضيقة والعريضة.",
  "Both themes readable": "تحقق من قابلية القراءة في السمتين.",
  "System preference respected": "احترم تفضيل النظام.",
  "Arabic text and RTL layout verified":
    "اختبر النص العربي واتجاه اليمين إلى اليسار.",
  "No clipped labels": "تأكد من عدم اقتطاع التسميات.",
  "Screen reader labels verified": "تحقق من التسميات بقارئ الشاشة.",
  "Touch targets and contrast checked": "افحص مساحات اللمس والتباين.",
  "Verify the expected route or state transition and an invalid or reset case.":
    "اختبر الانتقال المتوقع للمسار أو الحالة ثم جرّب مسارًا خاطئًا أو إعادة ضبط.",
  "Cold and warm links work": "افتح الرابط عند بدء التطبيق وأثناء تشغيله.",
  "Invalid parameter handled": "عالج المعامل غير الصالح.",
  "Selector limits subscriptions": "قلّل نطاق الاشتراك باستخدام دالة اختيار.",
  "Server data not duplicated": "تأكد من عدم تكرار بيانات الخادم.",
  "Unknown paths show a recovery screen":
    "اعرض شاشة استرداد للمسارات المجهولة.",
  "Invalid parameters do not crash the app":
    "لا تسمح للمعاملات الخاطئة بتعطيل التطبيق.",
  "Use a controlled response or mock to verify success and failure behavior.":
    "استخدم استجابة مضبوطة أو محاكاة لاختبار النجاح والفشل.",
  "Verify expired access token handling and clear session on failed refresh.":
    "تحقّق من معالجة انتهاء صلاحية رمز الوصول وامسح الجلسة عند فشل التجديد.",
  "Invalid submission blocked": "امنع الإرسال غير الصالح.",
  "Field errors visible": "اعرض أخطاء الحقول.",
  "Abort on cleanup": "ألغِ الطلب عند التنظيف.",
  "Timeout has retry UI": "وفّر واجهة لإعادة المحاولة بعد انقضاء المهلة.",
  "Abort an obsolete request and verify it cannot overwrite newer state.":
    "ألغِ طلبًا قديمًا وتأكد من عجزه عن استبدال الحالة الأحدث.",
  "No tokens in logs": "تأكد من خلو السجلات من الرموز.",
  "Failed refresh signs out": "أنه الجلسة عند فشل التجديد.",
  "Concurrent refresh deduplicated": "امنع تكرار التجديد المتزامن.",
  "CRUD endpoints return documented response shapes":
    "تحقق من تطابق أشكال ردود الإنشاء والقراءة والتعديل والحذف مع التوثيق.",
  "Failure and empty responses can be reproduced":
    "أعد إنتاج الرد الفارغ وحالة الفشل.",
  "Decision documented": "وثّق القرار.",
  "Secrets not stored in plain storage": "لا تحفظ الأسرار في مخزن مكشوف.",
  "Verify stored data after app restart and test a relevant failure case.":
    "تحقق من البيانات بعد إعادة التشغيل واختبر حالة فشل مرتبطة بها.",
  "CRUD works": "اختبر الإنشاء والقراءة والتعديل والحذف.",
  "Migration preserves existing rows":
    "تحقق من حفظ الصفوف السابقة عند الترحيل.",
  "Upgrade a populated old schema without losing existing rows.":
    "رقِّ مخططًا قديمًا مليئًا بالبيانات دون فقد صفوفه.",
  "Use bound parameters": "استخدم معاملات مربوطة في الاستعلام.",
  "Verify joins and aggregates": "تحقق من عمليات الربط والتجميع.",
  "Compare query plans before and after an index":
    "قارن خطط الاستعلام قبل إضافة الفهرس وبعدها.",
  "Offline edits survive restart":
    "تحقق من بقاء تعديلات وضع عدم الاتصال بعد التشغيل.",
  "Reconnect drains the queue without duplicate writes":
    "أفرغ قائمة الانتظار عند عودة الاتصال دون تكرار الكتابة.",
  "Offline changes survive restart":
    "تأكد من بقاء التغييرات المحلية بعد التشغيل.",
  "Duplicate submissions prevented": "امنع تكرار الإرسال.",
  "Conflict policy tested": "اختبر سياسة حل التعارض.",
  "Verify the feature on Android and handle unavailable capability or denied permission where relevant.":
    "اختبر الميزة على أندرويد وعالج عدم توفرها أو رفض الصلاحية عند الحاجة.",
  "Denied permission handled": "عالج رفض الصلاحية.",
  "Notification opens intended screen on supported build":
    "تأكد من فتح الإشعار للشاشة المقصودة في نسخة تدعمه.",
  "No unnecessary background tracking": "تجنّب التتبع غير الضروري في الخلفية.",
  "Unsupported file rejected": "ارفض نوع الملف غير المدعوم.",
  "Temporary file cleanup documented": "وثّق تنظيف الملفات المؤقتة.",
  "Verify the interaction and its final state on Android.":
    "اختبر التفاعل وحالته النهائية على أندرويد.",
  "Animation works on Android": "شغّل الحركة على أندرويد.",
  "Reduced motion respected": "احترم إعداد تقليل الحركة.",
  "Swipe and button both work": "اختبر السحب والزر معًا.",
  "Gesture cancellation handled": "عالج إلغاء الإيماءة.",
  "Dependencies have clear direction": "تحقق من وضوح اتجاه الاعتمادات.",
  "No circular imports": "تجنّب الاستيراد الدائري.",
  "Explain the dependency boundary or design decision with a concrete code example.":
    "اشرح حدود الاعتماد أو قرار التصميم بمثال برمجي واضح.",
  "Domain logic tested independently": "اختبر منطق المجال بصورة مستقلة.",
  "API implementation replaceable":
    "تحقّق من إمكانية استبدال تنفيذ واجهة الخدمة.",
  "No secrets bundled": "تأكد من خلو الحزمة من الأسرار.",
  "User-facing errors are actionable":
    "اعرض للمستخدم أخطاء توضح الإجراء المطلوب.",
  "Document reproduction": "وثّق كيفية إعادة إنتاج المشكلة.",
  "Submit focused diff and regression test":
    "قدّم تعديلًا محددًا واختبارًا يمنع تكرار الخطأ.",
  "Explain review feedback": "اشرح ملاحظات المراجعة.",
  "Provide a reproducible failing case and evidence that the fix or test detects it.":
    "قدّم حالة فشل قابلة للتكرار ودليلًا على أن الاختبار أو الإصلاح يكشفها.",
  "Demonstrate a test failing before a fix and passing afterward.":
    "اعرض فشل الاختبار قبل الإصلاح ونجاحه بعده.",
  "Success and failure flows tested": "اختبر مساري النجاح والفشل.",
  "Repeatable Android test documented": "وثّق اختبار أندرويد قابلًا للتكرار.",
  "Baseline captured": "سجّل القياس المرجعي.",
  "Improvement measured": "قس التحسين.",
  "Lint and typecheck scripts pass": "شغّل فحص الأسلوب والأنواع بنجاح.",
  "Failure blocks validation": "امنع قبول التغييرات عند الفشل.",
  "Record results on emulator and physical Android":
    "سجّل النتائج على المحاكي وعلى جهاز أندرويد فعلي.",
  "Verify startup, navigation and offline recovery":
    "اختبر بدء التشغيل والتنقل والتعافي من انقطاع الاتصال.",
  "Record the build configuration and verification output without exposing signing secrets.":
    "سجّل إعدادات البناء وناتج التحقق دون كشف أسرار التوقيع.",
  "Install the generated preview APK and record the build profile.":
    "ثبّت ملف التجربة الناتج وسجّل ملف إعداد البناء.",
  "Workflow runs on pull request": "شغّل سير العمل عند طلب الدمج.",
  "Secrets excluded": "استبعد الأسرار.",
  "Test error visible": "تأكد من ظهور الخطأ التجريبي.",
  "Sensitive data scrubbed": "أزل البيانات الحساسة.",
  "Internal test plan documented": "وثّق خطة الاختبار الداخلي.",
  "Privacy and data disclosures reviewed": "راجع الخصوصية وإفصاحات البيانات.",
  "Runtime compatibility documented": "وثّق توافق بيئة التشغيل.",
  "Rollback rehearsal recorded": "سجّل تجربة التراجع.",
  "Document compatibility of native dependencies":
    "وثّق توافق المكتبات الأصلية.",
  "Run a development build and verify native functionality":
    "شغّل بناء تطوير وتحقق من الوظائف الأصلية.",
  "Capture relevant logs": "التقط السجلات ذات الصلة.",
  "Identify root cause and verify fix": "حدّد السبب الجذري وتحقق من الإصلاح.",
  "Typed JS interface works on Android":
    "اختبر واجهة جافاسكربت ذات الأنواع على أندرويد.",
  "Handle an error and document rebuild requirements":
    "عالج خطأ ووثّق متطلبات إعادة البناء.",
  "Show runnable repositories and screenshots":
    "اعرض مستودعات قابلة للتشغيل ولقطات للشاشة.",
  "Explain architecture and one debugging story":
    "اشرح المعمارية ومثالًا لتصحيح خطأ.",
  "Solve a small coding task without a tutorial":
    "حلّ مهمة برمجية صغيرة دون اتباع شرح جاهز.",
};
