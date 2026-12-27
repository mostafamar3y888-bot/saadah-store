/**
 * ============================================================
 * إعدادات الربط السحابي — متجر السعادة
 * Firebase (البيانات + تسجيل الدخول) | Supabase (الصور فقط)
 * ============================================================
 * 1. ضع بيانات مشروع Firebase الخاصة بك في FIREBASE_CONFIG.
 * 2. ضع بيانات مشروع Supabase (Project URL + Anon Key) في SUPABASE_CONFIG.
 * 3. يمكنك أيضاً تجربتها أو تعديلها مؤقتاً من داخل الداشبورد ← الإعدادات.
 *    (ملحوظة: لحفظ المفاتيح لكل الأجهزة والزوار، ضعها هنا في هذا الملف).
 */

window.SAADAH_CLOUD_CONFIG = {
    // بيانات مشروع Firebase (Project Settings -> Your Apps -> Web App)
    firebase: {
        apiKey: 'AIzaSyBg-gylp9hD0hPOL1BjATLLKxErmMyGe_k',
        authDomain: 'saadah-store-f70fd.firebaseapp.com',
        projectId: 'saadah-store-f70fd',
        storageBucket: 'saadah-store-f70fd.firebasestorage.app',
        messagingSenderId: '938130260722',
        appId: '1:938130260722:web:ce61ff6185a8259f24c66b',
        measurementId: 'G-DR6SKX2ES2'
    },

    // بيانات مشروع Supabase (Settings -> API) — تُستخدم لرفع وتخزين الصور فقط
    supabase: {
        url: 'https://ezpzsxorphbjruqkchxn.supabase.co',
        anonKey: 'sb_publishable_xAmHfrHoiHnhzyxHf2U3Lg_eKzBr2sO',
        bucket: 'products', // اسم الـ Bucket (اجعله Public)
        folder: 'images'    // المجلد داخل الـ Bucket
    },

    // دومين افتراضي لتحويل "اسم المستخدم" إلى إيميل لـ Firebase Auth
    // مثال: إذا أدخلت اسم المستخدم "admin" سيتم تسجيل الدخول بـ "admin@saadah.store"
    // وإذا أدخلت إيميل كامل (يحتوي على @) سيتم استخدامه كما هو.
    authDomainForUsername: 'saadah.store',

    // نسخة احتياطية اختيارية إلى Google Sheets عند إرسال طلب جديد من المتجر
    googleSheetsBackup: {
        enabled: true,
        scriptUrl: 'https://script.google.com/macros/s/AKfycbw08t4z6Qi8uF-C_EScKNXBvQ5AECw1p7p1YwHQRCCJVf0UrKlDNUECXi9h-NXySdrqhQ/exec'
    }
};

// مفتاح التخزين المحلي لتجاوز الإعدادات من داخل الداشبورد (للتجربة/التعديل السريع)
window.SAADAH_CLOUD_OVERRIDE_KEY = 'saadah_cloud_overrides_v1';

/**
 * تُرجع الإعدادات الفعلية بعد دمج cloud-config.js مع أي قيم محفوظة مؤقتاً في المتصفح
 */
window.getSaadahCloudConfig = function getSaadahCloudConfig() {
    const base = window.SAADAH_CLOUD_CONFIG || {};
    let override = {};
    try {
        const raw = localStorage.getItem(window.SAADAH_CLOUD_OVERRIDE_KEY);
        if (raw) override = JSON.parse(raw) || {};
    } catch {
        override = {};
    }

    const mergedFirebase = Object.assign({}, base.firebase || {}, override.firebase || {});
    const mergedSupabase = Object.assign({}, base.supabase || {}, override.supabase || {});
    const mergedSheets = Object.assign({}, base.googleSheetsBackup || {}, override.googleSheetsBackup || {});

    return {
        firebase: mergedFirebase,
        supabase: mergedSupabase,
        authDomainForUsername: (override.authDomainForUsername || base.authDomainForUsername || 'saadah.store').trim().replace(/^@+/, ''),
        googleSheetsBackup: mergedSheets
    };
};

window.isFirebaseConfigReady = function isFirebaseConfigReady(cfg) {
    const fb = (cfg || window.getSaadahCloudConfig()).firebase || {};
    return Boolean(fb.apiKey && fb.projectId && fb.authDomain && fb.appId);
};

window.isSupabaseConfigReady = function isSupabaseConfigReady(cfg) {
    const sb = (cfg || window.getSaadahCloudConfig()).supabase || {};
    return Boolean(sb.url && sb.anonKey && sb.bucket);
};

/**
 * دالة موحدة لإنشاء/جلب Firebase App بدون تكرار
 */
window.initSaadahFirebase = function initSaadahFirebase(cfg) {
    const effective = cfg || window.getSaadahCloudConfig();
    if (!window.isFirebaseConfigReady(effective)) return null;
    if (typeof window.firebase === 'undefined') return null;

    if (!window.firebase.apps || window.firebase.apps.length === 0) {
        window.firebase.initializeApp(effective.firebase);
    }
    return {
        app: window.firebase.app(),
        auth: typeof window.firebase.auth === 'function' ? window.firebase.auth() : null,
        db: typeof window.firebase.firestore === 'function' ? window.firebase.firestore() : null
    };
};

/**
 * دالة موحدة لإنشاء عميل Supabase لرفع الصور
 */
window.createSaadahSupabase = function createSaadahSupabase(cfg) {
    const effective = cfg || window.getSaadahCloudConfig();
    if (!window.isSupabaseConfigReady(effective)) return null;
    if (typeof window.supabase === 'undefined' || typeof window.supabase.createClient !== 'function') return null;
    return window.supabase.createClient(effective.supabase.url, effective.supabase.anonKey);
};

/**
 * يحوّل اسم المستخدم إلى إيميل لـ Firebase Authentication
 */
window.resolveSaadahAuthEmail = function resolveSaadahAuthEmail(usernameOrEmail, domainOverride) {
    const clean = String(usernameOrEmail || '').trim().toLowerCase();
    if (!clean) return '';
    if (clean.includes('@')) return clean;
    const domain = (domainOverride || window.getSaadahCloudConfig().authDomainForUsername || 'saadah.store')
        .trim()
        .replace(/^@+/, '');
    return `${clean}@${domain}`;
};
