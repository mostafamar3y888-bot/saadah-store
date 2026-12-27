# دليل ربط لوحة التحكم والمتجر بـ Firebase + Supabase

هذا الدليل يشرح خطوات تشغيل النظام بالكامل:
- **Firebase Authentication**: تسجيل الدخول بـ **اسم المستخدم + كلمة السر**
- **Firebase Cloud Firestore**: الطلبات، المنتجات، الإعدادات (تحديث لحظي)
- **Supabase Storage**: رفع وتخزين **صور المنتجات فقط**
- **Google Sheets**: يبقى كنسخة احتياطية اختيارية

---

## أولاً: إعداد Firebase (البيانات + الدخول)

1. ادخل على [Firebase Console](https://console.firebase.google.com/) وأنشئ مشروعاً جديداً (أو استخدم مشروعك الحالي).
2. أضف تطبيق ويب (**Web App `</>`**) وانسخ بيانات `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
3. فعّل **Authentication**:
   - من القائمة: **Build → Authentication → Sign-in method**
   - فعّل **Email/Password**
   - من تبويب **Users** اضغط **Add user** وأنشئ حساب المدير بصيغة:
     - الإيميل: `admin@saadah.store` (أو أي اسم مستخدم `@saadah.store`)
     - كلمة السر: اختر كلمة سر قوية (6 أحرف فأكثر)
   - *في صفحة الدخول (`store.admin.html` أو `/store.admin`) اكتب اسم المستخدم فقط: `admin` وكلمة السر، وهيتم تحويله تلقائياً إلى `admin@saadah.store`!*
4. فعّل **Cloud Firestore**:
   - من القائمة: **Build → Firestore Database → Create database** (وضع Production).
   - من تبويب **Rules** الصق القواعد التالية ثم اضغط **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // الطلبات: أي عميل ينشئ طلب جديد، المدير المسجّل فقط يقرأ ويعدّل ويحذف
    match /orders/{orderId} {
      allow create: if request.resource.data.keys().hasAll(['OrderRef','Name','Phone','Total'])
                    && request.resource.data.Status == 'جديد';
      allow read, update, delete: if request.auth != null;
    }
    // المنتجات والإعدادات: القراءة للمتجر، والتعديل للمدير فقط
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /settings/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    // الزيارات: أي زائر يسجّل زيارة جديدة فقط، والمدير المسجّل فقط يقرأها
    match /visits/{visitId} {
      allow create: if request.resource.data.keys().hasAll(['date', 'visitorId', 'isUnique'])
                    && request.resource.data.visitorId is string
                    && request.resource.data.date is string;
      allow read, delete: if request.auth != null;
    }
  }
}
```

---

## ثانياً: إعداد Supabase (الصور فقط)

1. ادخل على [Supabase](https://supabase.com/dashboard) وأنشئ مشروعاً جديداً.
2. من **SQL Editor** شغّل الأمر التالي لإنشاء Bucket عام للصور مع السياسات اللازمة:

```sql
-- 1. إنشاء bucket باسم products (Public)
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

-- 2. السماح بعرض الصور للجميع
create policy "Public read product images"
on storage.objects for select
using (bucket_id = 'products');

-- 3. السماح برفع/تعديل/حذف الصور من الداشبورد
create policy "Allow upload product images"
on storage.objects for insert
with check (bucket_id = 'products');

create policy "Allow update product images"
on storage.objects for update
using (bucket_id = 'products');

create policy "Allow delete product images"
on storage.objects for delete
using (bucket_id = 'products');
```

> **ملاحظة أمنية مهمة:** لأن تسجيل الدخول يتم على Firebase (وليس Supabase Auth)، فسياسات الرفع/الحذف هنا تعتمد على الـ `anon` key. لمزيد من الأمان لاحقاً، يمكنك ربط التحقق من JWT أو رفع الصور عبر Edge Function/Server endpoint عند الحاجة.

3. من **Project Settings → API** انسخ:
   - `Project URL`
   - `anon public` key

---

## ثالثاً: وضع المفاتيح في المشروع

افتح ملف [`cloud-config.js`](cloud-config.js) وضع بياناتك في `firebase` و `supabase`:

```javascript
firebase: {
    apiKey: 'AIza...',
    authDomain: 'your-project.firebaseapp.com',
    projectId: 'your-project',
    storageBucket: 'your-project.firebasestorage.app',
    messagingSenderId: '1234567890',
    appId: '1:1234567890:web:abc...'
},
supabase: {
    url: 'https://xxxx.supabase.co',
    anonKey: 'eyJhbGciOi...',
    bucket: 'products',
    folder: 'images'
},
```

*(تقدر أيضاً تجربة المفاتيح فوراً من زر **إعداد مفاتيح Firebase و Supabase** داخل شاشة الدخول في `store.admin.html`، وبعد ما تتأكد أن كل شيء شغال انقلها لملف `cloud-config.js` عشان تشتغل لكل الأجهزة والزوار).*

---

## رابعاً: أول تشغيل بعد الربط

1. افتح `store.admin.html` (أو `/store.admin` بعد النشر) وسجّل الدخول بـ `admin` + كلمة السر.
2. ادخل قسم **المنتجات والباقات** واضغط **رفع الافتراضية (6)** لاستيراد المنتجات الـ 6 الحالية إلى Firestore.
3. بعد ذلك تقدر تعدّل أي منتج وترفع صورته الجديدة مباشرة على **Supabase Storage**، وهتتحدث فوراً في صفحة المتجر `index.html`!
4. أي طلب جديد من `index.html` سيظهر **لحظياً** في الداشبورد، مع إبقاء Google Sheets كنسخة احتياطية اختيارية (تتحكم فيها من **الإعدادات والربط**).
