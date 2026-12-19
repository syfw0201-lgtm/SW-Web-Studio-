SW WEB STUDIO — النسخة النهائية
================================

محتويات الحزمة:
- index.html / style.css / main.js: الموقع الرئيسي.
- translations.js: الترجمة العربية والإنجليزية.
- admin.html / admin.css / admin.js: لوحة الإدارة.
- manifest.json / service-worker.js / assets/icons: دعم التثبيت كتطبيق PWA.
- supabase-config.js: إعدادات Supabase العامة (Publishable key فقط).
- supabase-offers-migration.sql: إنشاء جدول العروض وإضافة حقول الترجمة.

طريقة النشر على GitHub Pages:
1) خذ نسخة احتياطية من المستودع القديم قبل الحذف.
2) ارفع كل محتويات هذا المجلد إلى جذر المستودع (Root)، وليس المجلد نفسه.
3) تأكد أن index.html وmanifest.json وservice-worker.js في جذر المستودع.
4) من Settings > Pages اختر Deploy from a branch ثم main و /(root).
5) افتح رابط الموقع عبر HTTPS.

إعداد قاعدة البيانات:
1) افتح https://supabase.com/dashboard/project/rvfavfiqbmdpbaonudwr
2) افتح SQL Editor وشغّل ملف supabase-offers-migration.sql مرة واحدة.
3) أنشئ مستخدم المدير من Authentication > Users ببريد إلكتروني وكلمة مرور جديدين.
4) أضف بريده لقائمة المديرين بتشغيل:
   insert into public.sw_admin_allowlist (email)
   values (lower('YOUR_MANAGER_EMAIL'))
   on conflict (email) do nothing;
5) افتح /admin.html وسجّل الدخول بالبريد وكلمة المرور.

مهم بخصوص اسم المدير:
- الاسم الظاهر الافتراضي: سيف وليد، ويمكن تعديله من الإعدادات.
- تسجيل الدخول الحالي يستخدم بريد Supabase وكلمة المرور، وليس الاسم الظاهر؛ لا يمكن تحويل الاسم إلى اسم دخول مستقل بأمان دون إعداد إضافي في الخادم.
- تغيير كلمة المرور من لوحة الإدارة يتم عبر Supabase Auth.
- لا تستخدم كلمة المرور التي أرسلتها في المحادثة؛ اختر كلمة مرور جديدة وفريدة.

التثبيت كتطبيق:
- Android/Chrome: افتح الموقع من Chrome ثم قائمة ⋮ > Install app / تثبيت التطبيق.
- iPhone: افتح الموقع من Safari ثم Share > Add to Home Screen.
- يجب أن يكون الموقع منشورًا على HTTPS حتى يعمل التثبيت وService Worker.
- أول زيارة تحتاج اتصال إنترنت لتحميل الملفات. البيانات الحية من Supabase تحتاج اتصالًا بالإنترنت.

ملاحظات:
- لا تحذف supabase-config.js؛ يحتوي رابط المشروع ومفتاح Publishable العام فقط.
- لا تضع Service Role key أو كلمات مرور في ملفات GitHub.
- إذا كان اسم جدول أو سياسة RLS في مشروعك مختلفًا، راجع خطأ Supabase قبل إعادة تشغيل SQL.
- GitHub Pages لا يستضيف خادمًا خلفيًا؛ لذلك لا تضع أسرارًا في ملفات الواجهة.
