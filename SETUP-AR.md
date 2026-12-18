# تشغيل موقع SW Web Studio وربطه بمشروع Supabase

## تم إنجازه بالفعل
- إنشاء مشروع Supabase مستقل باسم `SW-Web-Studio`.
- إنشاء جداول المشاريع والخدمات والرسائل وإعدادات الموقع وقائمة المديرين.
- تفعيل Row Level Security وسياسات الوصول.
- إنشاء مساحة تخزين صور الأعمال `sw-portfolio`.
- ربط `supabase-config.js` برابط المشروع وPublishable key.

## 1) رفع ملفات الموقع
ارفع محتويات هذا المجلد إلى جذر مستودع GitHub Pages، مع الحفاظ على مجلد `assets`.

## 2) تجهيز حساب المدير (خطوة متبقية)
لم يتم تحديد بريد المدير بعد، لذلك لم أضفه إلى قائمة الصلاحيات.
1. افتح لوحة المشروع: https://supabase.com/dashboard/project/rvfavfiqbmdpbaonudwr
2. ادخل إلى Authentication ثم Users وأنشئ مستخدمًا بالبريد الذي سيستخدمه المدير.
3. افتح SQL Editor ونفّذ الأمر التالي بعد استبدال البريد:

```sql
insert into public.sw_admin_allowlist (email)
values (lower('YOUR_MANAGER_EMAIL'))
on conflict (email) do nothing;
```

4. افتح موقعك ثم صفحة `admin.html` وسجّل الدخول بنفس البريد وكلمة المرور.

## 3) روابط المشروع
- Supabase Dashboard: https://supabase.com/dashboard/project/rvfavfiqbmdpbaonudwr
- Project URL: https://rvfavfiqbmdpbaonudwr.supabase.co
- Admin page بعد النشر: `https://YOUR-SITE/admin.html`

## ملاحظات مهمة
- المفتاح الموجود في `supabase-config.js` هو Publishable key المخصص للاستخدام في المتصفح.
- لا تضع Service Role key أو Secret key في ملفات الموقع.
- المشروع لا ينشر الملفات على GitHub تلقائيًا. يجب رفع الملفات إلى المستودع حتى تظهر النسخة الجديدة على الموقع.
- لوحة الإدارة الحالية تدير المشاريع والخدمات وتعرض الرسائل. نموذج التواصل الحالي في الصفحة يفتح واتساب مباشرة، ولا يرسل الرسائل إلى قاعدة البيانات بعد.
- قسم الترجمة الإنجليزية وزر اللغة يحتاجان استكمالًا؛ الموقع الحالي عربي افتراضيًا.
