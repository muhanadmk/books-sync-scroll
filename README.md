# مستعرض القرآن المتزامن

هذا المشروع مبني باستخدام Angular و Tailwind CSS.

## التشغيل

1. تأكد من تثبيت [Node.js](https://nodejs.org/).
2. قم بتشغيل الأمر التالي لتثبيت المكتبات اللازمة:
   ```bash
   npm install
   ```
3. قم بتشغيل المشروع:
   ```bash
   npm start
   ```

## ملاحظة
يجب وضع ملفات الـ PDF في مجلد `src/assets/pdf/` وتعديل المسارات في `src/app/app.ts` إذا لزم الأمر، أو إنشاء مجلد `pdf` في `src` وإضافته إلى `assets` في ملف `angular.json`.
لقد قمت بضبط `angular.json` ليبحث عن الملفات في `src/assets`.
