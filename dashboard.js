// ==========================================
// 1. Constants & Default Seed Catalog
// ==========================================
const STORAGE_DEMO_ORDERS_KEY = 'saadah_dash_demo_orders_v2';
const STORAGE_DEMO_PRODUCTS_KEY = 'saadah_dash_demo_products_v2';
const STORAGE_DEMO_HERO_KEY = 'saadah_dash_demo_hero_v1';
const STORAGE_DEMO_CONTENT_KEY = 'saadah_dash_demo_content_v1';
const STORAGE_STORE_PREFS_KEY = 'saadah_dash_store_prefs_v2';
const OWNER_SECRETS_PIN = '100050006000';
const STATUSES = ['جديد', 'مؤكد', 'قيد الشحن', 'مكتمل', 'ملغي'];

const DEFAULT_STORE_CONTENT = {
    tickerEnabled: true,
    tickerItems: [
        'توصيل سريع لجميع مناطق ومحافظات المملكة',
        'الدفع عند الاستلام بكل أمان',
        'تغليف سري وآمن 100%',
        'استبدال سهل للتالف أو الخطأ'
    ],
    coupons: [],
    reviews: [],
    faqs: []
};

const DEFAULT_HERO_CONFIG = {
    productId: 'advanced',
    tier: 2,
    btnText: 'اطلب هذه المجموعة الحين',
    useCustomImage: false,
    customImage: '',
    customImagePath: '',
    floatTitle: '',
    floatSub: '',
    topTitle: 'تغليف سري ومحكم',
    topSub: 'خصوصية وأمان تام'
};

const DEFAULT_PRODUCTS_SEED = [
    {
        id: 'basic',
        sheetKey: 'Basic',
        name: 'المجموعة الأساسية — كريم CAIQING',
        badge: 'الأكثر طلباً — الأنسب للبداية',
        category: 'bestseller',
        shortDesc: 'كريم للعناية الرجالية مصمّم للمساعدة على تأخير القذف وإطالة المدة ودعم الثقة والراحة وقت العلاقة، بقوام خفيف وسريع الامتصاص (50 مل).',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-1.jpeg',
        imagePath: 'images/product-1.jpeg',
        contents: [
            'عبوة كريم CAIQING للرجال بحجم 50 مل بتغليف أصلي محكم',
            'يساعد على تأخير القذف ودعم الاستمرارية والراحة أثناء العلاقة',
            'تغليف شحن سري وآمن ما يوضح محتوى الطلب أبداً'
        ],
        usage: 'تُوضع كمية بسيطة قبل الوقت المناسب مع تدليك خفيف حسب الإرشادات المكتوبة على العبوة، ويُحفظ بعيداً عن الحرارة والضوء.',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 155, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 189, qtyPacks: 2 },
            3: { label: '3 حبات', sheetLabel: '3 Packs', price: 230, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 1
    },
    {
        id: 'basic2',
        sheetKey: 'Basic2',
        name: 'المجموعة الأساسية 2 — كريم XXXL',
        badge: 'إصدار مميز',
        category: 'value',
        shortDesc: 'كريم موضعي للعناية اليومية بالرجال، يساعد على ترطيب البشرة ودعم الشعور بالامتلاء والحيوية وتعزيز الثقة بالنفس (50 مل).',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-2.jpeg',
        imagePath: 'images/product-2.jpeg',
        contents: [
            'عبوة كريم XXXL African Size بحجم 50 مل بتغليف أصلي',
            'يدعم العناية اليومية والمرونة والترطيب ويزيد الإحساس بالثقة',
            'تغليف سري ومبطّن للحماية الكاملة أثناء الشحن'
        ],
        usage: 'للاستخدام الخارجي فقط حسب الإرشادات المطبوعة على العبوة، ويُفضّل تجربته على جزء صغير من الجلد أول مرة للتأكد من ملاءمته لبشرتك.',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 155, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 189, qtyPacks: 2 },
            3: { label: '3 حبات', sheetLabel: '3 Packs', price: 230, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 2
    },
    {
        id: 'special',
        sheetKey: 'Special',
        name: 'المجموعة الخاصة — بخاخ فيجا 50000',
        badge: 'عرض اقتصادي',
        category: 'value',
        shortDesc: 'بخاخ موضعي بفيتامين E يساعد على تأخير القذف وتقليل الحساسية الزايدة عشان تعيش لحظتك بهدوء وتحكم أطول — سهل وسريع بالاستخدام.',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-5.jpeg',
        imagePath: 'images/product-5.jpeg',
        contents: [
            'عبوة بخاخ Super VIGA 50000 مع فيتامين E مغلفة أصلياً',
            'يساعد على تأخير القذف ومنحك تحكم وهدوء أكبر وقت العلاقة',
            'تغليف خارجي سري غير كاشف للمحتوى نهائياً'
        ],
        usage: 'رشة خفيفة حسب الإرشادات المرفقة قبل الاستخدام، للاستخدام الخارجي فقط ويُحفظ بعيداً عن متناول الأطفال.',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 125, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 170, qtyPacks: 2 },
            3: { label: '3 حبات', sheetLabel: '3 Packs', price: 210, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 3
    },
    {
        id: 'diamond',
        sheetKey: 'Diamond',
        name: 'المجموعة الماسية — كبسولات راعي الغنم',
        badge: 'ترشيح العملاء',
        category: 'bestseller',
        shortDesc: 'كبسولات مخصصة للرجال تساعد على دعم الانتصاب والنشاط، وتحافظ على القوة والطاقة، وتساهم في تأخير القذف المبكر وتعزز ثقتك بنفسك.',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-6.jpeg',
        imagePath: 'images/product-6.jpeg',
        contents: [
            'عبوة كبسولات راعي الغنم الألماني مختومة وأصلية',
            'تدعم الانتصاب، النشاط والحيوية، وتساعد في تأخير القذف المبكر',
            'تغليف شحن سري وآمن مع فحص كامل قبل الإرسال'
        ],
        usage: 'تُؤخذ حسب الإرشادات المدونة على العبوة فقط. يُنصح باستشارة طبيب أو صيدلي لو عندك أمراض مزمنة أو تستخدم أدوية ثانية (خاصة القلب أو الضغط).',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 145, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 190, qtyPacks: 2 },
            3: { label: '3 حبات', sheetLabel: '3 Packs', price: 235, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 4
    },
    {
        id: 'advanced',
        sheetKey: 'Advanced',
        name: 'المجموعة المتقدمة — تيتان جيل',
        badge: 'باقة VIP',
        category: 'bestseller',
        shortDesc: 'جيل موضعي للرجال سريع الامتصاص يساعد على دعم الانتصاب وإطالة مدة العلاقة وزيادة الحيوية والرغبة مع إحساس بالراحة والمرونة.',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-3.jpeg',
        imagePath: 'images/product-3.jpeg',
        contents: [
            'عبوة تيتان جيل (Titan Gel) أصلية ومغلقة بإحكام',
            'يدعم الانتصاب والمرونة ويساعد على إطالة مدة العلاقة وزيادة النشاط',
            'تغليف سري ومؤمّن بالكامل للشحن لكل مناطق المملكة'
        ],
        usage: 'للاستخدام الخارجي للبالغين فقط (+18) طبقاً للتعليمات المرفقة على العبوة، ويُحفظ في مكان بارد وجاف.',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 120, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 175, qtyPacks: 2 },
            3: { label: '3 حبات (VIP)', sheetLabel: '3 Packs', price: 200, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 5
    },
    {
        id: 'premium',
        sheetKey: 'Premium',
        name: 'المجموعة المميزة — كريم ماكس مان',
        badge: 'عناية خاصة',
        category: 'value',
        shortDesc: 'كريم موضعي للرجال يجمع بين دعم الانتصاب والمساعدة على تأخير القذف، مناسب للي يدورون على أداء أقوى وتحكم أفضل وثقة أعلى.',
        image: 'https://ezpzsxorphbjruqkchxn.supabase.co/storage/v1/object/public/products/images/product-4.jpeg',
        imagePath: 'images/product-4.jpeg',
        contents: [
            'عبوة كريم ماكس مان (Maxman) بتغليف أصلي مغلق',
            'يدعم الانتصاب ويساعد على تأخير القذف لزيادة الثقة والأداء',
            'تغليف خاص وسري لا يظهر محتوى الطرد نهائياً'
        ],
        usage: 'للاستخدام الخارجي فقط حسب الإرشادات المكتوبة على العبوة. يُنصح بإيقاف الاستخدام في حال ملاحظة أي تحسس على الجلد.',
        tiers: {
            1: { label: 'حبة وحدة', sheetLabel: '1 Pack', price: 120, qtyPacks: 1 },
            2: { label: 'حبتين', sheetLabel: '2 Packs', price: 175, qtyPacks: 2 },
            3: { label: '3 حبات', sheetLabel: '3 Packs', price: 200, qtyPacks: 3 }
        },
        active: true,
        sortOrder: 6
    }
];

function cloneSeedProducts() {
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS_SEED));
}

function buildDemoOrders() {
    const today = new Date();
    const dStr = (daysAgo, hh, mm) => {
        const d = new Date(today);
        d.setDate(d.getDate() - daysAgo);
        const yyyy = d.getFullYear();
        const mo = String(d.getMonth() + 1).padStart(2, '0');
        const da = String(d.getDate()).padStart(2, '0');
        return {
            str: `${yyyy}-${mo}-${da} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:00`,
            ms: d.getTime()
        };
    };
    const mk = (id, ref, days, hh, mm, status, name, phone, region, city, addr, product, qty, total, src, camp, content, lp) => {
        const t = dStr(days, hh, mm);
        return { docId: id, OrderRef: ref, CreatedAt: t.str, createdAtMs: t.ms, Status: status, Name: name, Phone: phone, Region: region, City: city, Address: addr, Product: product, TotalQty: String(qty), Total: total, PaymentMethod: 'الدفع عند الاستلام', UTM_Source: src, UTM_Campaign: camp, UTM_Content: content, LandingProduct: lp };
    };
    return [
        mk('demo-1', '#SA-8421', 0, 14, 22, 'جديد', 'فهد عبدالله العتيبي', '0551234890', 'منطقة الرياض', 'الرياض', 'حي العليا - شارع التحلية - عمارة 14', 'Basic - 2 Packs x1 (189 SAR)', 1, '189 SAR', 'tiktok', 'ksa_offer_1', 'vid_delay_1', 'basic'),
        mk('demo-2', '#SA-8419', 0, 11, 5, 'جديد', 'خالد سعيد الدوسري', '0504456123', 'المنطقة الشرقية', 'الدمام', 'حي الشاطئ - قرب الواجهة', 'Diamond - 3 Packs x1 (235 SAR)', 1, '235 SAR', 'snapchat', 'east_caps_2', 'story_3', 'diamond'),
        mk('demo-3', '#SA-8398', 1, 20, 41, 'مؤكد', 'سلطان محمد الحربي', '0547781234', 'منطقة مكة المكرمة', 'جدة', 'حي الروضة - شارع صاري', 'Special - 2 Packs x1 (170 SAR)', 1, '170 SAR', 'tiktok', 'ksa_offer_1', 'vid_viga_2', 'special'),
        mk('demo-4', '#SA-8374', 1, 16, 12, 'قيد الشحن', 'عبدالله ناصر القحطاني', '0569912045', 'منطقة عسير', 'خميس مشيط', 'حي الخالدية - قرب المسجد الكبير', 'Advanced - 3 Packs x1 (200 SAR)', 1, '200 SAR', 'meta', 'titan_cpa', 'reel_1', 'advanced'),
        mk('demo-5', '#SA-8350', 2, 19, 30, 'مكتمل', 'ماجد علي الغامدي', '0532201987', 'منطقة مكة المكرمة', 'الطائف', 'حي شهار - شارع الستين', 'Basic - 3 Packs x1 (230 SAR)', 1, '230 SAR', 'tiktok', 'ksa_offer_1', 'vid_delay_1', 'basic'),
        mk('demo-6', '#SA-8322', 2, 13, 18, 'مكتمل', 'تركي سالم الشمري', '0598834210', 'منطقة الرياض', 'الخرج', 'حي النهضة - طريق الملك فهد', 'Premium - 2 Packs x1 (175 SAR)', 1, '175 SAR', 'snapchat', 'maxman_ksa', 'snap_1', 'premium'),
        mk('demo-7', '#SA-8301', 3, 21, 50, 'ملغي', 'بندر حمد المطيري', '0583341122', 'منطقة القصيم', 'بريدة', 'حي الصفراء', 'Basic2 - 1 Pack x1 (155 SAR)', 1, '155 SAR', 'instagram', 'ig_retarget', 'post_1', 'basic2'),
        mk('demo-8', '#SA-8287', 3, 10, 44, 'مكتمل', 'فهد عبدالله العتيبي', '0551234890', 'منطقة الرياض', 'الرياض', 'حي العليا - شارع التحلية - عمارة 14', 'Diamond - 2 Packs x1 (190 SAR)', 1, '190 SAR', 'tiktok', 'diamond_retarget', 'vid_2', 'diamond'),
        mk('demo-9', '#SA-8260', 4, 18, 9, 'مؤكد', 'عمر سعد الزهراني', '0507718822', 'منطقة المدينة المنورة', 'المدينة المنورة', 'حي العوالي - قرب الدائري', 'Basic - 2 Packs x1 (189 SAR) | Special - 1 Pack x1 (125 SAR)', 2, '314 SAR', 'snapchat', 'east_caps_2', 'story_1', 'basic'),
        mk('demo-10', '#SA-8241', 5, 15, 33, 'مكتمل', 'نواف إبراهيم العنزي', '0559987412', 'المنطقة الشرقية', 'الخبر', 'حي العقربية - شارع الأمير حمود', 'Advanced - 2 Packs x1 (175 SAR)', 1, '175 SAR', '', '', '', 'advanced')
    ];
}

// ==========================================
// 2. Cloud Runtime State
// ==========================================
let cloudConfig = window.getSaadahCloudConfig ? window.getSaadahCloudConfig() : { firebase: {}, supabase: {}, authDomainForUsername: 'saadah.store', googleSheetsBackup: {} };
let fbServices = null; // { app, auth, db }
let supabaseClient = null;
let currentUser = null;
let isDemoMode = false;

let orders = [];
let products = [];
let visits = [];
let heroConfig = Object.assign({}, DEFAULT_HERO_CONFIG);
let storeContent = JSON.parse(JSON.stringify(DEFAULT_STORE_CONTENT));
let pendingHeroImageFile = null;
let ownerSecretsUnlocked = false;
let dateRangeState = { range: 'all', from: '', to: '' };
let ordersInitializedOnce = false;
let knownOrderIds = new Set();
let storeSettings = loadLocalStorePrefs();
let unsubscribeOrders = null;
let unsubscribeProducts = null;
let unsubscribeVisits = null;
let activeDetailOrderRef = null;
let editingProductId = null;
let pendingProductImageFile = null;
let charts = {};

function loadLocalStorePrefs() {
    const backup = cloudConfig.googleSheetsBackup || {};
    const defaults = {
        whatsapp: '966579161644',
        sheetsBackupEnabled: Boolean(backup.enabled),
        sheetsScriptUrl: backup.scriptUrl || '',
        soundAlerts: true,
        pixels: { metaPixelId: '', tiktokPixelId: '', snapPixelId: '' }
    };
    try {
        const raw = localStorage.getItem(STORAGE_STORE_PREFS_KEY);
        if (raw) {
            const p = JSON.parse(raw);
            return {
                whatsapp: p.whatsapp || defaults.whatsapp,
                sheetsBackupEnabled: typeof p.sheetsBackupEnabled === 'boolean' ? p.sheetsBackupEnabled : defaults.sheetsBackupEnabled,
                sheetsScriptUrl: p.sheetsScriptUrl || defaults.sheetsScriptUrl,
                soundAlerts: typeof p.soundAlerts === 'boolean' ? p.soundAlerts : true,
                pixels: Object.assign({}, defaults.pixels, p.pixels || {})
            };
        }
    } catch {}
    return defaults;
}

function saveLocalStorePrefs() {
    try { localStorage.setItem(STORAGE_STORE_PREFS_KEY, JSON.stringify(storeSettings)); } catch {}
}

function initCloudClients() {
    cloudConfig = window.getSaadahCloudConfig();
    fbServices = window.isFirebaseConfigReady(cloudConfig) ? window.initSaadahFirebase(cloudConfig) : null;
    supabaseClient = window.isSupabaseConfigReady(cloudConfig) ? window.createSaadahSupabase(cloudConfig) : null;
    updateCloudStatusBadges();
}

function updateCloudStatusBadges() {
    const fbReady = Boolean(fbServices && fbServices.auth && fbServices.db);
    const sbReady = Boolean(supabaseClient);

    const authFbPill = document.getElementById('authFbPill');
    const authSbPill = document.getElementById('authSbPill');
    const authDomainHint = document.getElementById('authDomainHint');
    const productsSbStatus = document.getElementById('productsSbStatus');

    if (authFbPill) {
        authFbPill.className = `cloud-pill ${fbReady ? '' : 'warn'}`;
        authFbPill.innerHTML = `<i class="fas fa-fire"></i> Firebase: ${fbReady ? 'جاهز' : 'غير مهيأ'}`;
    }
    if (authSbPill) {
        authSbPill.className = `cloud-pill ${sbReady ? '' : 'warn'}`;
        authSbPill.innerHTML = `<i class="fas fa-image"></i> Supabase: ${sbReady ? 'جاهز' : 'غير مهيأ'}`;
    }
    if (authDomainHint) {
        authDomainHint.textContent = `admin@${cloudConfig.authDomainForUsername || 'saadah.store'}`;
    }
    if (productsSbStatus) {
        productsSbStatus.innerHTML = sbReady
            ? '<i class="fas fa-circle-check" style="color:#059669;"></i> Supabase: متصل'
            : '<i class="fas fa-triangle-exclamation" style="color:#b45309;"></i> Supabase: غير مهيأ';
    }
}

// ==========================================
// 3. Utility Helpers
// ==========================================
function parseAmount(str) {
    const cleaned = String(str || '').replace(/[^\d.]/g, '');
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? num : 0;
}

function parseQty(order) {
    const q = parseInt(order.TotalQty, 10);
    return Number.isFinite(q) && q > 0 ? q : 1;
}

function formatSAR(amount) {
    return `${Math.round(amount).toLocaleString('en-US')} ريال`;
}

function escapeHTML(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

function cleanSource(src) {
    const s = String(src || '').trim().toLowerCase();
    return s || 'direct';
}

function sourceDisplay(src) {
    const map = { direct: 'مباشر', tiktok: 'TikTok', snapchat: 'Snapchat', meta: 'Meta', instagram: 'Instagram' };
    return map[src] || src;
}

function formatPhoneForWA(phone) {
    const digits = String(phone || '').replace(/[^\d]/g, '');
    if (/^05\d{8}$/.test(digits)) return '966' + digits.slice(1);
    if (/^5\d{8}$/.test(digits)) return '966' + digits;
    if (/^9665\d{8}$/.test(digits)) return digits;
    return digits;
}

function buildOrderWhatsAppURL(order) {
    const waPhone = formatPhoneForWA(order.Phone);
    const msg = `السلام عليكم ${order.Name || ''}، معك فريق متجر السعادة بخصوص طلبك رقم ${order.OrderRef}\nالمنتجات: ${order.Product}\nالإجمالي عند الاستلام: ${formatSAR(parseAmount(order.Total))}\nالمدينة: ${order.City || order.Region || ''}\nهل يناسبك نؤكد الطلب ونبدأ التجهيز والشحن؟`;
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;
}

function isSupabaseUrl(url) {
    return /supabase\.co\/storage/i.test(String(url || ''));
}

function mapFirebaseAuthError(err) {
    const code = err?.code || '';
    const map = {
        'auth/invalid-credential': 'اسم المستخدم أو كلمة السر غير صحيحة.',
        'auth/user-not-found': 'اسم المستخدم غير مسجّل في Firebase Authentication.',
        'auth/wrong-password': 'كلمة السر غير صحيحة.',
        'auth/invalid-email': 'صيغة اسم المستخدم/الإيميل غير صحيحة.',
        'auth/too-many-requests': 'محاولات كثيرة متتالية، انتظر قليلاً ثم أعد المحاولة.',
        'auth/network-request-failed': 'تعذّر الاتصال بالإنترنت أو خوادم Firebase.',
        'auth/user-disabled': 'هذا الحساب معطّل في Firebase Console.',
        'auth/requires-recent-login': 'يرجى تسجيل الخروج ثم الدخول مجدداً لتغيير كلمة السر.',
        'auth/weak-password': 'كلمة السر ضعيفة — يجب أن تكون 6 أحرف على الأقل.'
    };
    return map[code] || (err?.message || 'حدث خطأ أثناء المصادقة.');
}

function toast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'error' ? 'fa-circle-exclamation' : (type === 'info' ? 'fa-circle-info' : 'fa-circle-check');
    el.innerHTML = `<i class="fas ${icon}"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4000);
}

function setSyncStatus(text, state = 'ok') {
    const el = document.getElementById('syncStatusText');
    if (!el) return;
    const cls = state === 'demo' ? 'status-dot demo' : (state === 'error' ? 'status-dot error' : 'status-dot');
    el.innerHTML = `<span class="${cls}"></span><span>${escapeHTML(text)}</span>`;
}

// ==========================================
// 4. DOM References
// ==========================================
const authGate = document.getElementById('authGate');
const authForm = document.getElementById('authForm');
const gateUsername = document.getElementById('gateUsername');
const gatePassword = document.getElementById('gatePassword');
const rememberKey = document.getElementById('rememberKey');
const authError = document.getElementById('authError');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const demoModeBtn = document.getElementById('demoModeBtn');
const openQuickConfigBtn = document.getElementById('openQuickConfigBtn');
const appShell = document.getElementById('appShell');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const openSidebarBtn = document.getElementById('openSidebarBtn');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');
const viewTitle = document.getElementById('viewTitle');
const modePill = document.getElementById('modePill');
const demoBanner = document.getElementById('demoBanner');
const switchToLiveBtn = document.getElementById('switchToLiveBtn');
const refreshBtn = document.getElementById('refreshBtn');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const logoutBtn = document.getElementById('logoutBtn');
const sidebarNewBadge = document.getElementById('sidebarNewBadge');
const sidebarUserName = document.getElementById('sidebarUserName');
const sidebarUserRole = document.getElementById('sidebarUserRole');

const orderSearch = document.getElementById('orderSearch');
const filterStatus = document.getElementById('filterStatus');
const filterSource = document.getElementById('filterSource');
const filterRegion = document.getElementById('filterRegion');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const customerSearch = document.getElementById('customerSearch');

const orderDetailOverlay = document.getElementById('orderDetailOverlay');
const closeDetailBtn = document.getElementById('closeDetailBtn');
const detailTitle = document.getElementById('detailTitle');
const detailBody = document.getElementById('detailBody');
const detailWhatsappBtn = document.getElementById('detailWhatsappBtn');
const detailPrintBtn = document.getElementById('detailPrintBtn');
const detailDeleteBtn = document.getElementById('detailDeleteBtn');

const productModalOverlay = document.getElementById('productModalOverlay');
const productModalTitle = document.getElementById('productModalTitle');
const productForm = document.getElementById('productForm');
const prodDropZone = document.getElementById('prodDropZone');
const prodImageFile = document.getElementById('prodImageFile');
const prodImagePreview = document.getElementById('prodImagePreview');
const prodDropPlaceholder = document.getElementById('prodDropPlaceholder');
const prodImageUrl = document.getElementById('prodImageUrl');
const prodUploadStatus = document.getElementById('prodUploadStatus');
const saveProductBtn = document.getElementById('saveProductBtn');

const quickConfigOverlay = document.getElementById('quickConfigOverlay');

// ==========================================
// 5. Supabase Storage (Images Only)
// ==========================================
function setUploadStatus(msg, isError = false) {
    if (!prodUploadStatus) return;
    if (!msg) {
        prodUploadStatus.hidden = true;
        return;
    }
    prodUploadStatus.hidden = false;
    prodUploadStatus.className = `upload-status-text${isError ? ' error' : ''}`;
    prodUploadStatus.innerHTML = `<i class="fas ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${escapeHTML(msg)}</span>`;
}

function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('فشل قراءة الصورة محلياً'));
        reader.readAsDataURL(file);
    });
}

async function uploadImageToSupabase(file, productId) {
    if (!file) return null;
    if (!file.type.startsWith('image/')) {
        throw new Error('الملف يجب أن يكون صورة (JPG / PNG / WebP).');
    }
    if (file.size > 5 * 1024 * 1024) {
        throw new Error('حجم الصورة يجب ألا يتجاوز 5 ميجابايت.');
    }

    if (isDemoMode) {
        const dataUrl = await fileToDataURL(file);
        return { url: dataUrl, path: '' };
    }

    if (!supabaseClient) {
        throw new Error('Supabase غير مهيأ! أضف Project URL و Anon Key من الإعدادات أو cloud-config.js.');
    }

    const bucket = cloudConfig.supabase.bucket || 'products';
    const folder = (cloudConfig.supabase.folder || 'images').replace(/^\/+|\/+$/g, '');
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const safeId = String(productId || 'item').replace(/[^a-zA-Z0-9_-]/g, '-');
    const filePath = `${folder ? folder + '/' : ''}${safeId}-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabaseClient.storage
        .from(bucket)
        .upload(filePath, file, { cacheControl: '3600', upsert: false, contentType: file.type });

    if (uploadError) {
        throw new Error(`فشل رفع الصورة على Supabase: ${uploadError.message}`);
    }

    const { data: pubData } = supabaseClient.storage.from(bucket).getPublicUrl(filePath);
    if (!pubData || !pubData.publicUrl) {
        throw new Error('تم رفع الصورة لكن تعذّر استخراج الرابط العام.');
    }

    return { url: pubData.publicUrl, path: filePath };
}

async function deleteImageFromSupabase(imagePath) {
    if (isDemoMode || !supabaseClient || !imagePath) return;
    try {
        const bucket = cloudConfig.supabase.bucket || 'products';
        await supabaseClient.storage.from(bucket).remove([imagePath]);
    } catch (err) {
        console.warn('Could not remove old Supabase image:', err?.message || err);
    }
}

// ==========================================
// 1. Live Orders Alert (Sound Chime + Browser Notification)
// ==========================================
function playOrderChime() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 pleasant chime
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const start = ctx.currentTime + idx * 0.11;
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.38);
        });
    } catch {}
}

function notifyNewOrder(order) {
    if (storeSettings.soundAlerts) playOrderChime();
    toast(`🔔 طلب جديد: ${order.OrderRef || ''} — ${order.Name || ''} (${formatSAR(parseAmount(order.Total))})`, 'info');
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
            new Notification('طلب جديد — متجر السعادة', {
                body: `${order.OrderRef} • ${order.Name || ''} • ${order.City || ''} • ${formatSAR(parseAmount(order.Total))}`
            });
        } catch {}
    }
}

function updateSoundButtonUI() {
    const btn = document.getElementById('soundToggleBtn');
    if (!btn) return;
    const on = Boolean(storeSettings.soundAlerts);
    btn.classList.toggle('sound-on', on);
    btn.classList.toggle('sound-off', !on);
    btn.title = on ? 'صوت الطلبات الجديدة مفعّل (اضغط للكتم)' : 'صوت الطلبات الجديدة مكتوم (اضغط للتفعيل)';
    const icon = btn.querySelector('i');
    if (icon) icon.className = on ? 'fas fa-bell' : 'fas fa-bell-slash';
}

// Date Filter Helpers (Feature 2)
function toDateStr(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getActiveDateBounds() {
    const now = new Date();
    const todayStr = toDateStr(now);
    const yest = new Date(now); yest.setDate(yest.getDate() - 1);
    const yestStr = toDateStr(yest);
    const d7 = new Date(now); d7.setDate(d7.getDate() - 6);
    const d30 = new Date(now); d30.setDate(d30.getDate() - 29);

    switch (dateRangeState.range) {
        case 'today': return { from: todayStr, to: todayStr, label: 'اليوم' };
        case 'yesterday': return { from: yestStr, to: yestStr, label: 'أمس' };
        case '7d': return { from: toDateStr(d7), to: todayStr, label: 'آخر 7 أيام' };
        case '30d': return { from: toDateStr(d30), to: todayStr, label: 'آخر 30 يوم' };
        case 'custom': return {
            from: dateRangeState.from || '',
            to: dateRangeState.to || '',
            label: `${dateRangeState.from || '...'} ← ${dateRangeState.to || '...'}`
        };
        default: return { from: '', to: '', label: 'كل الفترة' };
    }
}

function isDateInRange(dateLike, bounds) {
    if (!bounds.from && !bounds.to) return true;
    const ds = String(dateLike || '').slice(0, 10);
    if (!ds) return false;
    if (bounds.from && ds < bounds.from) return false;
    if (bounds.to && ds > bounds.to) return false;
    return true;
}

function getScopedOrders() {
    const bounds = getActiveDateBounds();
    return orders.filter(o => isDateInRange(o.CreatedAt, bounds));
}

function getScopedVisits() {
    const bounds = getActiveDateBounds();
    return visits.filter(v => isDateInRange(v.date, bounds));
}

// Duplicate Order Detection (Feature 4: same normalized phone within 24h)
function getDuplicateOrderRefs() {
    const dupRefs = new Set();
    const byPhone = {};
    orders.forEach(o => {
        const digits = String(o.Phone || '').replace(/[^\d]/g, '').replace(/^966/, '0');
        if (digits.length < 8) return;
        const ms = Number(o.createdAtMs) || Date.parse((o.CreatedAt || '').replace(' ', 'T')) || 0;
        if (!byPhone[digits]) byPhone[digits] = [];
        byPhone[digits].push({ ref: o.OrderRef, ms });
    });
    Object.values(byPhone).forEach(arr => {
        if (arr.length < 2) return;
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if (Math.abs(arr[i].ms - arr[j].ms) <= 24 * 60 * 60 * 1000) {
                    dupRefs.add(arr[i].ref);
                    dupRefs.add(arr[j].ref);
                }
            }
        }
    });
    return dupRefs;
}

// ==========================================
// 6. Firestore Data Operations & Real-time Listeners
// ==========================================
function buildDemoVisits() {
    const today = new Date();
    const list = [];
    const sources = ['tiktok', 'snapchat', 'meta', 'direct'];
    const counts = [28, 34, 41, 29, 38, 46, 52]; // last 7 days
    counts.forEach((cnt, idx) => {
        const d = new Date(today);
        d.setDate(d.getDate() - (counts.length - 1 - idx));
        const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        for (let i = 0; i < cnt; i++) {
            list.push({
                date: ds,
                createdAtMs: d.getTime() + i * 60000,
                visitorId: `demo-v-${idx}-${i % Math.max(1, cnt - 6)}`,
                isUnique: i < cnt - 6,
                source: sources[i % sources.length]
            });
        }
    });
    return list;
}

function detachListeners() {
    if (unsubscribeOrders) { unsubscribeOrders(); unsubscribeOrders = null; }
    if (unsubscribeProducts) { unsubscribeProducts(); unsubscribeProducts = null; }
    if (unsubscribeVisits) { unsubscribeVisits(); unsubscribeVisits = null; }
}

function attachFirestoreListeners() {
    if (!fbServices || !fbServices.db) return;
    detachListeners();

    const db = fbServices.db;

    // 1. Live Orders listener (with New Order Sound & Browser Alert)
    ordersInitializedOnce = false;
    knownOrderIds = new Set();
    unsubscribeOrders = db.collection('orders').onSnapshot(
        (snapshot) => {
            const list = [];
            const newlyAdded = [];
            snapshot.forEach(doc => {
                const d = doc.data() || {};
                const obj = Object.assign({ docId: doc.id }, d);
                list.push(obj);
                if (ordersInitializedOnce && !knownOrderIds.has(doc.id)) {
                    newlyAdded.push(obj);
                }
                knownOrderIds.add(doc.id);
            });
            list.sort((a, b) => {
                const ams = Number(a.createdAtMs) || Date.parse((a.CreatedAt || '').replace(' ', 'T')) || 0;
                const bms = Number(b.createdAtMs) || Date.parse((b.CreatedAt || '').replace(' ', 'T')) || 0;
                return bms - ams;
            });
            orders = list;
            if (ordersInitializedOnce && newlyAdded.length > 0) {
                notifyNewOrder(newlyAdded[0]);
            }
            ordersInitializedOnce = true;
            const nowTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
            setSyncStatus(`مباشر من Firestore • آخر تحديث: ${nowTime} (${orders.length} طلب)`, 'ok');
            refreshAllUI();
        },
        (err) => {
            console.error('Orders snapshot error:', err);
            setSyncStatus('خطأ في قراءة الطلبات (راجع قواعد Firestore)', 'error');
            toast(`تعذّر قراءة الطلبات: ${err.message}`, 'error');
        }
    );

    // 2. Live Products listener (auto-seeds the 6 Supabase-backed starter products once if empty)
    let didAttemptAutoSeed = false;
    unsubscribeProducts = db.collection('products').onSnapshot(
        (snapshot) => {
            if (snapshot.empty && !didAttemptAutoSeed) {
                didAttemptAutoSeed = true;
                seedDefaultProducts();
                return;
            }
            const list = [];
            snapshot.forEach(doc => {
                const d = doc.data() || {};
                list.push(Object.assign({ id: doc.id }, d));
            });
            list.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
            products = list;
            refreshProductsUI();
            populateUtmProductSelect();
            populateHeroForm();
        },
        (err) => {
            console.error('Products snapshot error:', err);
            toast(`تعذّر قراءة المنتجات: ${err.message}`, 'error');
        }
    );

    // 3. Load Store Settings (incl. Pixels & Notifications)
    db.collection('settings').doc('store').get().then(doc => {
        if (doc.exists) {
            const d = doc.data() || {};
            storeSettings = {
                whatsapp: d.whatsapp || storeSettings.whatsapp,
                sheetsBackupEnabled: typeof d.sheetsBackupEnabled === 'boolean' ? d.sheetsBackupEnabled : storeSettings.sheetsBackupEnabled,
                sheetsScriptUrl: d.sheetsScriptUrl || storeSettings.sheetsScriptUrl,
                soundAlerts: typeof d.soundAlerts === 'boolean' ? d.soundAlerts : storeSettings.soundAlerts,
                pixels: Object.assign({ metaPixelId: '', tiktokPixelId: '', snapPixelId: '' }, d.pixels || {})
            };
            saveLocalStorePrefs();
            populateSettingsForm();
            updateSoundButtonUI();
        }
    }).catch(() => {});

    // 3B. Load Store Content CMS (Ticker, Coupons, Reviews, FAQ)
    db.collection('settings').doc('content').get().then(doc => {
        if (doc.exists) {
            const d = doc.data() || {};
            storeContent = {
                tickerEnabled: typeof d.tickerEnabled === 'boolean' ? d.tickerEnabled : true,
                tickerItems: Array.isArray(d.tickerItems) && d.tickerItems.length ? d.tickerItems : DEFAULT_STORE_CONTENT.tickerItems.slice(),
                coupons: Array.isArray(d.coupons) ? d.coupons : [],
                reviews: Array.isArray(d.reviews) ? d.reviews : [],
                faqs: Array.isArray(d.faqs) ? d.faqs : []
            };
        }
        renderContentCmsUI();
    }).catch(() => { renderContentCmsUI(); });

    // 4. Load Hero Settings
    db.collection('settings').doc('hero').get().then(doc => {
        if (doc.exists) {
            heroConfig = Object.assign({}, DEFAULT_HERO_CONFIG, doc.data() || {});
        }
        populateHeroForm();
    }).catch(() => { populateHeroForm(); });

    // 5. Live Site Visits listener
    unsubscribeVisits = db.collection('visits').onSnapshot(
        (snapshot) => {
            const list = [];
            snapshot.forEach(doc => list.push(doc.data() || {}));
            visits = list;
            renderKPIs();
            renderCharts();
        },
        (err) => {
            console.warn('Visits listener skipped (publish updated firestore.rules):', err?.message || err);
        }
    );
}

async function refreshDataManually(showToast = false) {
    if (isDemoMode) {
        refreshAllUI();
        if (showToast) toast('تم تحديث العرض التجريبي');
        return;
    }
    if (!fbServices?.db) return;
    if (refreshBtn) refreshBtn.disabled = true;
    try {
        const [oSnap, pSnap, vSnap] = await Promise.all([
            fbServices.db.collection('orders').get(),
            fbServices.db.collection('products').get(),
            fbServices.db.collection('visits').get().catch(() => null)
        ]);
        const oList = [];
        oSnap.forEach(doc => oList.push(Object.assign({ docId: doc.id }, doc.data() || {})));
        oList.sort((a, b) => {
            const ams = Number(a.createdAtMs) || Date.parse((a.CreatedAt || '').replace(' ', 'T')) || 0;
            const bms = Number(b.createdAtMs) || Date.parse((b.CreatedAt || '').replace(' ', 'T')) || 0;
            return bms - ams;
        });
        orders = oList;

        const pList = [];
        pSnap.forEach(doc => pList.push(Object.assign({ id: doc.id }, doc.data() || {})));
        pList.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
        products = pList;

        if (vSnap) {
            const vList = [];
            vSnap.forEach(doc => vList.push(doc.data() || {}));
            visits = vList;
        }

        const nowTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
        setSyncStatus(`آخر تحديث: ${nowTime} (${orders.length} طلب)`, 'ok');
        refreshAllUI();
        if (showToast) toast(`تم تحديث ${orders.length} طلب و ${products.length} منتج من Firebase`);
    } catch (err) {
        setSyncStatus('تعذّر التحديث من Firebase', 'error');
        toast(err.message, 'error');
    } finally {
        if (refreshBtn) refreshBtn.disabled = false;
    }
}

async function updateStatusRemote(orderRef, newStatus) {
    const target = orders.find(o => o.OrderRef === orderRef);
    if (!target) throw new Error('الطلب غير موجود');

    const prevStatus = target.Status || 'جديد';
    const byUser = isDemoMode ? 'demo' : displayUsernameFromEmail(currentUser?.email || 'admin');
    const historyEntry = {
        from: prevStatus,
        to: newStatus,
        at: new Date().toLocaleString('ar-SA', { dateStyle: 'short', timeStyle: 'short' }),
        by: byUser
    };
    const nextHistory = Array.isArray(target.StatusHistory) ? target.StatusHistory.concat(historyEntry) : [historyEntry];

    if (isDemoMode) {
        target.Status = newStatus;
        target.StatusHistory = nextHistory;
        localStorage.setItem(STORAGE_DEMO_ORDERS_KEY, JSON.stringify(orders));
        return true;
    }

    const docId = target.docId;
    await fbServices.db.collection('orders').doc(docId).update({
        Status: newStatus,
        StatusHistory: nextHistory,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    target.Status = newStatus;
    target.StatusHistory = nextHistory;
    return true;
}

async function saveOrderNoteRemote(orderRef, noteText) {
    const target = orders.find(o => o.OrderRef === orderRef);
    if (!target) throw new Error('الطلب غير موجود');

    if (isDemoMode) {
        target.AdminNote = noteText;
        localStorage.setItem(STORAGE_DEMO_ORDERS_KEY, JSON.stringify(orders));
        return true;
    }

    await fbServices.db.collection('orders').doc(target.docId).update({
        AdminNote: noteText,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    target.AdminNote = noteText;
    return true;
}

async function saveStoreContentRemote() {
    if (isDemoMode) {
        localStorage.setItem(STORAGE_DEMO_CONTENT_KEY, JSON.stringify(storeContent));
        return true;
    }
    if (!fbServices?.db) throw new Error('Firebase غير متصل');
    await fbServices.db.collection('settings').doc('content').set(Object.assign({}, storeContent, {
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }));
    return true;
}

async function deleteOrderRemote(orderRef) {
    const target = orders.find(o => o.OrderRef === orderRef);
    if (!target) return false;

    if (isDemoMode) {
        orders = orders.filter(o => o.OrderRef !== orderRef);
        localStorage.setItem(STORAGE_DEMO_ORDERS_KEY, JSON.stringify(orders));
        return true;
    }

    await fbServices.db.collection('orders').doc(target.docId).delete();
    orders = orders.filter(o => o.OrderRef !== orderRef);
    return true;
}

async function saveProductRemote(productData, isNew) {
    if (isDemoMode) {
        const idx = products.findIndex(p => p.id === productData.id);
        if (idx >= 0) products[idx] = productData;
        else products.push(productData);
        products.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
        localStorage.setItem(STORAGE_DEMO_PRODUCTS_KEY, JSON.stringify(products));
        return true;
    }

    const payload = Object.assign({}, productData, {
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    if (isNew) payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    await fbServices.db.collection('products').doc(productData.id).set(payload, { merge: true });
    return true;
}

async function deleteProductRemote(productId) {
    const target = products.find(p => p.id === productId);
    if (!target) return;

    if (isDemoMode) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem(STORAGE_DEMO_PRODUCTS_KEY, JSON.stringify(products));
        return;
    }

    await fbServices.db.collection('products').doc(productId).delete();
    if (target.imagePath) {
        await deleteImageFromSupabase(target.imagePath);
    }
}

async function seedDefaultProducts() {
    if (isDemoMode) {
        products = cloneSeedProducts();
        localStorage.setItem(STORAGE_DEMO_PRODUCTS_KEY, JSON.stringify(products));
        refreshProductsUI();
        populateUtmProductSelect();
        toast('تم تحميل الـ 6 منتجات الافتراضية في الوضع التجريبي!');
        return;
    }

    if (!fbServices?.db) {
        toast('Firebase غير متصل', 'error');
        return;
    }

    const existingIds = new Set(products.map(p => p.id));
    const missing = DEFAULT_PRODUCTS_SEED.filter(p => !existingIds.has(p.id));
    if (missing.length === 0) {
        toast('كل المنتجات الافتراضية الـ 6 موجودة بالفعل في Firestore', 'info');
        return;
    }

    try {
        const batch = fbServices.db.batch();
        missing.forEach(item => {
            const ref = fbServices.db.collection('products').doc(item.id);
            batch.set(ref, Object.assign({}, item, {
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }));
        });
        await batch.commit();
        toast(`تم رفع ${missing.length} منتجات إلى Firestore بنجاح!`);
    } catch (err) {
        toast(`فشل رفع المنتجات: ${err.message}`, 'error');
    }
}

// ==========================================
// 7. Auth Gate & Session Management
// ==========================================
function displayUsernameFromEmail(email) {
    const e = String(email || '');
    const domain = `@${(cloudConfig.authDomainForUsername || 'saadah.store').toLowerCase()}`;
    return e.toLowerCase().endsWith(domain) ? e.slice(0, -domain.length) : e;
}

function showDashboardShell() {
    authGate.hidden = true;
    appShell.hidden = false;
    demoBanner.hidden = !isDemoMode;
    modePill.textContent = isDemoMode ? 'وضع تجريبي (Demo)' : 'متصل بـ Firebase';
    modePill.classList.toggle('demo', isDemoMode);

    if (sidebarUserName) {
        sidebarUserName.textContent = isDemoMode ? 'حساب تجريبي' : displayUsernameFromEmail(currentUser?.email || 'المدير');
    }
    if (sidebarUserRole) {
        sidebarUserRole.textContent = isDemoMode ? 'Demo Mode' : (currentUser?.email || 'Firebase Auth');
    }
    const emailEl = document.getElementById('currentUserEmailText');
    if (emailEl) {
        emailEl.textContent = isDemoMode ? 'demo (وضع تجريبي)' : (currentUser?.email || '—');
    }

    updateCloudStatusBadges();
    populateSettingsForm();
    populateCloudConfigForms();
    refreshAllUI();
}

function showAuthGate() {
    detachListeners();
    appShell.hidden = true;
    authGate.hidden = false;
    updateCloudStatusBadges();
}

function enterDemoMode() {
    detachListeners();
    isDemoMode = true;
    currentUser = null;
    try {
        const savedO = localStorage.getItem(STORAGE_DEMO_ORDERS_KEY);
        orders = savedO ? JSON.parse(savedO) : buildDemoOrders();
    } catch { orders = buildDemoOrders(); }
    try {
        const savedP = localStorage.getItem(STORAGE_DEMO_PRODUCTS_KEY);
        products = savedP ? JSON.parse(savedP) : cloneSeedProducts();
    } catch { products = cloneSeedProducts(); }
    try {
        const savedH = localStorage.getItem(STORAGE_DEMO_HERO_KEY);
        heroConfig = savedH ? Object.assign({}, DEFAULT_HERO_CONFIG, JSON.parse(savedH)) : Object.assign({}, DEFAULT_HERO_CONFIG);
    } catch { heroConfig = Object.assign({}, DEFAULT_HERO_CONFIG); }
    try {
        const savedC = localStorage.getItem(STORAGE_DEMO_CONTENT_KEY);
        storeContent = savedC ? Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_STORE_CONTENT)), JSON.parse(savedC)) : JSON.parse(JSON.stringify(DEFAULT_STORE_CONTENT));
    } catch { storeContent = JSON.parse(JSON.stringify(DEFAULT_STORE_CONTENT)); }
    visits = buildDemoVisits();
    setSyncStatus('بيانات تجريبية (Demo)', 'demo');
    showDashboardShell();
    toast('تم فتح الداشبورد ببيانات تجريبية — يمكنك تجربة تعديل الطلبات والمنتجات!', 'info');
}

// Show/hide password toggles (reliable click + visual state)
document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-toggle-pass]');
    if (!toggle) return;
    e.preventDefault();
    const target = document.getElementById(toggle.dataset.togglePass);
    if (!target) return;
    const willShow = target.type === 'password';
    target.type = willShow ? 'text' : 'password';
    toggle.classList.toggle('is-showing', willShow);
    toggle.setAttribute('aria-label', willShow ? 'إخفاء كلمة السر' : 'إظهار كلمة السر');
    const icon = toggle.querySelector('i');
    if (icon) icon.className = willShow ? 'far fa-eye-slash' : 'far fa-eye';
    target.focus();
});

if (authForm) {
    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        authError.hidden = true;

        const rawUser = gateUsername.value.trim();
        const password = gatePassword.value;

        if (!rawUser || !password) {
            authError.textContent = 'فضلاً أدخل اسم المستخدم وكلمة السر.';
            authError.hidden = false;
            (!rawUser ? gateUsername : gatePassword).focus();
            return;
        }

        if (!fbServices || !fbServices.auth) {
            authError.textContent = 'Firebase غير مهيأ بعد! اضغط زر "إعداد مفاتيح Firebase و Supabase" بالأسفل لإدخال مفاتيح مشروعك أو عدّل ملف cloud-config.js.';
            authError.hidden = false;
            return;
        }

        const email = window.resolveSaadahAuthEmail(rawUser, cloudConfig.authDomainForUsername);
        authSubmitBtn.disabled = true;
        authSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>جاري تسجيل الدخول...</span>';

        try {
            const persistence = rememberKey.checked
                ? firebase.auth.Auth.Persistence.LOCAL
                : firebase.auth.Auth.Persistence.SESSION;
            await fbServices.auth.setPersistence(persistence);
            const cred = await fbServices.auth.signInWithEmailAndPassword(email, password);
            currentUser = cred.user;
            isDemoMode = false;
            showDashboardShell();
            attachFirestoreListeners();
            toast(`أهلاً بك ${displayUsernameFromEmail(currentUser.email)}! تم الاتصال بـ Firebase.`);
        } catch (err) {
            authError.textContent = mapFirebaseAuthError(err);
            authError.hidden = false;
        } finally {
            authSubmitBtn.disabled = false;
            authSubmitBtn.innerHTML = '<i class="fas fa-right-to-bracket"></i><span>تسجيل الدخول</span>';
        }
    });
}

if (demoModeBtn) demoModeBtn.addEventListener('click', enterDemoMode);
if (switchToLiveBtn) switchToLiveBtn.addEventListener('click', () => { isDemoMode = false; showAuthGate(); });
if (refreshBtn) refreshBtn.addEventListener('click', () => refreshDataManually(true));
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        detachListeners();
        if (!isDemoMode && fbServices?.auth) {
            try { await fbServices.auth.signOut(); } catch {}
        }
        currentUser = null;
        isDemoMode = false;
        setOwnerSecretsLocked(false);
        gatePassword.value = '';
        showAuthGate();
        toast('تم تسجيل الخروج', 'info');
    });
}

// ==========================================
// 8. Navigation & Mobile Sidebar
// ==========================================
const VIEW_TITLES = {
    overview: 'نظرة عامة',
    orders: 'إدارة الطلبات',
    ads: 'تحليلات الإعلانات (CPA)',
    products: 'المنتجات والباقات',
    hero: 'بانر الرئيسية (Hero)',
    content: 'المتجر والمحتوى',
    customers: 'سجل العملاء',
    settings: 'الإعدادات والربط'
};

function switchView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
    if (viewTitle) viewTitle.textContent = VIEW_TITLES[viewName] || 'لوحة التحكم';
    closeSidebar();
}

function openSidebar() { sidebar?.classList.add('open'); sidebarOverlay?.classList.add('open'); }
function closeSidebar() { sidebar?.classList.remove('open'); sidebarOverlay?.classList.remove('open'); }

document.querySelectorAll('.nav-item[data-view]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));
document.querySelectorAll('[data-goto-view]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.gotoView)));
if (openSidebarBtn) openSidebarBtn.addEventListener('click', openSidebar);
if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

// ==========================================
// 9. Master Render Pipeline
// ==========================================
function refreshAllUI() {
    renderKPIs();
    populateDynamicFilters();
    renderRecentOrders();
    renderAllOrders();
    renderCharts();
    renderUtmAnalytics();
    updateProfitCalculator();
    populateUtmProductSelect();
    refreshProductsUI();
    populateHeroForm();
    renderContentCmsUI();
    renderTopViewedProducts();
    updateSoundButtonUI();
    renderCustomers();
}

function renderKPIs() {
    const scopedO = getScopedOrders();
    const scopedV = getScopedVisits();
    const bounds = getActiveDateBounds();
    const rangeLabelEl = document.getElementById('activeRangeLabel');
    if (rangeLabelEl) rangeLabelEl.textContent = bounds.label;

    const total = scopedO.length;
    const validOrders = scopedO.filter(o => o.Status !== 'ملغي');
    const newCount = orders.filter(o => (o.Status || 'جديد') === 'جديد').length;
    const scopedNewCount = scopedO.filter(o => (o.Status || 'جديد') === 'جديد').length;
    const confirmedPlus = scopedO.filter(o => ['مؤكد', 'قيد الشحن', 'مكتمل'].includes(o.Status)).length;
    const revenue = validOrders.reduce((s, o) => s + parseAmount(o.Total), 0);
    const totalQty = validOrders.reduce((s, o) => s + parseQty(o), 0);
    const aov = validOrders.length > 0 ? revenue / validOrders.length : 0;
    const confirmRate = total > 0 ? Math.round((confirmedPlus / total) * 100) : 0;

    // Site Visits & Conversion Rate
    const totalVisits = scopedV.length;
    const uniqueVisitors = new Set(scopedV.map(v => v.visitorId).filter(Boolean)).size || scopedV.filter(v => v.isUnique).length;
    const todayStr = toDateStr(new Date());
    const todayVisits = visits.filter(v => (v.date || '').slice(0, 10) === todayStr).length;
    const crDenom = uniqueVisitors > 0 ? uniqueVisitors : totalVisits;
    const conversionRate = crDenom > 0 ? ((total / crDenom) * 100).toFixed(1) : '0';

    const visitsEl = document.getElementById('kpiTotalVisits');
    const visitsHintEl = document.getElementById('kpiVisitsHint');
    const crEl = document.getElementById('kpiConversionRate');
    const crHintEl = document.getElementById('kpiConversionHint');
    if (visitsEl) visitsEl.textContent = totalVisits.toLocaleString('en-US');
    if (visitsHintEl) visitsHintEl.textContent = `${uniqueVisitors} زائر فريد • ${todayVisits} اليوم`;
    if (crEl) crEl.textContent = `${conversionRate}%`;
    if (crHintEl) crHintEl.textContent = crDenom > 0 ? `${total} طلب من ${crDenom} زائر` : 'بانتظار تسجيل الزيارات';

    document.getElementById('kpiTotalOrders').textContent = total;
    document.getElementById('kpiRevenue').textContent = formatSAR(revenue);
    document.getElementById('kpiNewOrders').textContent = scopedNewCount;
    document.getElementById('kpiConfirmRate').textContent = `${confirmRate}%`;
    document.getElementById('kpiConfirmedHint').textContent = `${confirmedPlus} من أصل ${total} طلب`;
    document.getElementById('kpiAov').textContent = formatSAR(aov);
    document.getElementById('kpiTotalQty').textContent = totalQty;

    if (sidebarNewBadge) {
        sidebarNewBadge.hidden = newCount === 0;
        sidebarNewBadge.textContent = newCount;
    }
}

function populateDynamicFilters() {
    if (!filterSource || !filterRegion) return;
    const prevSrc = filterSource.value;
    const prevReg = filterRegion.value;

    const sources = [...new Set(orders.map(o => cleanSource(o.UTM_Source)))].sort();
    const regions = [...new Set(orders.map(o => (o.Region || o.City || '').trim()).filter(Boolean))].sort();

    filterSource.innerHTML = '<option value="">كل المصادر</option>' +
        sources.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(sourceDisplay(s))}</option>`).join('');
    filterRegion.innerHTML = '<option value="">كل المناطق</option>' +
        regions.map(r => `<option value="${escapeHTML(r)}">${escapeHTML(r)}</option>`).join('');

    filterSource.value = sources.includes(prevSrc) ? prevSrc : '';
    filterRegion.value = regions.includes(prevReg) ? prevReg : '';
    syncCustomSelectUI(filterSource);
    syncCustomSelectUI(filterRegion);
}

function statusSelectHTML(order) {
    const cur = STATUSES.includes(order.Status) ? order.Status : 'جديد';
    return `
        <select class="status-select" data-ref="${escapeHTML(order.OrderRef)}" data-status="${escapeHTML(cur)}" aria-label="حالة الطلب">
            ${STATUSES.map(s => `<option value="${escapeHTML(s)}" ${s === cur ? 'selected' : ''}>${escapeHTML(s)}</option>`).join('')}
        </select>
    `;
}

function sourcePillHTML(srcRaw) {
    const src = cleanSource(srcRaw);
    return `<span class="source-pill ${escapeHTML(src)}">${escapeHTML(sourceDisplay(src))}</span>`;
}

function renderRecentOrders() {
    const tbody = document.getElementById('recentOrdersBody');
    if (!tbody) return;
    const dupRefs = getDuplicateOrderRefs();
    const slice = getScopedOrders().slice(0, 6);
    if (slice.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64756f;padding:24px;">لا توجد طلبات مسجلة في هذه الفترة.</td></tr>';
        return;
    }
    tbody.innerHTML = slice.map(o => `
        <tr>
            <td><span class="ref-chip">${escapeHTML(o.OrderRef)}</span>${dupRefs.has(o.OrderRef) ? '<span class="dup-chip" title="نفس رقم الجوال طلب أكثر من مرة خلال 24 ساعة">مكرر</span>' : ''}</td>
            <td><strong>${escapeHTML(o.Name || '—')}</strong></td>
            <td>${escapeHTML(o.City || o.Region || '—')}</td>
            <td class="cell-product" title="${escapeHTML(o.Product)}">${escapeHTML(o.Product || '—')}</td>
            <td><strong>${formatSAR(parseAmount(o.Total))}</strong></td>
            <td>${sourcePillHTML(o.UTM_Source)}</td>
            <td>${statusSelectHTML(o)}</td>
            <td>
                <div class="row-actions">
                    <button type="button" class="mini-action" data-view-order="${escapeHTML(o.OrderRef)}" title="عرض التفاصيل"><i class="fas fa-eye"></i></button>
                    <a class="mini-action wa" href="${buildOrderWhatsAppURL(o)}" target="_blank" rel="noopener" title="واتساب"><i class="fab fa-whatsapp"></i></a>
                </div>
            </td>
        </tr>
    `).join('');
}

function getFilteredOrders() {
    const q = (orderSearch?.value || '').trim().toLowerCase();
    const st = filterStatus?.value || '';
    const src = filterSource?.value || '';
    const reg = filterRegion?.value || '';

    return orders.filter(o => {
        if (st && (o.Status || 'جديد') !== st) return false;
        if (src && cleanSource(o.UTM_Source) !== src) return false;
        if (reg && (o.Region || o.City || '').trim() !== reg) return false;
        if (q) {
            const hay = `${o.OrderRef} ${o.Name} ${o.Phone} ${o.Region} ${o.City} ${o.Address} ${o.Product} ${o.UTM_Campaign}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
}

function renderAllOrders() {
    const tbody = document.getElementById('allOrdersBody');
    const emptyEl = document.getElementById('ordersEmptyState');
    const countEl = document.getElementById('ordersResultCount');
    const revEl = document.getElementById('ordersResultRevenue');
    if (!tbody) return;

    const list = getFilteredOrders();
    const validSum = list.filter(o => o.Status !== 'ملغي').reduce((s, o) => s + parseAmount(o.Total), 0);
    if (countEl) countEl.textContent = `عرض ${list.length} طلب`;
    if (revEl) revEl.textContent = `الإجمالي (غير الملغي): ${formatSAR(validSum)}`;

    if (list.length === 0) {
        tbody.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        return;
    }
    if (emptyEl) emptyEl.hidden = true;

    const dupRefs = getDuplicateOrderRefs();
    tbody.innerHTML = list.map(o => `
        <tr>
            <td><span class="ref-chip">${escapeHTML(o.OrderRef)}</span>${dupRefs.has(o.OrderRef) ? '<span class="dup-chip" title="طلب مكرر خلال 24 ساعة">مكرر</span>' : ''}</td>
            <td style="white-space:nowrap;font-size:0.8rem;color:#64756f;">${escapeHTML((o.CreatedAt || '').slice(0, 16) || '—')}</td>
            <td><strong>${escapeHTML(o.Name || '—')}</strong></td>
            <td dir="ltr" style="text-align:right;white-space:nowrap;">${escapeHTML(o.Phone || '—')}</td>
            <td>${escapeHTML(o.City || o.Region || '—')}</td>
            <td class="cell-product" title="${escapeHTML(o.Product)}">${escapeHTML(o.Product || '—')}</td>
            <td><strong>${formatSAR(parseAmount(o.Total))}</strong></td>
            <td>${sourcePillHTML(o.UTM_Source)}</td>
            <td>${statusSelectHTML(o)}</td>
            <td>
                <div class="row-actions">
                    <button type="button" class="mini-action" data-view-order="${escapeHTML(o.OrderRef)}" title="تفاصيل"><i class="fas fa-eye"></i></button>
                    <a class="mini-action wa" href="${buildOrderWhatsAppURL(o)}" target="_blank" rel="noopener" title="واتساب"><i class="fab fa-whatsapp"></i></a>
                    <button type="button" class="mini-action" data-delete-order="${escapeHTML(o.OrderRef)}" title="حذف"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

[orderSearch, filterStatus, filterSource, filterRegion].forEach(el => {
    if (!el) return;
    el.addEventListener('input', renderAllOrders);
    el.addEventListener('change', renderAllOrders);
});
if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
        if (orderSearch) orderSearch.value = '';
        if (filterStatus) { filterStatus.value = ''; syncCustomSelectUI(filterStatus); }
        if (filterSource) { filterSource.value = ''; syncCustomSelectUI(filterSource); }
        if (filterRegion) { filterRegion.value = ''; syncCustomSelectUI(filterRegion); }
        renderAllOrders();
    });
}

// ==========================================
// 10. Charts (Chart.js)
// ==========================================
function destroyChart(key) {
    if (charts[key]) { charts[key].destroy(); charts[key] = null; }
}

function renderCharts() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = "'IBM Plex Sans Arabic', sans-serif";
    Chart.defaults.color = '#475569';

    const scopedO = getScopedOrders();
    const scopedV = getScopedVisits();
    const dailyMap = {};
    scopedO.forEach(o => {
        if (o.Status === 'ملغي') return;
        const day = (o.CreatedAt || '').slice(0, 10) || 'غير محدد';
        if (!dailyMap[day]) dailyMap[day] = { revenue: 0, count: 0, visits: 0 };
        dailyMap[day].revenue += parseAmount(o.Total);
        dailyMap[day].count += 1;
    });
    scopedV.forEach(v => {
        const day = (v.date || '').slice(0, 10);
        if (!day) return;
        if (!dailyMap[day]) dailyMap[day] = { revenue: 0, count: 0, visits: 0 };
        dailyMap[day].visits += 1;
    });
    const days = Object.keys(dailyMap).sort().slice(-14);
    destroyChart('daily');
    const dailyCtx = document.getElementById('dailyChart');
    if (dailyCtx) {
        charts.daily = new Chart(dailyCtx, {
            type: 'line',
            data: {
                labels: days.length ? days : ['لا بيانات'],
                datasets: [
                    {
                        label: 'الإيرادات (ريال)',
                        data: days.length ? days.map(d => dailyMap[d].revenue) : [0],
                        borderColor: '#065f46',
                        backgroundColor: 'rgba(6, 95, 70, 0.12)',
                        borderWidth: 2.5,
                        tension: 0.35,
                        fill: true,
                        pointBackgroundColor: '#c8a24b',
                        pointRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'الزيارات',
                        data: days.length ? days.map(d => dailyMap[d].visits) : [0],
                        borderColor: '#4338ca',
                        backgroundColor: 'rgba(67, 56, 202, 0.08)',
                        borderWidth: 2,
                        borderDash: [5, 4],
                        tension: 0.35,
                        fill: false,
                        pointBackgroundColor: '#4338ca',
                        pointRadius: 3.5,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 12, padding: 12 } } },
                scales: {
                    y: { beginAtZero: true, position: 'right', grid: { color: '#efeee8' } },
                    y1: { beginAtZero: true, position: 'left', ticks: { precision: 0 }, grid: { drawOnChartArea: false } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    const statusCounts = STATUSES.map(s => orders.filter(o => (o.Status || 'جديد') === s).length);
    destroyChart('status');
    const statusCtx = document.getElementById('statusChart');
    if (statusCtx) {
        charts.status = new Chart(statusCtx, {
            type: 'doughnut',
            data: {
                labels: STATUSES,
                datasets: [{
                    data: statusCounts,
                    backgroundColor: ['#c8a24b', '#0284c7', '#7c3aed', '#059669', '#dc2626'],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '64%',
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } } }
            }
        });
    }

    const srcMap = {};
    orders.forEach(o => {
        const s = cleanSource(o.UTM_Source);
        srcMap[s] = (srcMap[s] || 0) + 1;
    });
    const srcKeys = Object.keys(srcMap).sort((a, b) => srcMap[b] - srcMap[a]);
    destroyChart('source');
    const srcCtx = document.getElementById('sourceChart');
    if (srcCtx) {
        charts.source = new Chart(srcCtx, {
            type: 'bar',
            data: {
                labels: srcKeys.map(sourceDisplay),
                datasets: [{
                    label: 'عدد الطلبات',
                    data: srcKeys.map(k => srcMap[k]),
                    backgroundColor: ['#064e3b', '#c8a24b', '#0f766e', '#334155', '#64748b'],
                    borderRadius: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#efeee8' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    const regMap = {};
    orders.forEach(o => {
        const r = (o.Region || o.City || 'غير محدد').trim();
        regMap[r] = (regMap[r] || 0) + 1;
    });
    const topRegs = Object.entries(regMap).sort((a, b) => b[1] - a[1]).slice(0, 7);
    destroyChart('region');
    const regCtx = document.getElementById('regionChart');
    if (regCtx) {
        charts.region = new Chart(regCtx, {
            type: 'bar',
            data: {
                labels: topRegs.map(r => r[0]),
                datasets: [{
                    label: 'الطلبات',
                    data: topRegs.map(r => r[1]),
                    backgroundColor: 'rgba(200, 162, 75, 0.85)',
                    borderRadius: 8
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#efeee8' } },
                    y: { grid: { display: false } }
                }
            }
        });
    }
}

// ==========================================
// 11. Ads Analytics, Profit Calculator & UTM Builder
// ==========================================
function renderUtmAnalytics() {
    const tbody = document.getElementById('utmTableBody');
    if (!tbody) return;
    const scopedO = getScopedOrders();
    const scopedV = getScopedVisits();

    const visitsBySrc = {};
    scopedV.forEach(v => {
        const s = cleanSource(v.source);
        visitsBySrc[s] = (visitsBySrc[s] || 0) + 1;
    });

    const map = {};
    scopedO.forEach(o => {
        const src = cleanSource(o.UTM_Source);
        const camp = (o.UTM_Campaign || '').trim() || '—';
        const key = `${src}|${camp}`;
        if (!map[key]) map[key] = { src, camp, total: 0, confirmed: 0, cancelled: 0, revenue: 0 };
        map[key].total += 1;
        if (['مؤكد', 'قيد الشحن', 'مكتمل'].includes(o.Status)) map[key].confirmed += 1;
        if (o.Status === 'ملغي') map[key].cancelled += 1;
        else map[key].revenue += parseAmount(o.Total);
    });
    // Also surface sources that brought visits even with 0 orders
    Object.keys(visitsBySrc).forEach(src => {
        if (!Object.values(map).some(r => r.src === src)) {
            map[`${src}|—`] = { src, camp: '—', total: 0, confirmed: 0, cancelled: 0, revenue: 0 };
        }
    });

    const rows = Object.values(map).sort((a, b) => b.revenue - a.revenue || (visitsBySrc[b.src] || 0) - (visitsBySrc[a.src] || 0));
    if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#64756f;padding:24px;">لا توجد بيانات حملات أو زيارات في هذه الفترة.</td></tr>';
        return;
    }
    tbody.innerHTML = rows.map(r => {
        const valid = r.total - r.cancelled;
        const rate = r.total > 0 ? Math.round((r.confirmed / r.total) * 100) : 0;
        const aov = valid > 0 ? r.revenue / valid : 0;
        const srcVisits = visitsBySrc[r.src] || 0;
        const cr = srcVisits > 0 ? ((r.total / srcVisits) * 100).toFixed(1) + '%' : '—';
        return `
            <tr>
                <td>${sourcePillHTML(r.src)}</td>
                <td><strong>${escapeHTML(r.camp)}</strong></td>
                <td>${srcVisits}</td>
                <td>${r.total}</td>
                <td><strong>${cr}</strong></td>
                <td>${r.confirmed}</td>
                <td>${r.cancelled}</td>
                <td><strong>${rate}%</strong></td>
                <td><strong>${formatSAR(r.revenue)}</strong></td>
                <td>${formatSAR(aov)}</td>
            </tr>
        `;
    }).join('');
}

function renderTopViewedProducts() {
    const container = document.getElementById('topViewedProductsList');
    if (!container) return;
    const scopedV = getScopedVisits();
    const counts = {};
    scopedV.forEach(v => {
        const pid = String(v.landingProduct || '').trim().toLowerCase();
        if (!pid) return;
        counts[pid] = (counts[pid] || 0) + 1;
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (entries.length === 0) {
        container.innerHTML = '<p style="color:#64756f;font-size:0.86rem;">ستظهر هنا المنتجات الأكثر مشاهدة فور وصول زيارات من روابط المنتجات (<code>?product=...</code>).</p>';
        return;
    }
    const pool = getHeroProductPool();
    container.innerHTML = entries.map(([pid, cnt]) => {
        const prod = pool.find(p => p.id.toLowerCase() === pid) || { name: pid, image: 'image/image-1.jpeg' };
        return `
            <div class="tv-item">
                <img src="${escapeHTML(prod.image || 'image/image-1.jpeg')}" alt="${escapeHTML(prod.name)}">
                <div class="tv-meta">
                    <strong>${escapeHTML(prod.name)}</strong>
                    <span>ID: ${escapeHTML(pid)}</span>
                </div>
                <span class="tv-count">${cnt}</span>
            </div>
        `;
    }).join('');
}

function updateProfitCalculator() {
    const spend = parseFloat(document.getElementById('calcAdSpend')?.value) || 0;
    const unitCost = parseFloat(document.getElementById('calcUnitCost')?.value) || 0;
    const shipCost = parseFloat(document.getElementById('calcShippingCost')?.value) || 0;
    const scope = document.getElementById('calcScope')?.value || 'active';

    const eligible = getScopedOrders().filter(o => {
        if (scope === 'completed') return o.Status === 'مكتمل';
        if (scope === 'confirmed') return ['مؤكد', 'قيد الشحن', 'مكتمل'].includes(o.Status);
        return o.Status !== 'ملغي';
    });

    const count = eligible.length;
    const rev = eligible.reduce((s, o) => s + parseAmount(o.Total), 0);
    const cpa = count > 0 ? spend / count : 0;
    const roas = spend > 0 ? rev / spend : 0;
    const profit = rev - (spend + count * (unitCost + shipCost));

    const cpaEl = document.getElementById('resCpa');
    const roasEl = document.getElementById('resRoas');
    const profitEl = document.getElementById('resProfit');
    if (cpaEl) cpaEl.textContent = formatSAR(cpa);
    if (roasEl) roasEl.textContent = `${roas.toFixed(2)}x`;
    if (profitEl) {
        profitEl.textContent = formatSAR(profit);
        profitEl.classList.toggle('negative', profit < 0);
    }
}

['calcAdSpend', 'calcUnitCost', 'calcShippingCost', 'calcScope'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', updateProfitCalculator);
        el.addEventListener('change', updateProfitCalculator);
    }
});

function populateUtmProductSelect() {
    const sel = document.getElementById('utmProduct');
    if (!sel) return;
    const prev = sel.value;
    const list = products.length ? products : DEFAULT_PRODUCTS_SEED;
    sel.innerHTML = list.map(p => `<option value="${escapeHTML(p.id)}">${escapeHTML(p.id)} — ${escapeHTML(p.name)}</option>`).join('');
    if (list.some(p => p.id === prev)) sel.value = prev;
    syncCustomSelectUI(sel);
    updateUtmBuilder();
}

function updateUtmBuilder() {
    const base = (document.getElementById('utmBaseUrl')?.value || 'https://saadah-store.vercel.app/').trim();
    const product = document.getElementById('utmProduct')?.value || 'basic';
    const source = document.getElementById('utmSource')?.value || 'tiktok';
    const campaign = (document.getElementById('utmCampaign')?.value || 'ksa_1').trim();
    const out = document.getElementById('utmResultUrl');
    if (!out) return;
    try {
        const u = new URL(base);
        u.searchParams.set('product', product);
        u.searchParams.set('utm_source', source);
        u.searchParams.set('utm_medium', 'cpa');
        u.searchParams.set('utm_campaign', campaign);
        out.value = u.toString();
    } catch {
        out.value = `${base}?product=${product}&utm_source=${source}&utm_medium=cpa&utm_campaign=${encodeURIComponent(campaign)}`;
    }
}

['utmBaseUrl', 'utmProduct', 'utmSource', 'utmCampaign'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', updateUtmBuilder);
        el.addEventListener('change', updateUtmBuilder);
    }
});

document.getElementById('copyUtmBtn')?.addEventListener('click', () => {
    const out = document.getElementById('utmResultUrl');
    if (!out) return;
    navigator.clipboard?.writeText(out.value).then(() => toast('تم نسخ رابط الإعلان بنجاح!'))
        .catch(() => { out.select(); toast('حدّد الرابط وانسخه (Ctrl+C)', 'info'); });
});

// ==========================================
// 12. Products Management (CRUD + Supabase Images)
// ==========================================
function refreshProductsUI() {
    const grid = document.getElementById('productsDashboardGrid');
    const emptyEl = document.getElementById('productsEmptyState');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        return;
    }
    if (emptyEl) emptyEl.hidden = true;

    grid.innerHTML = products.map(p => {
        const keyLower = String(p.sheetKey || p.id || '').toLowerCase();
        const matched = orders.filter(o =>
            o.Status !== 'ملغي' &&
            ((o.Product || '').toLowerCase().includes(keyLower) ||
             (o.LandingProduct || '').toLowerCase() === String(p.id || '').toLowerCase())
        );
        const rev = matched.reduce((s, o) => s + parseAmount(o.Total), 0);
        const isActive = p.active !== false;
        const supaHosted = isSupabaseUrl(p.image);
        const tiersObj = p.tiers || {};
        const tierPills = [1, 2, 3]
            .filter(k => tiersObj[k])
            .map(k => `<span>${escapeHTML(tiersObj[k].label || `${k}`)}: ${tiersObj[k].price} ريال</span>`)
            .join('');

        const curCat = p.category === 'value' ? 'value' : (p.category === 'none' ? 'none' : 'bestseller');
        return `
            <article class="prod-dash-card ${isActive ? '' : 'is-hidden'}">
                <div class="prod-card-media">
                    <img src="${escapeHTML(p.image || 'image/image-1.jpeg')}" alt="${escapeHTML(p.name)}" loading="lazy">
                    <div class="prod-badges-overlay">
                        <span class="img-source-badge ${supaHosted ? 'supabase' : 'local'}">
                            ${supaHosted ? '<i class="fas fa-cloud"></i> Supabase' : '<i class="fas fa-folder"></i> محلي'}
                        </span>
                        <span class="active-status-badge ${isActive ? 'active' : 'hidden'}">
                            ${isActive ? 'ظاهر بالمتجر' : 'مخفي'}
                        </span>
                    </div>
                </div>
                <div class="prod-dash-body">
                    <div>
                        <h4>${escapeHTML(p.name)}</h4>
                        <div class="prod-id-tag">ID: ${escapeHTML(p.id)} • Key: ${escapeHTML(p.sheetKey || p.id)}</div>
                    </div>
                    <div class="prod-dash-stats">
                        <div class="pstat">
                            <span>الطلبات النشطة</span>
                            <strong>${matched.length}</strong>
                        </div>
                        <div class="pstat">
                            <span>الإيرادات التقديرية</span>
                            <strong>${formatSAR(rev)}</strong>
                        </div>
                    </div>
                    <div class="prod-tier-pills">${tierPills}</div>
                    <div class="prod-cat-toggle" role="group" aria-label="شريط وتصنيف المنتج بالمتجر">
                        <button type="button" class="cat-toggle-btn ${curCat === 'bestseller' ? 'active bestseller' : ''}" data-set-category="bestseller" data-product-id="${escapeHTML(p.id)}">
                            <i class="fas fa-crown"></i> الأكثر طلباً
                        </button>
                        <button type="button" class="cat-toggle-btn ${curCat === 'value' ? 'active value' : ''}" data-set-category="value" data-product-id="${escapeHTML(p.id)}">
                            <i class="fas fa-tags"></i> أعلى توفير
                        </button>
                        <button type="button" class="cat-toggle-btn ${curCat === 'none' ? 'active none' : ''}" data-set-category="none" data-product-id="${escapeHTML(p.id)}">
                            <i class="fas fa-ban"></i> لا شيء
                        </button>
                    </div>
                    <div class="prod-card-actions">
                        <button type="button" class="btn btn-soft" data-edit-product="${escapeHTML(p.id)}">
                            <i class="fas fa-pen"></i> تعديل
                        </button>
                        <button type="button" class="icon-action-btn" data-toggle-product="${escapeHTML(p.id)}" title="${isActive ? 'إخفاء من المتجر' : 'إظهار بالمتجر'}">
                            <i class="fas ${isActive ? 'fa-eye-slash' : 'fa-eye'}"></i>
                        </button>
                        <button type="button" class="icon-action-btn danger" data-delete-product="${escapeHTML(p.id)}" title="حذف المنتج">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function showProductPreview(src) {
    if (src) {
        prodImagePreview.src = src;
        prodImagePreview.hidden = false;
        prodDropPlaceholder.hidden = true;
    } else {
        prodImagePreview.src = '';
        prodImagePreview.hidden = true;
        prodDropPlaceholder.hidden = false;
    }
}

function openProductModal(productId = null) {
    editingProductId = productId;
    pendingProductImageFile = null;
    prodImageFile.value = '';
    setUploadStatus('');

    const idInput = document.getElementById('prodId');
    if (productId) {
        const p = products.find(x => x.id === productId);
        if (!p) return;
        productModalTitle.textContent = `تعديل المنتج: ${p.name}`;
        idInput.value = p.id;
        idInput.readOnly = true;
        document.getElementById('prodSheetKey').value = p.sheetKey || p.id;
        document.getElementById('prodName').value = p.name || '';
        document.getElementById('prodBadge').value = p.badge || '';
        document.getElementById('prodShortDesc').value = p.shortDesc || '';
        document.getElementById('prodContents').value = Array.isArray(p.contents) ? p.contents.join('\n') : '';
        document.getElementById('prodUsage').value = p.usage || '';
        document.getElementById('prodImageUrl').value = p.image || '';
        document.getElementById('prodSortOrder').value = p.sortOrder || 10;
        document.getElementById('prodCategory').value = p.category || 'bestseller';
        document.getElementById('prodActive').checked = p.active !== false;

        const t1 = p.tiers?.[1] || { label: 'حبة وحدة', price: 150 };
        const t2 = p.tiers?.[2] || { label: 'حبتين', price: 190 };
        const t3 = p.tiers?.[3] || { label: '3 حبات', price: 230 };
        document.getElementById('tier1Label').value = t1.label;
        document.getElementById('tier1Price').value = t1.price;
        document.getElementById('tier2Label').value = t2.label;
        document.getElementById('tier2Price').value = t2.price;
        document.getElementById('tier3Label').value = t3.label;
        document.getElementById('tier3Price').value = t3.price;
        showProductPreview(p.image || '');
    } else {
        productModalTitle.textContent = 'إضافة منتج جديد';
        productForm.reset();
        idInput.readOnly = false;
        document.getElementById('prodSortOrder').value = products.length + 1;
        document.getElementById('prodActive').checked = true;
        document.getElementById('tier1Label').value = 'حبة وحدة';
        document.getElementById('tier2Label').value = 'حبتين';
        document.getElementById('tier3Label').value = '3 حبات';
        showProductPreview('');
    }

    productModalOverlay.classList.add('open');
    productModalOverlay.setAttribute('aria-hidden', 'false');
    enhanceAllDashboardSelects(productModalOverlay);
    syncCustomSelectUI(document.getElementById('prodCategory'));
}

function closeProductModal() {
    productModalOverlay?.classList.remove('open');
    productModalOverlay?.setAttribute('aria-hidden', 'true');
    editingProductId = null;
    pendingProductImageFile = null;
}

function handleSelectedImageFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        setUploadStatus('الملف المختار ليس صورة صالحة.', true);
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        setUploadStatus('حجم الصورة أكبر من 5MB، اختر صورة أصغر.', true);
        return;
    }
    pendingProductImageFile = file;
    const localUrl = URL.createObjectURL(file);
    showProductPreview(localUrl);
    setUploadStatus(isDemoMode
        ? `تم اختيار "${file.name}" (معاينة تجريبية عند الحفظ)`
        : `جاهزة للرفع على Supabase عند الحفظ: ${file.name} (${Math.round(file.size / 1024)} KB)`);
}

if (prodDropZone && prodImageFile) {
    prodDropZone.addEventListener('click', () => prodImageFile.click());
    prodDropZone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); prodImageFile.click(); }
    });
    prodImageFile.addEventListener('change', () => handleSelectedImageFile(prodImageFile.files?.[0]));
    prodDropZone.addEventListener('dragover', (e) => { e.preventDefault(); prodDropZone.classList.add('dragover'); });
    prodDropZone.addEventListener('dragleave', () => prodDropZone.classList.remove('dragover'));
    prodDropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        prodDropZone.classList.remove('dragover');
        handleSelectedImageFile(e.dataTransfer?.files?.[0]);
    });
}
if (prodImageUrl) {
    prodImageUrl.addEventListener('input', () => {
        if (!pendingProductImageFile) showProductPreview(prodImageUrl.value.trim());
    });
}

document.getElementById('addProductBtn')?.addEventListener('click', () => openProductModal(null));
document.getElementById('seedProductsBtn')?.addEventListener('click', seedDefaultProducts);
document.getElementById('closeProductModalBtn')?.addEventListener('click', closeProductModal);
document.getElementById('cancelProductBtn')?.addEventListener('click', closeProductModal);
productModalOverlay?.addEventListener('click', (e) => { if (e.target === productModalOverlay) closeProductModal(); });

if (productForm) {
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('prodId').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
        if (!id) {
            toast('أدخل معرّف منتج صالح (حروف إنجليزية وأرقام بدون مسافات)', 'error');
            return;
        }
        const isNew = !editingProductId;
        const existing = products.find(p => p.id === id);
        if (isNew && existing) {
            toast('هذا المعرّف مستخدم لمنتج آخر بالفعل!', 'error');
            return;
        }

        saveProductBtn.disabled = true;
        saveProductBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';

        try {
            let finalImageUrl = prodImageUrl.value.trim() || 'image/image-1.jpeg';
            let finalImagePath = existing?.imagePath || '';
            const oldImagePath = existing?.imagePath || '';

            if (pendingProductImageFile) {
                setUploadStatus(isDemoMode ? 'جاري تجهيز الصورة...' : 'جاري رفع الصورة إلى Supabase Storage...');
                const uploaded = await uploadImageToSupabase(pendingProductImageFile, id);
                finalImageUrl = uploaded.url;
                finalImagePath = uploaded.path;
                prodImageUrl.value = finalImageUrl;
                if (oldImagePath && oldImagePath !== finalImagePath) {
                    deleteImageFromSupabase(oldImagePath);
                }
            }

            const contents = document.getElementById('prodContents').value
                .split('\n')
                .map(s => s.trim())
                .filter(Boolean);

            const productData = {
                id,
                sheetKey: document.getElementById('prodSheetKey').value.trim() || id,
                name: document.getElementById('prodName').value.trim(),
                badge: document.getElementById('prodBadge').value.trim(),
                category: document.getElementById('prodCategory').value || 'bestseller',
                shortDesc: document.getElementById('prodShortDesc').value.trim(),
                image: finalImageUrl,
                imagePath: finalImagePath,
                contents: contents.length ? contents : ['عبوة أصلية مغلقة بإحكام', 'تغليف شحن سري وآمن'],
                usage: document.getElementById('prodUsage').value.trim(),
                tiers: {
                    1: { label: document.getElementById('tier1Label').value.trim() || 'حبة وحدة', sheetLabel: '1 Pack', price: Number(document.getElementById('tier1Price').value) || 0, qtyPacks: 1 },
                    2: { label: document.getElementById('tier2Label').value.trim() || 'حبتين', sheetLabel: '2 Packs', price: Number(document.getElementById('tier2Price').value) || 0, qtyPacks: 2 },
                    3: { label: document.getElementById('tier3Label').value.trim() || '3 حبات', sheetLabel: '3 Packs', price: Number(document.getElementById('tier3Price').value) || 0, qtyPacks: 3 }
                },
                sortOrder: Number(document.getElementById('prodSortOrder').value) || 10,
                active: document.getElementById('prodActive').checked
            };

            await saveProductRemote(productData, isNew);
            if (isDemoMode) {
                refreshProductsUI();
                populateUtmProductSelect();
            }
            closeProductModal();
            toast(isNew ? 'تم إضافة المنتج بنجاح!' : 'تم تحديث المنتج بنجاح!');
        } catch (err) {
            setUploadStatus(err.message, true);
            toast(err.message, 'error');
        } finally {
            saveProductBtn.disabled = false;
            saveProductBtn.innerHTML = '<i class="fas fa-floppy-disk"></i> حفظ المنتج';
        }
    });
}

// ==========================================
// 12B. Hero Banner Editor (Linked Product + Tier + Supabase Image)
// ==========================================
function getHeroProductPool() {
    return products.length ? products : DEFAULT_PRODUCTS_SEED;
}

function getHeroSelectedProduct(prodId) {
    const pool = getHeroProductPool();
    return pool.find(p => p.id === prodId) || pool[0] || null;
}

function setHeroUploadStatus(msg, isError = false) {
    const el = document.getElementById('heroUploadStatus');
    if (!el) return;
    if (!msg) { el.hidden = true; return; }
    el.hidden = false;
    el.className = `upload-status-text${isError ? ' error' : ''}`;
    el.innerHTML = `<i class="fas ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${escapeHTML(msg)}</span>`;
}

function populateHeroTierOptions(product, selectedTier) {
    const tierSel = document.getElementById('heroCfgTier');
    if (!tierSel || !product) return;
    const prev = [1, 2, 3].includes(Number(selectedTier)) ? Number(selectedTier) : (Number(tierSel.value) || 2);
    tierSel.innerHTML = [1, 2, 3].map(k => {
        const t = product.tiers?.[k] || { label: `باقة ${k}`, price: 0 };
        const extra = k === 2 ? ' (الأكثر طلباً)' : (k === 3 ? ' (أفضل قيمة)' : '');
        return `<option value="${k}">${escapeHTML(t.label)} — ${t.price} ريال${extra}</option>`;
    }).join('');
    tierSel.value = String(prev);
    syncCustomSelectUI(tierSel);
}

function toggleHeroCustomUploadUI() {
    const mode = document.querySelector('input[name="heroImgMode"]:checked')?.value || 'product';
    const area = document.getElementById('heroCustomUploadArea');
    if (area) area.hidden = mode !== 'custom';
}

function updateHeroLivePreview() {
    const prodSel = document.getElementById('heroCfgProduct');
    const tierSel = document.getElementById('heroCfgTier');
    const product = getHeroSelectedProduct(prodSel?.value || heroConfig.productId);
    if (!product) return;

    const tierId = [1, 2, 3].includes(Number(tierSel?.value)) ? Number(tierSel.value) : 2;
    const tier = product.tiers?.[tierId] || product.tiers?.[2] || { label: 'حبتين', price: 0 };
    const t1 = product.tiers?.[1];
    const savings = (t1 && tierId > 1) ? Math.max(0, t1.price * tierId - tier.price) : 0;

    const mode = document.querySelector('input[name="heroImgMode"]:checked')?.value || 'product';
    const customUrl = (document.getElementById('heroCustomImageUrl')?.value || '').trim();
    const previewFileUrl = pendingHeroImageFile ? URL.createObjectURL(pendingHeroImageFile) : '';
    const imgSrc = mode === 'custom'
        ? (previewFileUrl || customUrl || product.image || 'image/image-3.jpeg')
        : (product.image || 'image/image-3.jpeg');

    const prevImg = document.getElementById('prevHeroImg');
    if (prevImg) prevImg.src = imgSrc;

    const upPrev = document.getElementById('heroUploadPreview');
    const upPh = document.getElementById('heroDropPlaceholder');
    if (upPrev && upPh) {
        const upSrc = previewFileUrl || customUrl;
        if (upSrc) { upPrev.src = upSrc; upPrev.hidden = false; upPh.hidden = true; }
        else { upPrev.src = ''; upPrev.hidden = true; upPh.hidden = false; }
    }

    const customFloatTitle = (document.getElementById('heroCfgFloatTitle')?.value || '').trim();
    const customFloatSub = (document.getElementById('heroCfgFloatSub')?.value || '').trim();
    const topTitle = (document.getElementById('heroCfgTopTitle')?.value || 'تغليف سري ومحكم').trim();
    const topSub = (document.getElementById('heroCfgTopSub')?.value || 'خصوصية وأمان تام').trim();
    const btnText = (document.getElementById('heroCfgBtnText')?.value || 'اطلب هذه المجموعة الحين').trim();

    const pTopT = document.getElementById('prevHeroTopTitle');
    const pTopS = document.getElementById('prevHeroTopSub');
    const pFlT = document.getElementById('prevHeroFloatTitle');
    const pFlS = document.getElementById('prevHeroFloatSub');
    const pBtn = document.getElementById('prevHeroBtnText');
    const pInfo = document.getElementById('prevHeroBindingInfo');

    if (pTopT) pTopT.textContent = topTitle;
    if (pTopS) pTopS.textContent = topSub;
    if (pFlT) pFlT.textContent = customFloatTitle || `${product.name} — ${tier.label}: ${tier.price} ريال`;
    if (pFlS) pFlS.textContent = customFloatSub || (savings > 0 ? `وفّر ${savings} ريال وتوصيل لكل المملكة` : 'تغليف سري وتوصيل لكل المملكة');
    if (pBtn) pBtn.textContent = btnText;
    if (pInfo) pInfo.innerHTML = `عند الضغط: يُضاف <strong>${escapeHTML(product.name)}</strong> (${escapeHTML(tier.label)} — ${tier.price} ريال) للسلة وينزل العميل للفورم فوراً.`;
}

function populateHeroForm() {
    const prodSel = document.getElementById('heroCfgProduct');
    if (!prodSel) return;
    const pool = getHeroProductPool();
    prodSel.innerHTML = pool.map(p => `<option value="${escapeHTML(p.id)}">${escapeHTML(p.name)} (${escapeHTML(p.id)})</option>`).join('');
    const targetId = pool.some(p => p.id === heroConfig.productId) ? heroConfig.productId : pool[0]?.id;
    if (targetId) prodSel.value = targetId;
    syncCustomSelectUI(prodSel);

    const product = getHeroSelectedProduct(targetId);
    populateHeroTierOptions(product, heroConfig.tier || 2);

    const btnInput = document.getElementById('heroCfgBtnText');
    const ftInput = document.getElementById('heroCfgFloatTitle');
    const fsInput = document.getElementById('heroCfgFloatSub');
    const ttInput = document.getElementById('heroCfgTopTitle');
    const tsInput = document.getElementById('heroCfgTopSub');
    const urlInput = document.getElementById('heroCustomImageUrl');

    if (btnInput) btnInput.value = heroConfig.btnText || 'اطلب هذه المجموعة الحين';
    if (ftInput) ftInput.value = heroConfig.floatTitle || '';
    if (fsInput) fsInput.value = heroConfig.floatSub || '';
    if (ttInput) ttInput.value = heroConfig.topTitle || 'تغليف سري ومحكم';
    if (tsInput) tsInput.value = heroConfig.topSub || 'خصوصية وأمان تام';
    if (urlInput) urlInput.value = heroConfig.customImage || '';

    const modeVal = heroConfig.useCustomImage ? 'custom' : 'product';
    const radio = document.querySelector(`input[name="heroImgMode"][value="${modeVal}"]`);
    if (radio) radio.checked = true;
    toggleHeroCustomUploadUI();
    updateHeroLivePreview();
}

document.getElementById('heroCfgProduct')?.addEventListener('change', (e) => {
    const product = getHeroSelectedProduct(e.target.value);
    populateHeroTierOptions(product, 2);
    updateHeroLivePreview();
});

['heroCfgTier', 'heroCfgBtnText', 'heroCfgFloatTitle', 'heroCfgFloatSub', 'heroCfgTopTitle', 'heroCfgTopSub', 'heroCustomImageUrl'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', updateHeroLivePreview);
        el.addEventListener('change', updateHeroLivePreview);
    }
});

document.querySelectorAll('input[name="heroImgMode"]').forEach(r => {
    r.addEventListener('change', () => {
        toggleHeroCustomUploadUI();
        updateHeroLivePreview();
    });
});

document.getElementById('heroAutoFillBtn')?.addEventListener('click', () => {
    document.getElementById('heroCfgFloatTitle').value = '';
    document.getElementById('heroCfgFloatSub').value = '';
    updateHeroLivePreview();
    toast('سيتم توليد عنوان وسعر الهيرو تلقائياً من المنتج المختار!', 'info');
});

const heroDropZone = document.getElementById('heroDropZone');
const heroImageFile = document.getElementById('heroImageFile');
function handleHeroFileSelect(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setHeroUploadStatus('الملف يجب أن يكون صورة.', true); return; }
    if (file.size > 5 * 1024 * 1024) { setHeroUploadStatus('حجم الصورة يجب ألا يتجاوز 5MB.', true); return; }
    pendingHeroImageFile = file;
    setHeroUploadStatus(isDemoMode
        ? `تم اختيار "${file.name}" (معاينة تجريبية)`
        : `جاهزة للرفع على Supabase عند الحفظ: ${file.name} (${Math.round(file.size / 1024)} KB)`);
    updateHeroLivePreview();
}
if (heroDropZone && heroImageFile) {
    heroDropZone.addEventListener('click', () => heroImageFile.click());
    heroDropZone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); heroImageFile.click(); }
    });
    heroImageFile.addEventListener('change', () => handleHeroFileSelect(heroImageFile.files?.[0]));
    heroDropZone.addEventListener('dragover', (e) => { e.preventDefault(); heroDropZone.classList.add('dragover'); });
    heroDropZone.addEventListener('dragleave', () => heroDropZone.classList.remove('dragover'));
    heroDropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        heroDropZone.classList.remove('dragover');
        handleHeroFileSelect(e.dataTransfer?.files?.[0]);
    });
}

document.getElementById('heroConfigForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById('saveHeroBtn');
    const mode = document.querySelector('input[name="heroImgMode"]:checked')?.value || 'product';
    const productId = document.getElementById('heroCfgProduct').value;
    const tier = Number(document.getElementById('heroCfgTier').value) || 2;

    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';

    try {
        let customImage = (document.getElementById('heroCustomImageUrl').value || '').trim();
        let customImagePath = heroConfig.customImagePath || '';
        const oldPath = heroConfig.customImagePath || '';

        if (mode === 'custom' && pendingHeroImageFile) {
            setHeroUploadStatus(isDemoMode ? 'جاري تجهيز الصورة...' : 'جاري رفع صورة الهيرو إلى Supabase Storage...');
            const uploaded = await uploadImageToSupabase(pendingHeroImageFile, 'hero-banner');
            customImage = uploaded.url;
            customImagePath = uploaded.path;
            document.getElementById('heroCustomImageUrl').value = customImage;
            if (oldPath && oldPath !== customImagePath) {
                deleteImageFromSupabase(oldPath);
            }
            pendingHeroImageFile = null;
            heroImageFile.value = '';
            setHeroUploadStatus('تم رفع صورة الهيرو على Supabase بنجاح!');
        }

        const nextHero = {
            productId,
            tier,
            btnText: (document.getElementById('heroCfgBtnText').value || 'اطلب هذه المجموعة الحين').trim(),
            useCustomImage: mode === 'custom' && Boolean(customImage),
            customImage,
            customImagePath,
            floatTitle: (document.getElementById('heroCfgFloatTitle').value || '').trim(),
            floatSub: (document.getElementById('heroCfgFloatSub').value || '').trim(),
            topTitle: (document.getElementById('heroCfgTopTitle').value || 'تغليف سري ومحكم').trim(),
            topSub: (document.getElementById('heroCfgTopSub').value || 'خصوصية وأمان تام').trim()
        };

        if (isDemoMode) {
            heroConfig = nextHero;
            localStorage.setItem(STORAGE_DEMO_HERO_KEY, JSON.stringify(heroConfig));
            updateHeroLivePreview();
            toast('تم حفظ إعدادات الهيرو في الوضع التجريبي!');
        } else if (fbServices?.db) {
            await fbServices.db.collection('settings').doc('hero').set(Object.assign({}, nextHero, {
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }));
            heroConfig = nextHero;
            updateHeroLivePreview();
            toast('تم حفظ الهيرو وربطه بالمتجر في Firebase بنجاح!');
        } else {
            throw new Error('Firebase غير متصل');
        }
    } catch (err) {
        setHeroUploadStatus(err.message, true);
        toast(err.message, 'error');
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-floppy-disk"></i> حفظ وتحديث الهيرو بالمتجر';
    }
});

// ==========================================
// 13. Customers Directory
// ==========================================
function renderCustomers() {
    const tbody = document.getElementById('customersBody');
    const countEl = document.getElementById('customersCountText');
    if (!tbody) return;

    const map = {};
    orders.forEach(o => {
        const phone = String(o.Phone || '').trim() || `no-phone-${o.OrderRef}`;
        if (!map[phone]) {
            map[phone] = { name: o.Name || '—', phone: o.Phone || '—', location: `${o.City || ''} ${o.Region ? `(${o.Region})` : ''}`.trim() || '—', count: 0, spent: 0, lastDate: o.CreatedAt || '', sampleOrder: o };
        }
        map[phone].count += 1;
        if (o.Status !== 'ملغي') map[phone].spent += parseAmount(o.Total);
        if ((o.CreatedAt || '') > map[phone].lastDate) map[phone].lastDate = o.CreatedAt;
    });

    const q = (customerSearch?.value || '').trim().toLowerCase();
    const list = Object.values(map)
        .filter(c => !q || `${c.name} ${c.phone} ${c.location}`.toLowerCase().includes(q))
        .sort((a, b) => b.spent - a.spent);

    if (countEl) countEl.textContent = `${list.length} عميل`;
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64756f;padding:24px;">لا يوجد عملاء مطابقين.</td></tr>';
        return;
    }

    tbody.innerHTML = list.map(c => `
        <tr>
            <td><strong>${escapeHTML(c.name)}</strong></td>
            <td dir="ltr" style="text-align:right;">${escapeHTML(c.phone)}</td>
            <td>${escapeHTML(c.location)}</td>
            <td><strong>${c.count}</strong></td>
            <td><strong>${formatSAR(c.spent)}</strong></td>
            <td style="font-size:0.8rem;color:#64756f;">${escapeHTML((c.lastDate || '').slice(0, 16) || '—')}</td>
            <td><a class="mini-action wa" href="${buildOrderWhatsAppURL(c.sampleOrder)}" target="_blank" rel="noopener" title="واتساب"><i class="fab fa-whatsapp"></i></a></td>
        </tr>
    `).join('');
}

if (customerSearch) customerSearch.addEventListener('input', renderCustomers);

// ==========================================
// 14. Order Detail Modal, Print Label & CSV Export
// ==========================================
function openOrderDetail(ref) {
    const o = orders.find(x => x.OrderRef === ref);
    if (!o || !orderDetailOverlay) return;
    activeDetailOrderRef = ref;
    detailTitle.textContent = o.OrderRef;
    detailWhatsappBtn.href = buildOrderWhatsAppURL(o);

    detailBody.innerHTML = `
        <div class="detail-row"><span>تاريخ الطلب</span><strong>${escapeHTML(o.CreatedAt || '—')}</strong></div>
        <div class="detail-row"><span>الحالة</span><strong>${escapeHTML(o.Status || 'جديد')}</strong></div>
        <div class="detail-row"><span>الاسم الكامل</span><strong>${escapeHTML(o.Name || '—')}</strong></div>
        <div class="detail-row"><span>رقم الجوال</span><strong dir="ltr">${escapeHTML(o.Phone || '—')}</strong></div>
        <div class="detail-row"><span>المنطقة</span><strong>${escapeHTML(o.Region || '—')}</strong></div>
        <div class="detail-row"><span>المحافظة / المدينة</span><strong>${escapeHTML(o.City || '—')}</strong></div>
        <div class="detail-row"><span>العنوان بالتفصيل</span><strong>${escapeHTML(o.Address || '—')}</strong></div>
        <div class="detail-row"><span>المنتجات والباقات</span><strong>${escapeHTML(o.Product || '—')}</strong></div>
        <div class="detail-row"><span>الإجمالي عند الاستلام</span><strong style="color:#065f46;font-size:1.05rem;">${formatSAR(parseAmount(o.Total))}</strong></div>
        <div class="detail-row"><span>مصدر الإعلان (UTM)</span><strong>${escapeHTML(sourceDisplay(cleanSource(o.UTM_Source)))} / ${escapeHTML(o.UTM_Campaign || '—')}</strong></div>
        <div class="detail-row"><span>الإعلان / المحتوى</span><strong>${escapeHTML(o.UTM_Content || '—')}</strong></div>
        ${o.Coupon ? `<div class="detail-row"><span>كود الخصم المستخدم</span><strong style="color:#b45309;">${escapeHTML(o.Coupon)}</strong></div>` : ''}
    `;

    // Feature 4: Duplicate warning, internal notes, status history
    const dupRefs = getDuplicateOrderRefs();
    const dupAlert = document.getElementById('detailDuplicateAlert');
    const dupText = document.getElementById('detailDuplicateText');
    if (dupAlert && dupText) {
        const isDup = dupRefs.has(o.OrderRef);
        dupAlert.hidden = !isDup;
        if (isDup) dupText.textContent = `تنبيه: يوجد طلب آخر بنفس رقم الجوال (${o.Phone}) خلال 24 ساعة — يُفضّل التأكد مع العميل قبل الشحن.`;
    }
    const noteInput = document.getElementById('detailNoteInput');
    if (noteInput) noteInput.value = o.AdminNote || '';

    const histWrap = document.getElementById('detailHistoryWrap');
    const histList = document.getElementById('detailHistoryList');
    if (histWrap && histList) {
        const hist = Array.isArray(o.StatusHistory) ? o.StatusHistory : [];
        histWrap.hidden = hist.length === 0;
        histList.innerHTML = hist.slice().reverse().map(h =>
            `<li>• <strong>${escapeHTML(h.from)}</strong> ← <strong>${escapeHTML(h.to)}</strong> — ${escapeHTML(h.by || 'admin')} (${escapeHTML(h.at || '')})</li>`
        ).join('');
    }

    orderDetailOverlay.classList.add('open');
    orderDetailOverlay.setAttribute('aria-hidden', 'false');
}

function closeOrderDetail() {
    orderDetailOverlay?.classList.remove('open');
    orderDetailOverlay?.setAttribute('aria-hidden', 'true');
    activeDetailOrderRef = null;
}

function printShippingLabel(ref) {
    const o = orders.find(x => x.OrderRef === ref);
    if (!o) return;
    const win = window.open('', '_blank', 'width=520,height=640');
    if (!win) { toast('اسمح بفتح النوافذ المنبثقة للطباعة', 'error'); return; }
    win.document.write(`
        <!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>بوليصة ${escapeHTML(o.OrderRef)}</title>
        <style>body{font-family:'IBM Plex Sans Arabic',Arial,sans-serif;padding:24px;color:#0f1715;}
        .box{border:2px solid #064e3b;border-radius:14px;padding:20px;}
        h2{margin:0 0 4px;color:#064e3b;} .muted{color:#64756f;font-size:13px;margin-bottom:14px;}
        .row{padding:8px 0;border-bottom:1px dashed #cbd5e1;display:flex;justify-content:space-between;gap:12px;}
        .cod{margin-top:16px;background:#eaf5f0;padding:12px;border-radius:10px;text-align:center;font-weight:700;font-size:18px;color:#064e3b;}
        </style></head><body><div class="box">
        <h2>متجر السعادة — بوليصة شحن</h2>
        <div class="muted">رقم الطلب: ${escapeHTML(o.OrderRef)} | التاريخ: ${escapeHTML(o.CreatedAt || '')}</div>
        <div class="row"><span>المستلم:</span><strong>${escapeHTML(o.Name)}</strong></div>
        <div class="row"><span>الجوال:</span><strong dir="ltr">${escapeHTML(o.Phone)}</strong></div>
        <div class="row"><span>المنطقة / المدينة:</span><strong>${escapeHTML(o.Region)} - ${escapeHTML(o.City)}</strong></div>
        <div class="row"><span>العنوان:</span><strong>${escapeHTML(o.Address)}</strong></div>
        <div class="row"><span>ملاحظة:</span><strong>تغليف سري — يُرجى الاتصال قبل التوصيل</strong></div>
        <div class="cod">المبلغ المطلوب عند الاستلام: ${formatSAR(parseAmount(o.Total))}</div>
        </div><script>window.onload=()=>window.print();<\/script></body></html>
    `);
    win.document.close();
}

function exportOrdersCSV() {
    const list = getFilteredOrders();
    if (list.length === 0) { toast('لا توجد طلبات للتصدير', 'info'); return; }
    const cols = ['OrderRef', 'CreatedAt', 'Status', 'Name', 'Phone', 'Region', 'City', 'Address', 'Product', 'TotalQty', 'Total', 'PaymentMethod', 'UTM_Source', 'UTM_Campaign', 'UTM_Content'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [cols.join(',')].concat(list.map(o => cols.map(c => esc(o[c])).join(',')));
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `saadah-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast(`تم تصدير ${list.length} طلب بصيغة CSV!`);
}

if (exportCsvBtn) exportCsvBtn.addEventListener('click', exportOrdersCSV);
if (closeDetailBtn) closeDetailBtn.addEventListener('click', closeOrderDetail);
if (orderDetailOverlay) orderDetailOverlay.addEventListener('click', (e) => { if (e.target === orderDetailOverlay) closeOrderDetail(); });
if (detailPrintBtn) detailPrintBtn.addEventListener('click', () => { if (activeDetailOrderRef) printShippingLabel(activeDetailOrderRef); });
if (detailDeleteBtn) {
    detailDeleteBtn.addEventListener('click', async () => {
        if (!activeDetailOrderRef || !confirm(`متأكد تبي تحذف الطلب ${activeDetailOrderRef}؟`)) return;
        try {
            await deleteOrderRemote(activeDetailOrderRef);
            closeOrderDetail();
            refreshAllUI();
            toast('تم حذف الطلب بنجاح');
        } catch (err) { toast(err.message, 'error'); }
    });
}

// Delegated Events (Orders & Products & Copy Rules)
document.addEventListener('change', async (e) => {
    const sel = e.target.closest('.status-select[data-ref]');
    if (!sel) return;
    const ref = sel.dataset.ref;
    const nextStatus = sel.value;
    const prevStatus = sel.dataset.status;
    sel.dataset.status = nextStatus;
    try {
        await updateStatusRemote(ref, nextStatus);
        refreshAllUI();
        toast(`تم تغيير حالة ${ref} إلى "${nextStatus}"`);
    } catch (err) {
        sel.value = prevStatus;
        sel.dataset.status = prevStatus;
        syncCustomSelectUI(sel);
        toast(err.message, 'error');
    }
});

document.addEventListener('click', async (e) => {
    const viewBtn = e.target.closest('[data-view-order]');
    if (viewBtn) { openOrderDetail(viewBtn.dataset.viewOrder); return; }

    const delOrderBtn = e.target.closest('[data-delete-order]');
    if (delOrderBtn) {
        const ref = delOrderBtn.dataset.deleteOrder;
        if (!confirm(`متأكد تبي تحذف الطلب ${ref}؟`)) return;
        try {
            await deleteOrderRemote(ref);
            refreshAllUI();
            toast('تم حذف الطلب بنجاح');
        } catch (err) { toast(err.message, 'error'); }
        return;
    }

    const editProdBtn = e.target.closest('[data-edit-product]');
    if (editProdBtn) { openProductModal(editProdBtn.dataset.editProduct); return; }

    const setCatBtn = e.target.closest('[data-set-category][data-product-id]');
    if (setCatBtn) {
        const prodId = setCatBtn.dataset.productId;
        const rawCat = setCatBtn.dataset.setCategory;
        const nextCategory = rawCat === 'value' ? 'value' : (rawCat === 'none' ? 'none' : 'bestseller');
        const p = products.find(x => x.id === prodId);
        const curCat = p?.category === 'value' ? 'value' : (p?.category === 'none' ? 'none' : 'bestseller');
        if (!p || curCat === nextCategory) return;
        setCatBtn.disabled = true;
        try {
            await saveProductRemote(Object.assign({}, p, { category: nextCategory }), false);
            if (isDemoMode) refreshProductsUI();
            const labelMap = { bestseller: 'الأكثر طلباً', value: 'أعلى توفير', none: 'لا شيء (بدون شريط)' };
            toast(`تم تحديث "${p.name}" إلى "${labelMap[nextCategory]}" على المتجر!`);
        } catch (err) {
            toast(err.message, 'error');
            setCatBtn.disabled = false;
        }
        return;
    }

    const toggleProdBtn = e.target.closest('[data-toggle-product]');
    if (toggleProdBtn) {
        const p = products.find(x => x.id === toggleProdBtn.dataset.toggleProduct);
        if (!p) return;
        const nextActive = p.active === false;
        try {
            await saveProductRemote(Object.assign({}, p, { active: nextActive }), false);
            if (isDemoMode) refreshProductsUI();
            toast(nextActive ? 'تم إظهار المنتج بالمتجر' : 'تم إخفاء المنتج مؤقتاً');
        } catch (err) { toast(err.message, 'error'); }
        return;
    }

    const delProdBtn = e.target.closest('[data-delete-product]');
    if (delProdBtn) {
        const id = delProdBtn.dataset.deleteProduct;
        if (!confirm(`متأكد تبي تحذف المنتج (${id}) نهائياً؟`)) return;
        try {
            await deleteProductRemote(id);
            if (isDemoMode) { refreshProductsUI(); populateUtmProductSelect(); }
            toast('تم حذف المنتج بنجاح');
        } catch (err) { toast(err.message, 'error'); }
        return;
    }

    const copyBtn = e.target.closest('[data-copy-target]');
    if (copyBtn) {
        const el = document.getElementById(copyBtn.dataset.copyTarget);
        if (!el) return;
        navigator.clipboard?.writeText(el.textContent).then(() => toast('تم نسخ الكود بنجاح!'))
            .catch(() => toast('حدّد النص وانسخه يدوياً', 'info'));
    }
});

// ==========================================
// 15. Settings, Change Password & Cloud Config Forms
// ==========================================
function populateSettingsForm() {
    const w = document.getElementById('cfgWhatsapp');
    const u = document.getElementById('cfgScriptUrl');
    const b = document.getElementById('cfgSheetsBackup');
    const mp = document.getElementById('cfgMetaPixel');
    const tp = document.getElementById('cfgTiktokPixel');
    const sp = document.getElementById('cfgSnapPixel');
    const sa = document.getElementById('cfgSoundAlerts');
    if (w) w.value = storeSettings.whatsapp || '';
    if (u) u.value = storeSettings.sheetsScriptUrl || '';
    if (b) b.checked = Boolean(storeSettings.sheetsBackupEnabled);
    if (mp) mp.value = storeSettings.pixels?.metaPixelId || '';
    if (tp) tp.value = storeSettings.pixels?.tiktokPixelId || '';
    if (sp) sp.value = storeSettings.pixels?.snapPixelId || '';
    if (sa) sa.checked = storeSettings.soundAlerts !== false;
}

function populateCloudConfigForms() {
    const fb = cloudConfig.firebase || {};
    const sb = cloudConfig.supabase || {};
    const settingsPairs = [
        ['setFbApiKey', fb.apiKey], ['setFbAuthDomain', fb.authDomain], ['setFbProjectId', fb.projectId],
        ['setFbStorageBucket', fb.storageBucket], ['setFbSenderId', fb.messagingSenderId], ['setFbAppId', fb.appId],
        ['setAuthDomain', cloudConfig.authDomainForUsername],
        ['setSbUrl', sb.url], ['setSbAnonKey', sb.anonKey], ['setSbBucket', sb.bucket || 'products'], ['setSbFolder', sb.folder || 'images']
    ];
    // Only fill sensitive Settings inputs after owner PIN unlock
    settingsPairs.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = ownerSecretsUnlocked ? (val || '') : '';
    });

    const qcPairs = [
        ['qcFbApiKey', fb.apiKey], ['qcFbAuthDomain', fb.authDomain], ['qcFbProjectId', fb.projectId],
        ['qcFbStorageBucket', fb.storageBucket], ['qcFbSenderId', fb.messagingSenderId], ['qcFbAppId', fb.appId],
        ['qcAuthDomain', cloudConfig.authDomainForUsername],
        ['qcSbUrl', sb.url], ['qcSbAnonKey', sb.anonKey], ['qcSbBucket', sb.bucket || 'products'], ['qcSbFolder', sb.folder || 'images']
    ];
    qcPairs.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = ownerSecretsUnlocked ? (val || '') : '';
    });
}

function setOwnerSecretsLocked(unlocked) {
    ownerSecretsUnlocked = Boolean(unlocked);
    const gate = document.getElementById('ownerLockGate');
    const bar = document.getElementById('ownerUnlockedBar');
    const keysPanel = document.getElementById('cloudKeysPanel');
    const rulesPanel = document.getElementById('cloudRulesPanel');
    const errEl = document.getElementById('ownerLockError');
    const pinInput = document.getElementById('ownerPinInput');

    if (gate) gate.hidden = ownerSecretsUnlocked;
    if (bar) bar.hidden = !ownerSecretsUnlocked;
    if (keysPanel) keysPanel.hidden = !ownerSecretsUnlocked;
    if (rulesPanel) rulesPanel.hidden = !ownerSecretsUnlocked;
    if (errEl) errEl.hidden = true;
    if (pinInput && !ownerSecretsUnlocked) pinInput.value = '';
    populateCloudConfigForms();
}

document.getElementById('ownerUnlockForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pinInput = document.getElementById('ownerPinInput');
    const errEl = document.getElementById('ownerLockError');
    const entered = (pinInput?.value || '').trim();
    if (entered === OWNER_SECRETS_PIN) {
        setOwnerSecretsLocked(true);
        toast('تم فتح قسم مفاتيح الربط وقواعد الحماية!');
    } else {
        if (errEl) {
            errEl.textContent = 'الرمز السري غير صحيح!';
            errEl.hidden = false;
        }
        pinInput?.focus();
    }
});

document.getElementById('ownerRelockBtn')?.addEventListener('click', () => {
    setOwnerSecretsLocked(false);
    toast('تم قفل القسم بنجاح', 'info');
});

document.getElementById('settingsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    storeSettings = Object.assign({}, storeSettings, {
        whatsapp: document.getElementById('cfgWhatsapp').value.trim(),
        sheetsScriptUrl: document.getElementById('cfgScriptUrl').value.trim(),
        sheetsBackupEnabled: document.getElementById('cfgSheetsBackup').checked
    });
    saveLocalStorePrefs();
    if (!isDemoMode && fbServices?.db) {
        try {
            await fbServices.db.collection('settings').doc('store').set(Object.assign({}, storeSettings, {
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }), { merge: true });
            toast('تم حفظ إعدادات المتجر في Firestore!');
        } catch (err) { toast(`فشل الحفظ: ${err.message}`, 'error'); }
    } else {
        toast('تم حفظ الإعدادات محلياً (الوضع التجريبي)');
    }
});

document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isDemoMode || !currentUser || !fbServices?.auth) {
        toast('تغيير كلمة السر متاح فقط عند تسجيل الدخول بحساب Firebase حقيقي', 'info');
        return;
    }
    const curPass = document.getElementById('curPasswordInput').value;
    const newPass = document.getElementById('newPasswordInput').value;
    if (!curPass || newPass.length < 6) {
        toast('أدخل كلمة السر الحالية وكلمة سر جديدة لا تقل عن 6 أحرف', 'error');
        return;
    }
    const btn = document.getElementById('changePassBtn');
    btn.disabled = true;
    try {
        const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, curPass);
        await currentUser.reauthenticateWithCredential(cred);
        await currentUser.updatePassword(newPass);
        document.getElementById('curPasswordInput').value = '';
        document.getElementById('newPasswordInput').value = '';
        toast('تم تغيير كلمة السر بنجاح!');
    } catch (err) {
        toast(mapFirebaseAuthError(err), 'error');
    } finally {
        btn.disabled = false;
    }
});

function saveCloudOverrideFromPrefix(prefix) {
    const val = (suffix) => (document.getElementById(prefix + suffix)?.value || '').trim();
    const override = {
        firebase: {
            apiKey: val('FbApiKey'),
            authDomain: val('FbAuthDomain'),
            projectId: val('FbProjectId'),
            storageBucket: val('FbStorageBucket'),
            messagingSenderId: val('FbSenderId'),
            appId: val('FbAppId')
        },
        authDomainForUsername: val('AuthDomain') || 'saadah.store',
        supabase: {
            url: val('SbUrl'),
            anonKey: val('SbAnonKey'),
            bucket: val('SbBucket') || 'products',
            folder: val('SbFolder') || 'images'
        }
    };
    localStorage.setItem(window.SAADAH_CLOUD_OVERRIDE_KEY, JSON.stringify(override));
}

document.getElementById('cloudConfigSettingsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveCloudOverrideFromPrefix('set');
    toast('تم حفظ المفاتيح! جاري إعادة التحميل...');
    setTimeout(() => window.location.reload(), 700);
});

document.getElementById('testCloudBtn')?.addEventListener('click', async () => {
    const url = (document.getElementById('setSbUrl')?.value || '').trim();
    const key = (document.getElementById('setSbAnonKey')?.value || '').trim();
    const bucket = (document.getElementById('setSbBucket')?.value || 'products').trim();
    if (!url || !key) { toast('أدخل رابط Supabase و Anon Key أولاً', 'error'); return; }
    try {
        const tempClient = window.supabase.createClient(url, key);
        const { error } = await tempClient.storage.from(bucket).list('', { limit: 1 });
        if (error) throw error;
        toast(`Supabase متصل بنجاح والوصول إلى الـ Bucket (${bucket}) شغال!`);
    } catch (err) {
        toast(`فشل الاتصال بـ Supabase: ${err.message}`, 'error');
    }
});

document.getElementById('resetCloudOverrideBtn')?.addEventListener('click', () => {
    if (!confirm('سيتم مسح المفاتيح المؤقتة في المتصفح والعودة لقيم cloud-config.js. متابعة؟')) return;
    localStorage.removeItem(window.SAADAH_CLOUD_OVERRIDE_KEY);
    toast('تمت استعادة الإعدادات الافتراضية، جاري إعادة التحميل...', 'info');
    setTimeout(() => window.location.reload(), 700);
});

// Quick Cloud Config Modal (from Login Gate — protected by Luxury Owner PIN Modal)
const ownerPinModalOverlay = document.getElementById('ownerPinModalOverlay');
const ownerPinModalInput = document.getElementById('ownerPinModalInput');
const ownerPinModalError = document.getElementById('ownerPinModalError');

function openOwnerPinModal() {
    if (!ownerPinModalOverlay) return;
    if (ownerPinModalError) ownerPinModalError.hidden = true;
    if (ownerPinModalInput) {
        ownerPinModalInput.value = '';
        ownerPinModalInput.type = 'password';
    }
    const eyeIcon = ownerPinModalOverlay.querySelector('.toggle-pass-btn i');
    if (eyeIcon) eyeIcon.className = 'far fa-eye';
    ownerPinModalOverlay.querySelector('.toggle-pass-btn')?.classList.remove('is-showing');
    ownerPinModalOverlay.classList.add('open');
    ownerPinModalOverlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => ownerPinModalInput?.focus(), 100);
}

function closeOwnerPinModal() {
    ownerPinModalOverlay?.classList.remove('open');
    ownerPinModalOverlay?.setAttribute('aria-hidden', 'true');
}

document.getElementById('closeOwnerPinModalBtn')?.addEventListener('click', closeOwnerPinModal);
document.getElementById('cancelOwnerPinModalBtn')?.addEventListener('click', closeOwnerPinModal);
ownerPinModalOverlay?.addEventListener('click', (e) => {
    if (e.target === ownerPinModalOverlay) closeOwnerPinModal();
});

document.getElementById('ownerPinModalForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = (ownerPinModalInput?.value || '').trim();
    if (entered === OWNER_SECRETS_PIN) {
        ownerSecretsUnlocked = true;
        closeOwnerPinModal();
        populateCloudConfigForms();
        quickConfigOverlay?.classList.add('open');
        quickConfigOverlay?.setAttribute('aria-hidden', 'false');
        toast('تم فتح إعدادات المالك!');
    } else {
        if (ownerPinModalError) {
            ownerPinModalError.textContent = 'الرمز السري غير صحيح — حاول مرة أخرى';
            ownerPinModalError.hidden = false;
            // Re-trigger shake animation
            ownerPinModalError.style.animation = 'none';
            void ownerPinModalError.offsetHeight;
            ownerPinModalError.style.animation = '';
        }
        ownerPinModalInput?.focus();
    }
});

function openQuickConfigModal() {
    if (!ownerSecretsUnlocked) {
        openOwnerPinModal();
        return;
    }
    populateCloudConfigForms();
    quickConfigOverlay?.classList.add('open');
    quickConfigOverlay?.setAttribute('aria-hidden', 'false');
}
function closeQuickConfigModal() {
    quickConfigOverlay?.classList.remove('open');
    quickConfigOverlay?.setAttribute('aria-hidden', 'true');
}
openQuickConfigBtn?.addEventListener('click', openQuickConfigModal);
document.getElementById('closeQuickConfigBtn')?.addEventListener('click', closeQuickConfigModal);
document.getElementById('cancelQuickConfigBtn')?.addEventListener('click', closeQuickConfigModal);
quickConfigOverlay?.addEventListener('click', (e) => { if (e.target === quickConfigOverlay) closeQuickConfigModal(); });
document.getElementById('quickConfigForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveCloudOverrideFromPrefix('qc');
    closeQuickConfigModal();
    toast('تم حفظ المفاتيح! جاري إعادة التحميل...');
    setTimeout(() => window.location.reload(), 600);
});

// ==========================================
// 15B. Features 1, 2, 4, 5, 6, 7 Event Handlers
// ==========================================

// Feature 1: Sound toggle, test chime & browser notifications
document.getElementById('soundToggleBtn')?.addEventListener('click', () => {
    storeSettings.soundAlerts = !storeSettings.soundAlerts;
    saveLocalStorePrefs();
    updateSoundButtonUI();
    if (storeSettings.soundAlerts) playOrderChime();
    toast(storeSettings.soundAlerts ? 'تم تفعيل صوت الطلبات الجديدة' : 'تم كتم صوت الطلبات الجديدة', 'info');
});

document.getElementById('testSoundBtn')?.addEventListener('click', () => {
    playOrderChime();
    toast('تم تشغيل صوت التنبيه التجريبي!', 'info');
});

document.getElementById('enableBrowserNotifBtn')?.addEventListener('click', async () => {
    if (typeof Notification === 'undefined') { toast('المتصفح لا يدعم إشعارات سطح المكتب', 'error'); return; }
    const perm = await Notification.requestPermission();
    toast(perm === 'granted' ? 'تم تفعيل إشعارات المتصفح بنجاح!' : 'تم رفض صلاحية الإشعارات من المتصفح', perm === 'granted' ? 'success' : 'info');
});

// Feature 2: Global Date Range Filter
document.getElementById('dateFilterPills')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.date-pill[data-range]');
    if (!pill) return;
    document.querySelectorAll('#dateFilterPills .date-pill').forEach(b => b.classList.toggle('active', b === pill));
    dateRangeState.range = pill.dataset.range;
    const customWrap = document.getElementById('customDateRangeWrap');
    if (customWrap) customWrap.hidden = dateRangeState.range !== 'custom';
    renderKPIs();
    renderRecentOrders();
    renderCharts();
    renderUtmAnalytics();
    renderTopViewedProducts();
    updateProfitCalculator();
});

['dateFilterFrom', 'dateFilterTo'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => {
        dateRangeState.from = document.getElementById('dateFilterFrom')?.value || '';
        dateRangeState.to = document.getElementById('dateFilterTo')?.value || '';
        renderKPIs();
        renderRecentOrders();
        renderCharts();
        renderUtmAnalytics();
        renderTopViewedProducts();
        updateProfitCalculator();
    });
});

// Feature 4: Save Order Internal Note
document.getElementById('saveDetailNoteBtn')?.addEventListener('click', async () => {
    if (!activeDetailOrderRef) return;
    const noteText = (document.getElementById('detailNoteInput')?.value || '').trim();
    try {
        await saveOrderNoteRemote(activeDetailOrderRef, noteText);
        toast('تم حفظ الملاحظة على الطلب!');
    } catch (err) {
        toast(err.message, 'error');
    }
});

// Feature 5: Ad Pixels Form
document.getElementById('pixelsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    storeSettings.pixels = {
        metaPixelId: (document.getElementById('cfgMetaPixel')?.value || '').trim(),
        tiktokPixelId: (document.getElementById('cfgTiktokPixel')?.value || '').trim(),
        snapPixelId: (document.getElementById('cfgSnapPixel')?.value || '').trim()
    };
    storeSettings.soundAlerts = Boolean(document.getElementById('cfgSoundAlerts')?.checked);
    saveLocalStorePrefs();
    updateSoundButtonUI();
    if (!isDemoMode && fbServices?.db) {
        try {
            await fbServices.db.collection('settings').doc('store').set(Object.assign({}, storeSettings, {
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }), { merge: true });
            toast('تم حفظ البكسلات وإعدادات التنبيه في Firebase!');
        } catch (err) { toast(`فشل الحفظ: ${err.message}`, 'error'); }
    } else {
        toast('تم حفظ البكسلات محلياً (الوضع التجريبي)');
    }
});

// Feature 6 & 7: Content CMS (Announcement Ticker, Coupons, Reviews, FAQ)
function renderContentCmsUI() {
    // 1. Ticker
    const tEnabled = document.getElementById('tickerEnabled');
    const tLines = document.getElementById('tickerLinesInput');
    if (tEnabled) tEnabled.checked = storeContent.tickerEnabled !== false;
    if (tLines) tLines.value = (storeContent.tickerItems || []).join('\n');

    // 2. Coupons
    const cList = document.getElementById('couponsList');
    if (cList) {
        const coupons = storeContent.coupons || [];
        cList.innerHTML = coupons.length === 0
            ? '<p style="color:#64756f;font-size:0.84rem;text-align:center;padding:12px;">لا توجد أكواد خصم مضافة بعد.</p>'
            : coupons.map((c, idx) => `
                <div class="cms-row">
                    <div>
                        <strong dir="ltr" style="display:inline-block;">${escapeHTML(c.code)}</strong>
                        <small> — ${c.type === 'percent' ? `خصم ${c.value}%` : `خصم ${c.value} ريال`} ${c.active === false ? '(معطّل)' : '(مفعّل)'}</small>
                    </div>
                    <div class="row-actions">
                        <button type="button" class="mini-action" data-toggle-coupon="${idx}" title="تفعيل/تعطيل"><i class="fas ${c.active === false ? 'fa-eye' : 'fa-eye-slash'}"></i></button>
                        <button type="button" class="mini-action" data-del-coupon="${idx}" title="حذف"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `).join('');
    }

    // 3. Reviews
    const rList = document.getElementById('reviewsCmsList');
    if (rList) {
        const reviews = storeContent.reviews || [];
        rList.innerHTML = reviews.length === 0
            ? '<p style="color:#64756f;font-size:0.84rem;">لم تُضف تقييمات مخصصة بعد — المتجر يعرض حالياً التقييمات الافتراضية.</p>'
            : reviews.map((r, idx) => `
                <div class="cms-review-card">
                    ${r.image ? `<img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.name)}">` : ''}
                    <div class="cms-review-head">
                        <span class="cms-review-stars">${'★'.repeat(Number(r.rating) || 5)}</span>
                        <button type="button" class="mini-action" data-del-review="${idx}" title="حذف"><i class="fas fa-trash"></i></button>
                    </div>
                    <p>${escapeHTML(r.text)}</p>
                    <div><strong>${escapeHTML(r.name)}</strong><br><small style="color:#64756f;">${escapeHTML(r.city || '')}</small></div>
                </div>
            `).join('');
    }

    // 4. FAQs
    const fList = document.getElementById('faqsCmsList');
    if (fList) {
        const faqs = storeContent.faqs || [];
        fList.innerHTML = faqs.length === 0
            ? '<p style="color:#64756f;font-size:0.84rem;">لم تُضف أسئلة مخصصة بعد — المتجر يعرض حالياً الأسئلة الافتراضية.</p>'
            : faqs.map((f, idx) => `
                <div class="cms-row">
                    <div>
                        <strong>${escapeHTML(f.question)}</strong>
                        <small>${escapeHTML(f.answer)}</small>
                    </div>
                    <button type="button" class="mini-action" data-del-faq="${idx}" title="حذف"><i class="fas fa-trash"></i></button>
                </div>
            `).join('');
    }
}

document.getElementById('tickerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lines = (document.getElementById('tickerLinesInput')?.value || '')
        .split('\n').map(s => s.trim()).filter(Boolean);
    storeContent.tickerEnabled = Boolean(document.getElementById('tickerEnabled')?.checked);
    storeContent.tickerItems = lines.length ? lines : DEFAULT_STORE_CONTENT.tickerItems.slice();
    try {
        await saveStoreContentRemote();
        toast('تم حفظ شريط الإعلان العلوي وتحديثه في المتجر!');
    } catch (err) { toast(err.message, 'error'); }
});

document.getElementById('couponForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = (document.getElementById('couponCodeInput')?.value || '').trim().toUpperCase();
    const type = document.getElementById('couponTypeInput')?.value || 'percent';
    const value = Number(document.getElementById('couponValueInput')?.value) || 0;
    if (!code || value <= 0) { toast('أدخل كود وقيمة خصم صالحة', 'error'); return; }
    if ((storeContent.coupons || []).some(c => c.code === code)) { toast('هذا الكود موجود بالفعل', 'error'); return; }
    storeContent.coupons = (storeContent.coupons || []).concat({ code, type, value, active: true });
    try {
        await saveStoreContentRemote();
        e.target.reset();
        renderContentCmsUI();
        toast(`تم إضافة كود الخصم ${code}!`);
    } catch (err) { toast(err.message, 'error'); }
});

document.getElementById('reviewForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('addReviewBtn');
    const name = (document.getElementById('revNameInput')?.value || '').trim();
    const city = (document.getElementById('revCityInput')?.value || '').trim();
    const rating = Number(document.getElementById('revRatingInput')?.value) || 5;
    const text = (document.getElementById('revTextInput')?.value || '').trim();
    const fileInput = document.getElementById('revImageFile');
    const file = fileInput?.files?.[0];
    if (!name || !text) { toast('أدخل اسم العميل ونص التقييم', 'error'); return; }

    btn.disabled = true;
    try {
        let image = '';
        let imagePath = '';
        if (file) {
            const up = await uploadImageToSupabase(file, `review-${Date.now()}`);
            image = up.url;
            imagePath = up.path;
        }
        storeContent.reviews = [{ name, city, rating, text, image, imagePath }].concat(storeContent.reviews || []);
        await saveStoreContentRemote();
        e.target.reset();
        renderContentCmsUI();
        toast('تم إضافة التقييم وحفظه!');
    } catch (err) {
        toast(err.message, 'error');
    } finally {
        btn.disabled = false;
    }
});

document.getElementById('faqForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = (document.getElementById('faqQuestionInput')?.value || '').trim();
    const answer = (document.getElementById('faqAnswerInput')?.value || '').trim();
    if (!question || !answer) return;
    storeContent.faqs = (storeContent.faqs || []).concat({ question, answer });
    try {
        await saveStoreContentRemote();
        e.target.reset();
        renderContentCmsUI();
        toast('تم إضافة السؤال الشائع!');
    } catch (err) { toast(err.message, 'error'); }
});

document.addEventListener('click', async (e) => {
    const tc = e.target.closest('[data-toggle-coupon]');
    if (tc) {
        const idx = Number(tc.dataset.toggleCoupon);
        const c = storeContent.coupons?.[idx];
        if (!c) return;
        c.active = c.active === false;
        try { await saveStoreContentRemote(); renderContentCmsUI(); toast('تم تحديث حالة الكود'); }
        catch (err) { toast(err.message, 'error'); }
        return;
    }
    const dc = e.target.closest('[data-del-coupon]');
    if (dc) {
        const idx = Number(dc.dataset.delCoupon);
        storeContent.coupons.splice(idx, 1);
        try { await saveStoreContentRemote(); renderContentCmsUI(); toast('تم حذف كود الخصم'); }
        catch (err) { toast(err.message, 'error'); }
        return;
    }
    const dr = e.target.closest('[data-del-review]');
    if (dr) {
        const idx = Number(dr.dataset.delReview);
        const removed = storeContent.reviews.splice(idx, 1)[0];
        if (removed?.imagePath) deleteImageFromSupabase(removed.imagePath);
        try { await saveStoreContentRemote(); renderContentCmsUI(); toast('تم حذف التقييم'); }
        catch (err) { toast(err.message, 'error'); }
        return;
    }
    const df = e.target.closest('[data-del-faq]');
    if (df) {
        const idx = Number(df.dataset.delFaq);
        storeContent.faqs.splice(idx, 1);
        try { await saveStoreContentRemote(); renderContentCmsUI(); toast('تم حذف السؤال'); }
        catch (err) { toast(err.message, 'error'); }
    }
});

// ==========================================
// 15C. Custom Luxury Dropdown System (auto-enhances all <select> in dashboard)
// ==========================================
let activeCustomMenu = null;
let activeCustomWrap = null;
let activeCustomSelect = null;

function statusDotClass(val) {
    return `st-${String(val || '').trim().replace(/\s+/g, '-')}`;
}

function closeActiveCustomDropdown() {
    if (activeCustomMenu) {
        activeCustomMenu.remove();
        activeCustomMenu = null;
    }
    if (activeCustomWrap) {
        activeCustomWrap.classList.remove('is-open');
        const trig = activeCustomWrap.querySelector('.cselect-trigger');
        if (trig) trig.setAttribute('aria-expanded', 'false');
        activeCustomWrap = null;
    }
    activeCustomSelect = null;
}

function syncCustomSelectUI(sel) {
    const wrap = sel._cselectWrap;
    if (!wrap) return;
    const isStatus = sel.classList.contains('status-select');
    const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
    const labelText = selectedOpt ? selectedOpt.textContent : '—';
    const labelEl = wrap.querySelector('.cselect-label');
    if (labelEl) {
        labelEl.innerHTML = isStatus
            ? `<span class="cselect-dot ${escapeHTML(statusDotClass(sel.value))}"></span><span>${escapeHTML(labelText)}</span>`
            : escapeHTML(labelText);
    }
    if (isStatus) {
        wrap.dataset.status = sel.value || 'جديد';
    }
    wrap.classList.toggle('is-disabled', Boolean(sel.disabled));
}

function openCustomDropdown(sel, wrap) {
    if (activeCustomSelect === sel) {
        closeActiveCustomDropdown();
        return;
    }
    closeActiveCustomDropdown();
    if (sel.disabled) return;

    const isStatus = sel.classList.contains('status-select');
    const menu = document.createElement('div');
    menu.className = 'cselect-menu';
    menu.setAttribute('role', 'listbox');

    Array.from(sel.options).forEach((opt) => {
        if (opt.hidden) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cselect-option${opt.value === sel.value ? ' is-selected' : ''}`;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(opt.value === sel.value));
        const dotHTML = isStatus ? `<span class="cselect-dot ${escapeHTML(statusDotClass(opt.value))}"></span>` : '';
        btn.innerHTML = `<span class="cselect-option-main">${dotHTML}<span>${escapeHTML(opt.textContent)}</span></span><i class="fas fa-check cselect-check"></i>`;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const changed = sel.value !== opt.value;
            sel.value = opt.value;
            syncCustomSelectUI(sel);
            closeActiveCustomDropdown();
            if (changed) {
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        menu.appendChild(btn);
    });

    document.body.appendChild(menu);

    // Position menu cleanly using fixed viewport coordinates (never clipped!)
    const rect = wrap.getBoundingClientRect();
    const minW = Math.max(rect.width, isStatus ? 148 : 168);
    menu.style.minWidth = `${minW}px`;
    const menuRect = menu.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;

    if (spaceBelow >= menuRect.height || spaceBelow >= spaceAbove) {
        menu.style.top = `${Math.min(window.innerHeight - menuRect.height - 10, rect.bottom + 6)}px`;
    } else {
        menu.style.top = `${Math.max(10, rect.top - menuRect.height - 6)}px`;
    }

    // Align right edge with trigger in RTL and clamp inside viewport
    let leftPos = rect.right - menuRect.width;
    if (leftPos < 10) leftPos = 10;
    if (leftPos + menuRect.width > window.innerWidth - 10) {
        leftPos = window.innerWidth - menuRect.width - 10;
    }
    menu.style.left = `${leftPos}px`;

    wrap.classList.add('is-open');
    wrap.querySelector('.cselect-trigger')?.setAttribute('aria-expanded', 'true');
    activeCustomMenu = menu;
    activeCustomWrap = wrap;
    activeCustomSelect = sel;
}

function enhanceSelectElement(sel) {
    if (!sel || sel.dataset.cselectReady === '1') {
        if (sel && sel._cselectWrap) syncCustomSelectUI(sel);
        return;
    }
    sel.dataset.cselectReady = '1';

    const isStatus = sel.classList.contains('status-select');
    const isFull = Boolean(sel.closest('.field'));
    const isCoupon = Boolean(sel.closest('.coupon-add-form'));

    const wrap = document.createElement('div');
    wrap.className = `cselect-wrap${isStatus ? ' is-status' : ''}${isFull ? ' is-full' : ''}${isCoupon ? ' is-coupon' : ''}`;
    if (isStatus) wrap.dataset.status = sel.value || 'جديد';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cselect-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<span class="cselect-label"></span><i class="fas fa-chevron-down cselect-chevron"></i>`;

    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCustomDropdown(sel, wrap);
    });

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    wrap.appendChild(trigger);
    sel.classList.add('cselect-native-hidden');
    sel.tabIndex = -1;
    sel._cselectWrap = wrap;

    syncCustomSelectUI(sel);
    sel.addEventListener('change', () => syncCustomSelectUI(sel));
}

function enhanceAllDashboardSelects(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('select').forEach(enhanceSelectElement);
}

document.addEventListener('click', (e) => {
    if (!activeCustomMenu) return;
    if (activeCustomMenu.contains(e.target) || activeCustomWrap?.contains(e.target)) return;
    closeActiveCustomDropdown();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (activeCustomMenu) closeActiveCustomDropdown();
        if (ownerPinModalOverlay?.classList.contains('open')) closeOwnerPinModal();
    }
});

window.addEventListener('resize', closeActiveCustomDropdown);
window.addEventListener('scroll', (e) => {
    if (activeCustomMenu && !activeCustomMenu.contains(e.target)) {
        closeActiveCustomDropdown();
    }
}, true);

// Auto-enhance dynamically added selects & keep option lists synced
const cselectObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
        if (m.type === 'childList') {
            if (m.target.tagName === 'SELECT') {
                syncCustomSelectUI(m.target);
            }
            m.addedNodes.forEach(node => {
                if (node.nodeType !== 1) return;
                if (node.tagName === 'SELECT') enhanceSelectElement(node);
                else if (node.querySelectorAll) enhanceAllDashboardSelects(node);
            });
        }
    }
});

// ==========================================
// 16. Bootstrap (Firebase Auth State Observer)
// ==========================================
(function init() {
    initCloudClients();
    populateCloudConfigForms();
    populateUtmProductSelect();
    setOwnerSecretsLocked(false);
    enhanceAllDashboardSelects(document);
    cselectObserver.observe(document.body, { childList: true, subtree: true });

    if (fbServices && fbServices.auth) {
        fbServices.auth.onAuthStateChanged((user) => {
            if (isDemoMode) return;
            if (user) {
                currentUser = user;
                showDashboardShell();
                attachFirestoreListeners();
            } else {
                currentUser = null;
                showAuthGate();
            }
        });
    } else {
        showAuthGate();
    }
})();
