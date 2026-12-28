// ==========================================
// 1. Central Store & Ads Tracking Configuration
// ==========================================
const CONFIG = {
    // رابط Google Apps Script Web App (تم إرفاق كود الشيت الكامل في ملف google-apps-script.gs)
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbw08t4z6Qi8uF-C_EScKNXBvQ5AECw1p7p1YwHQRCCJVf0UrKlDNUECXi9h-NXySdrqhQ/exec',

    // ضع رقم واتساب السعودي بصيغة دولية بدون + (مثال: 966501234567)
    WHATSAPP_NUMBER: '+9660579161644',

    // ضع معرفات البكسلات عند جاهزيتها وسيتم ربطها تلقائياً
    PIXELS: {
        metaPixelId: '',
        tiktokPixelId: '',
        snapPixelId: ''
    },

    CURRENCY: 'SAR'
};

// ==========================================
// 2. Product Catalog (Prices, Contents, Usage)
// ==========================================
const PRODUCTS = {
    basic: {
        id: 'basic',
        name: 'المجموعة الأساسية — كريم CAIQING',
        sheetKey: 'Basic',
        badge: 'الأكثر طلباً — الأنسب للبداية',
        shortDesc: 'كريم للعناية الرجالية مصمّم للمساعدة على تأخير القذف وإطالة المدة ودعم الثقة والراحة وقت العلاقة، بقوام خفيف وسريع الامتصاص (50 مل).',
        image: 'image/image-1.jpeg',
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
        }
    },
    basic2: {
        id: 'basic2',
        name: 'المجموعة الأساسية 2 — كريم XXXL',
        sheetKey: 'Basic2',
        badge: 'إصدار مميز',
        shortDesc: 'كريم موضعي للعناية اليومية بالرجال، يساعد على ترطيب البشرة ودعم الشعور بالامتلاء والحيوية وتعزيز الثقة بالنفس (50 مل).',
        image: 'image/image-2.jpeg',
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
        }
    },
    special: {
        id: 'special',
        name: 'المجموعة الخاصة — بخاخ فيجا 50000',
        sheetKey: 'Special',
        badge: 'عرض اقتصادي',
        shortDesc: 'بخاخ موضعي بفيتامين E يساعد على تأخير القذف وتقليل الحساسية الزايدة عشان تعيش لحظتك بهدوء وتحكم أطول — سهل وسريع بالاستخدام.',
        image: 'image/image-5.jpeg',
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
        }
    },
    diamond: {
        id: 'diamond',
        name: 'المجموعة الماسية — كبسولات راعي الغنم',
        sheetKey: 'Diamond',
        badge: 'ترشيح العملاء',
        shortDesc: 'كبسولات مخصصة للرجال تساعد على دعم الانتصاب والنشاط، وتحافظ على القوة والطاقة، وتساهم في تأخير القذف المبكر وتعزز ثقتك بنفسك.',
        image: 'image/image-6.jpeg',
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
        }
    },
    advanced: {
        id: 'advanced',
        name: 'المجموعة المتقدمة — تيتان جيل',
        sheetKey: 'Advanced',
        badge: 'باقة VIP',
        shortDesc: 'جيل موضعي للرجال سريع الامتصاص يساعد على دعم الانتصاب وإطالة مدة العلاقة وزيادة الحيوية والرغبة مع إحساس بالراحة والمرونة.',
        image: 'image/image-3.jpeg',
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
        }
    },
    premium: {
        id: 'premium',
        name: 'المجموعة المميزة — كريم ماكس مان',
        sheetKey: 'Premium',
        badge: 'عناية خاصة',
        shortDesc: 'كريم موضعي للرجال يجمع بين دعم الانتصاب والمساعدة على تأخير القذف، مناسب للي يدورون على أداء أقوى وتحكم أفضل وثقة أعلى.',
        image: 'image/image-4.jpeg',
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
        }
    }
};

// ==========================================
// 3. Saudi Arabia 13 Administrative Regions -> Governorates
// ==========================================
const SAUDI_REGIONS = {
    'منطقة الرياض': [
        'الرياض', 'الخرج', 'الدرعية', 'المجمعة', 'الدوادمي', 'الزلفي',
        'وادي الدواسر', 'شقراء', 'عفيف', 'القويعية', 'الأفلاج', 'حوطة بني تميم',
        'المزاحمية', 'رماح', 'ثادق', 'الغاط', 'السليل', 'ضرماء', 'حريملاء', 'مرات'
    ],
    'منطقة مكة المكرمة': [
        'جدة', 'مكة المكرمة', 'الطائف', 'رابغ', 'الليث', 'القنفذة',
        'الجموم', 'خليص', 'الخرمة', 'رنية', 'تربة', 'الكامل', 'بحرة', 'أضم'
    ],
    'منطقة المدينة المنورة': [
        'المدينة المنورة', 'ينبع', 'العلا', 'بدر', 'خيبر', 'المهد', 'الحناكية', 'العيص'
    ],
    'المنطقة الشرقية': [
        'الدمام', 'الخبر', 'الظهران', 'الأحساء (الهفوف / المبرز)', 'الجبيل', 'القطيف',
        'حفر الباطن', 'الخفجي', 'بقيق', 'النعيرية', 'رأس تنورة', 'قرية العليا', 'العديد'
    ],
    'منطقة عسير': [
        'أبها', 'خميس مشيط', 'بيشة', 'محايل عسير', 'النماص', 'أحد رفيدة',
        'ظهران الجنوب', 'سراة عبيدة', 'تنومة', 'رجال ألمع', 'المجاردة', 'بلقرن', 'تثليث'
    ],
    'منطقة القصيم': [
        'بريدة', 'عنيزة', 'الرس', 'البكيرية', 'المذنب', 'البدائع',
        'رياض الخبراء', 'الأسياح', 'النبهانية', 'عيون الجواء'
    ],
    'منطقة تبوك': ['تبوك', 'الوجه', 'ضباء', 'أملج', 'حقل', 'تيماء', 'البدع'],
    'منطقة حائل': ['حائل', 'بقعاء', 'الغزالة', 'الشنان', 'الحائط'],
    'منطقة جازان': ['جازان', 'صبيا', 'أبو عريش', 'صامطة', 'الدرب', 'بيش', 'فرسان', 'أحد المسارحة', 'العارضة'],
    'منطقة نجران': ['نجران', 'شرورة', 'حبونا', 'بدر الجنوب', 'يدمة'],
    'منطقة الباحة': ['الباحة', 'بلجرشي', 'المخواة', 'المندق', 'العقيق', 'قلوة'],
    'منطقة الجوف': ['سكاكا', 'القريات', 'دومة الجندل', 'طبرجل'],
    'منطقة الحدود الشمالية': ['عرعر', 'رفحاء', 'طريف', 'العويقيلة']
};

// Flatten for fast instant city search
const ALL_CITIES_FLAT = [];
Object.entries(SAUDI_REGIONS).forEach(([region, cities]) => {
    cities.forEach(city => ALL_CITIES_FLAT.push({ region, city }));
});

// ==========================================
// 4. UTM Tracking & Ad Pixels Layer (Meta / TikTok / Snap)
// ==========================================
const UTM_STORAGE_KEY = 'saadah_utm_attribution_v1';
const PURCHASED_REFS_KEY = 'saadah_fired_purchase_refs_v1';

function captureAttribution() {
    const params = new URLSearchParams(window.location.search);
    const fresh = {
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_content: params.get('utm_content') || '',
        utm_term: params.get('utm_term') || '',
        click_id: params.get('ttclid') || params.get('fbclid') || params.get('ScCid') || params.get('gclid') || '',
        landing_product: params.get('product') || params.get('offer') || ''
    };

    const hasAny = Object.values(fresh).some(Boolean);
    if (hasAny) {
        try {
            sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fresh));
        } catch { }
        return fresh;
    }

    try {
        const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch { }

    return fresh;
}

const ATTRIBUTION = captureAttribution();

function trackEvent(eventName, payload = {}) {
    // 1. Meta Pixel (fbq)
    if (typeof window.fbq === 'function') {
        const metaMap = {
            ViewContent: 'ViewContent',
            AddToCart: 'AddToCart',
            InitiateCheckout: 'InitiateCheckout',
            Purchase: 'Purchase'
        };
        if (metaMap[eventName]) {
            window.fbq('track', metaMap[eventName], {
                content_name: payload.name || '',
                content_ids: payload.ids || [],
                content_type: 'product',
                value: payload.value || 0,
                currency: CONFIG.CURRENCY
            }, payload.eventId ? { eventID: payload.eventId } : undefined);
        }
    }

    // 2. TikTok Pixel (ttq)
    if (window.ttq && typeof window.ttq.track === 'function') {
        const ttMap = {
            ViewContent: 'ViewContent',
            AddToCart: 'AddToCart',
            InitiateCheckout: 'InitiateCheckout',
            Purchase: 'CompletePayment'
        };
        if (ttMap[eventName]) {
            window.ttq.track(ttMap[eventName], {
                content_id: (payload.ids && payload.ids[0]) || '',
                content_name: payload.name || '',
                value: payload.value || 0,
                currency: CONFIG.CURRENCY
            }, payload.eventId ? { event_id: payload.eventId } : undefined);
        }
    }

    // 3. Snapchat Pixel (snaptr)
    if (typeof window.snaptr === 'function') {
        const snapMap = {
            ViewContent: 'VIEW_CONTENT',
            AddToCart: 'ADD_CART',
            InitiateCheckout: 'START_CHECKOUT',
            Purchase: 'PURCHASE'
        };
        if (snapMap[eventName]) {
            window.snaptr('track', snapMap[eventName], {
                currency: CONFIG.CURRENCY,
                price: payload.value || 0,
                item_ids: payload.ids || [],
                transaction_id: payload.eventId || ''
            });
        }
    }

    // Optional debug log in console for campaign QA
    console.info(`[CPA Track] ${eventName}`, payload);
}

function firePurchaseOnce(refCode, payload) {
    try {
        const fired = JSON.parse(sessionStorage.getItem(PURCHASED_REFS_KEY) || '[]');
        if (fired.includes(refCode)) return;
        fired.push(refCode);
        sessionStorage.setItem(PURCHASED_REFS_KEY, JSON.stringify(fired));
    } catch { }
    trackEvent('Purchase', { ...payload, eventId: refCode });
}

// ==========================================
// 5. State
// ==========================================
const CART_STORAGE_KEY = 'saadah_store_cart_v2';

const selectedTiers = {
    basic: 2,
    basic2: 2,
    special: 2,
    diamond: 2,
    advanced: 2,
    premium: 2
};

let activeShowcaseProductId = 'basic';
let lastViewedProductId = 'basic';
let qvProductId = 'basic';
let qvSelectedTier = 2;
let cart = loadCart();

// ==========================================
// 6. DOM Elements
// ==========================================
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const navCartBtn = document.getElementById('navCartBtn');
const cartCountEl = document.getElementById('cartCount');
const floatingCartBar = document.getElementById('floatingCartBar');
const floatingCartCount = document.getElementById('floatingCartCount');
const floatingCartTotal = document.getElementById('floatingCartTotal');
const floatingOpenCartBtn = document.getElementById('floatingOpenCartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartProgressLabel = document.getElementById('cartProgressLabel');
const cartProgressFill = document.getElementById('cartProgressFill');
const cartEmpty = document.getElementById('cartEmpty');
const cartItemsContainer = document.getElementById('cartItems');
const cartUpsellBox = document.getElementById('cartUpsellBox');
const cartFooter = document.getElementById('cartFooter');
const cartItemsCountText = document.getElementById('cartItemsCountText');
const cartSavingsRow = document.getElementById('cartSavingsRow');
const cartSavingsTotal = document.getElementById('cartSavingsTotal');
const cartTotalEl = document.getElementById('cartTotal');
const drawerCheckoutBtn = document.getElementById('drawerCheckoutBtn');
const browseOffersBtn = document.getElementById('browseOffersBtn');
const checkoutCartSummary = document.getElementById('checkoutCartSummary');
const quickSelectGroup = document.getElementById('quickSelectGroup');
const quickProductSelect = document.getElementById('quickProductSelect');
const quickAddBtn = document.getElementById('quickAddBtn');
const regionSelect = document.getElementById('region');
const citySelect = document.getElementById('city');
const citySearchInput = document.getElementById('citySearch');
const citySearchResults = document.getElementById('citySearchResults');
const leadForm = document.getElementById('leadForm');
const submitOrderBtn = document.getElementById('submitOrderBtn');
const submitBtnText = document.getElementById('submitBtnText');
const orderModal = document.getElementById('orderModal');
const orderRefNumber = document.getElementById('orderRefNumber');
const orderSummaryDetails = document.getElementById('orderSummaryDetails');
const orderWhatsappConfirmBtn = document.getElementById('orderWhatsappConfirmBtn');
const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');

// Quick View Modal DOM
const quickViewOverlay = document.getElementById('quickViewOverlay');
const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
const qvImg = document.getElementById('qvImg');
const qvBadge = document.getElementById('qvBadge');
const qvTitle = document.getElementById('qvTitle');
const qvDesc = document.getElementById('qvDesc');
const qvContents = document.getElementById('qvContents');
const qvUsage = document.getElementById('qvUsage');
const qvTiers = document.getElementById('qvTiers');
const qvAddCartBtn = document.getElementById('qvAddCartBtn');
const qvOrderNowBtn = document.getElementById('qvOrderNowBtn');
const qvWhatsappBtn = document.getElementById('qvWhatsappBtn');

// Lightbox DOM
const lightboxOverlay = document.getElementById('lightboxOverlay');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

// Showcase DOM
const showcaseMainImg = document.getElementById('showcaseMainImg');
const showcaseTitle = document.getElementById('showcaseTitle');
const showcaseQuickViewBtn = document.getElementById('showcaseQuickViewBtn');
const showcaseOrderBtn = document.getElementById('showcaseOrderBtn');

// ==========================================
// 7. Utility Helpers
// ==========================================
function formatSAR(amount) {
    const formatted = Number.isInteger(amount)
        ? amount.toLocaleString('en-US')
        : amount.toFixed(1).replace(/\.0$/, '');
    return `${formatted} ريال`;
}

function getTierSavings(product, tierId) {
    const unitSingle = product.tiers[1].price;
    const tier = product.tiers[tierId];
    const original = unitSingle * tier.qtyPacks;
    return Math.max(0, original - tier.price);
}

function getTierOriginalTotal(product, tierId) {
    return product.tiers[1].price * product.tiers[tierId].qtyPacks;
}

function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

function buildWhatsAppURL(customText) {
    const phone = CONFIG.WHATSAPP_NUMBER.replace(/[^\d]/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(customText)}`;
}

function getContextualWhatsAppMessage(fallbackContext) {
    if (cart.length > 0) {
        const itemsText = cart.map(i => `${i.name} (${i.tierLabel}) ×${i.qty}`).join('، ');
        return `السلام عليكم، أستفسر عن طلبي في متجر السعادة: ${itemsText} — الإجمالي ${formatSAR(getTotalPrice())}`;
    }
    const p = PRODUCTS[lastViewedProductId];
    if (p) {
        return `السلام عليكم، أبغى أستفسر عن "${p.name}" من متجر السعادة (${fallbackContext || 'قبل ما أطلب'}).`;
    }
    return `السلام عليكم، عندي استفسار بخصوص عروض متجر السعادة.`;
}

function syncWhatsAppLinks() {
    document.querySelectorAll('.js-whatsapp-link').forEach(link => {
        const ctx = link.dataset.context || '';
        link.href = buildWhatsAppURL(getContextualWhatsAppMessage(ctx));
        link.target = '_blank';
        link.rel = 'noopener';
    });
}

// ==========================================
// 8. Dynamic ?product=... Ad Landing Targeting
// ==========================================
function applyAdLandingTargeting() {
    const rawTarget = (ATTRIBUTION.landing_product || '').trim().toLowerCase();
    const aliasMap = {
        basic: 'basic', typea: 'basic',
        basic2: 'basic2', typea2: 'basic2',
        special: 'special', typeimg5: 'special',
        diamond: 'diamond', typeimg6: 'diamond',
        advanced: 'advanced', typeb: 'advanced',
        premium: 'premium', typec: 'premium'
    };
    const targetId = aliasMap[rawTarget];
    if (!targetId || !PRODUCTS[targetId]) {
        lastViewedProductId = 'advanced';
        trackEvent('ViewContent', { ids: ['advanced'], name: PRODUCTS.advanced.name, value: PRODUCTS.advanced.tiers[2].price });
        return;
    }

    const product = PRODUCTS[targetId];
    lastViewedProductId = targetId;
    activeShowcaseProductId = targetId;

    // Update Hero with targeted product from the paid ad!
    const banner = document.getElementById('adLandingBanner');
    const bannerText = document.getElementById('adLandingText');
    const heroTitle = document.getElementById('heroTitle');
    const heroLead = document.getElementById('heroLead');
    const heroImg = document.getElementById('heroProductImg');
    const heroCta = document.getElementById('heroPrimaryCta');
    const heroFloatTitle = document.getElementById('heroFloatTitle');
    const heroFloatSub = document.getElementById('heroFloatSub');

    if (banner && bannerText) {
        banner.hidden = false;
        bannerText.textContent = `وصلت مباشرة لعرض: ${product.name}`;
    }
    if (heroTitle) heroTitle.innerHTML = `${escapeHTML(product.name)} <br><span class="gradient-text">بسعر الباقة التوفير</span>`;
    if (heroLead) heroLead.textContent = `${product.shortDesc} خذ حبتين بسعر ${formatSAR(product.tiers[2].price)} (وفّر ${formatSAR(getTierSavings(product, 2))}) — تغليف سري ودفع عند الاستلام.`;
    if (heroImg) heroImg.src = product.image;
    if (heroFloatTitle) heroFloatTitle.textContent = `باقة حبتين: ${formatSAR(product.tiers[2].price)}`;
    if (heroFloatSub) heroFloatSub.textContent = `وفّر ${formatSAR(getTierSavings(product, 2))} فوراً`;
    if (heroCta) {
        heroCta.innerHTML = `<i class="fas fa-bolt"></i> اطلب ${escapeHTML(product.name)} الحين`;
        heroCta.dataset.adOrderProduct = targetId;
    }
    const heroOrderBundleBtn = document.getElementById('heroOrderBundleBtn');
    if (heroOrderBundleBtn) {
        heroOrderBundleBtn.dataset.heroProduct = targetId;
    }

    // Move spotlight ring to the targeted card and place it first visually
    document.querySelectorAll('.product-card').forEach(card => {
        const isTarget = card.dataset.productId === targetId;
        card.classList.toggle('spotlight-card', isTarget);
        card.style.order = isTarget ? '-1' : '0';
    });

    // Update showcase stage too
    updateShowcase(targetId);

    trackEvent('ViewContent', { ids: [product.id], name: product.name, value: product.tiers[2].price });
}

// ==========================================
// 9. Navbar, Mobile Menu & Hero CTA
// ==========================================
window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
});

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileNav.setAttribute('aria-hidden', String(!isOpen));
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileNav.setAttribute('aria-hidden', 'true');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) icon.className = 'fas fa-bars';
        });
    });
}

const heroPrimaryCta = document.getElementById('heroPrimaryCta');
if (heroPrimaryCta) {
    heroPrimaryCta.addEventListener('click', () => {
        const adProductId = heroPrimaryCta.dataset.adOrderProduct;
        if (adProductId && PRODUCTS[adProductId]) {
            addToCart(adProductId, 2, { goToCheckout: true });
        } else {
            document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Secondary Hero Button: Add the exact Hero bundle directly to cart & jump straight to the order form
const heroOrderBundleBtn = document.getElementById('heroOrderBundleBtn');
if (heroOrderBundleBtn) {
    heroOrderBundleBtn.addEventListener('click', () => {
        const productId = heroOrderBundleBtn.dataset.heroProduct || 'advanced';
        const heroTier = Number(heroOrderBundleBtn.dataset.heroTier) || selectedTiers[productId] || 2;
        if (PRODUCTS[productId]) {
            addToCart(productId, heroTier, { goToCheckout: true });
        } else {
            scrollToCheckout();
        }
    });
}

// ==========================================
// 10. Visual Showcase Switcher
// ==========================================
function updateShowcase(productId) {
    const product = PRODUCTS[productId];
    if (!product) return;
    activeShowcaseProductId = productId;
    lastViewedProductId = productId;

    if (showcaseMainImg) {
        showcaseMainImg.style.opacity = '0.4';
        setTimeout(() => {
            showcaseMainImg.src = product.image;
            showcaseMainImg.alt = product.name;
            showcaseMainImg.style.opacity = '0.96';
        }, 120);
    }
    if (showcaseTitle) showcaseTitle.textContent = product.name;

    document.querySelectorAll('#showcaseThumbs .thumb-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.productId === productId);
    });
    syncWhatsAppLinks();
}

// Event delegation so dynamically loaded Firestore products work in Showcase too
const showcaseThumbsEl = document.getElementById('showcaseThumbs');
if (showcaseThumbsEl) {
    showcaseThumbsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.thumb-btn[data-product-id]');
        if (btn) updateShowcase(btn.dataset.productId);
    });
}

if (showcaseQuickViewBtn) {
    showcaseQuickViewBtn.addEventListener('click', () => openQuickView(activeShowcaseProductId));
}

if (showcaseOrderBtn) {
    showcaseOrderBtn.addEventListener('click', () => {
        addToCart(activeShowcaseProductId, selectedTiers[activeShowcaseProductId] || 2, { goToCheckout: true });
    });
}

// ==========================================
// 11. Quick Comparison Guide Jump Cards
// ==========================================
document.querySelectorAll('.guide-card[data-jump-product]').forEach(cardBtn => {
    cardBtn.addEventListener('click', () => {
        const productId = cardBtn.dataset.jumpProduct;
        lastViewedProductId = productId;

        // Reset filter tabs to All so the card is visible
        document.querySelectorAll('.filter-tab').forEach(t => {
            const isAll = t.dataset.filter === 'all';
            t.classList.toggle('active', isAll);
            t.setAttribute('aria-selected', String(isAll));
        });
        document.querySelectorAll('.product-card').forEach(c => {
            c.classList.remove('hidden-by-filter');
            c.style.opacity = '1';
            c.style.transform = 'translateY(0)';
        });

        const targetCard = document.getElementById(`card-${productId}`);
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.style.boxShadow = '0 0 0 4px rgba(16, 185, 129, 0.4)';
            setTimeout(() => {
                targetCard.style.boxShadow = '';
            }, 1600);
        }
        syncWhatsAppLinks();
    });
});

// ==========================================
// 12. Product Filter Tabs & Photo Review Filters
// ==========================================
function normalizeProductCategory(cat) {
    if (cat === 'value') return 'value';
    if (cat === 'none') return 'none';
    return 'bestseller';
}

function applyProductFilter(filter) {
    const activeFilter = filter || document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
    document.querySelectorAll('.product-card').forEach(card => {
        const cardCat = normalizeProductCategory(card.dataset.category);
        const show = activeFilter === 'all' || cardCat === activeFilter;
        card.classList.toggle('hidden-by-filter', !show);
        if (show) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        document.querySelectorAll('.filter-tab').forEach(t => {
            const active = t === tab;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
        });
        applyProductFilter(filter);
    });
});

document.querySelectorAll('.review-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.reviewFilter;
        document.querySelectorAll('.review-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.review-card').forEach(card => {
            let show = true;
            if (filter === 'photo') show = card.dataset.hasPhoto === 'true';
            else if (filter !== 'all') show = card.dataset.city === filter;
            card.classList.toggle('hidden-review', !show);
            if (show) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
});

// ==========================================
// 13. FAQ Accordion (delegated so Firestore FAQs work too)
// ==========================================
document.querySelector('.faq-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    if (!item) return;
    const willOpen = !item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
            openItem.classList.remove('open');
            openItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        }
    });

    item.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
});

// ==========================================
// 14. Saudi Region -> City Cascading + Instant Search
// ==========================================
function populateRegions() {
    if (!regionSelect) return;
    Object.keys(SAUDI_REGIONS).forEach(regionName => {
        const opt = document.createElement('option');
        opt.value = regionName;
        opt.textContent = regionName;
        regionSelect.appendChild(opt);
    });
}

function populateCitiesForRegion(regionName, selectedCity = '') {
    if (!citySelect) return;
    citySelect.innerHTML = '';

    const cities = SAUDI_REGIONS[regionName] || [];
    if (cities.length === 0) {
        citySelect.disabled = true;
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.disabled = true;
        placeholder.selected = true;
        placeholder.textContent = '-- اختر المنطقة أولاً --';
        citySelect.appendChild(placeholder);
        return;
    }

    citySelect.disabled = false;
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.disabled = true;
    placeholder.selected = !selectedCity;
    placeholder.textContent = '-- اختر محافظتك أو مدينتك --';
    citySelect.appendChild(placeholder);

    cities.forEach(cityName => {
        const opt = document.createElement('option');
        opt.value = cityName;
        opt.textContent = cityName;
        if (cityName === selectedCity) opt.selected = true;
        citySelect.appendChild(opt);
    });
}

populateRegions();

if (regionSelect) {
    regionSelect.addEventListener('change', () => {
        populateCitiesForRegion(regionSelect.value);
        citySelect?.classList.remove('invalid');
    });
}

if (citySearchInput && citySearchResults) {
    const normalizeArabic = (str) => str
        .trim()
        .toLowerCase()
        .replace(/[إأآا]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي');

    citySearchInput.addEventListener('input', () => {
        const q = normalizeArabic(citySearchInput.value);
        if (!q) {
            citySearchResults.hidden = true;
            citySearchResults.innerHTML = '';
            return;
        }

        const matches = ALL_CITIES_FLAT
            .filter(entry =>
                normalizeArabic(entry.city).includes(q) ||
                normalizeArabic(entry.region).includes(q)
            )
            .slice(0, 8);

        if (matches.length === 0) {
            citySearchResults.innerHTML = `<div class="city-search-empty">ما لقينا نتيجة — اختار المنطقة والمحافظة من القائمتين تحت</div>`;
        } else {
            citySearchResults.innerHTML = matches.map(m => `
                <button type="button" class="city-search-item" data-region="${escapeHTML(m.region)}" data-city="${escapeHTML(m.city)}">
                    <strong>${escapeHTML(m.city)}</strong>
                    <span>${escapeHTML(m.region)}</span>
                </button>
            `).join('');
        }
        citySearchResults.hidden = false;
    });

    citySearchResults.addEventListener('click', (e) => {
        const btn = e.target.closest('.city-search-item');
        if (!btn) return;
        const { region, city } = btn.dataset;
        if (regionSelect) {
            regionSelect.value = region;
            regionSelect.classList.remove('invalid');
        }
        populateCitiesForRegion(region, city);
        if (citySelect) citySelect.classList.remove('invalid');
        citySearchInput.value = `${city} — ${region}`;
        citySearchResults.hidden = true;
        showAlert(`تم اختيار ${city} (${region})`, 'success');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.city-search-wrap')) {
            citySearchResults.hidden = true;
        }
    });
}

// ==========================================
// 15. Cart Persistence & Helpers
// ==========================================
function loadCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .filter(item => item && PRODUCTS[item.productId] && PRODUCTS[item.productId].tiers[item.tierId])
            .map(item => {
                const product = PRODUCTS[item.productId];
                const tier = product.tiers[item.tierId];
                return {
                    key: `${product.id}|${item.tierId}`,
                    productId: product.id,
                    tierId: Number(item.tierId),
                    name: product.name,
                    sheetKey: product.sheetKey,
                    tierLabel: tier.label,
                    sheetLabel: tier.sheetLabel,
                    unitPrice: tier.price,
                    unitSavings: getTierSavings(product, Number(item.tierId)),
                    image: product.image,
                    qty: Math.max(1, parseInt(item.qty, 10) || 1)
                };
            });
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch { }
}

function getTotalQty() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getTotalPrice() {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

function getTotalSavings() {
    return cart.reduce((sum, item) => sum + (item.unitSavings || 0) * item.qty, 0);
}

// ==========================================
// 16. Cart Actions (Add, Qty, Remove, Upgrade Upsell)
// ==========================================
function addToCart(productId, tierId, options = {}) {
    const product = PRODUCTS[productId];
    if (!product) return;
    const chosenTierId = Number(tierId || selectedTiers[productId] || 2);
    const tier = product.tiers[chosenTierId];
    if (!tier) return;

    lastViewedProductId = productId;
    const key = `${product.id}|${chosenTierId}`;
    const existing = cart.find(item => item.key === key);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            key,
            productId: product.id,
            tierId: chosenTierId,
            name: product.name,
            sheetKey: product.sheetKey,
            tierLabel: tier.label,
            sheetLabel: tier.sheetLabel,
            unitPrice: tier.price,
            unitSavings: getTierSavings(product, chosenTierId),
            image: product.image,
            qty: 1
        });
    }

    saveCart();
    renderCart();
    syncWhatsAppLinks();

    trackEvent('AddToCart', {
        ids: [product.id],
        name: `${product.name} - ${tier.label}`,
        value: tier.price
    });

    if (navCartBtn) {
        navCartBtn.classList.remove('pulse');
        void navCartBtn.offsetWidth;
        navCartBtn.classList.add('pulse');
    }

    if (options.goToCheckout) {
        closeCartDrawer();
        closeQuickView();
        showAlert(`تمت إضافة "${product.name}" لسلتك — كمّل بياناتك تحت`, 'success');
        scrollToCheckout();
    } else if (options.openDrawer) {
        closeQuickView();
        openCartDrawer();
        showAlert(`يا هلا! أضفنا "${product.name}" (${tier.label}) لسلتك`, 'success');
    } else {
        showAlert(`أضفنا "${product.name}" (${tier.label}) لسلتك`, 'success');
    }
}

function upgradeCartItem(key, nextTierId) {
    const idx = cart.findIndex(item => item.key === key);
    if (idx === -1) return;
    const current = cart[idx];
    const product = PRODUCTS[current.productId];
    const nextTier = product?.tiers[nextTierId];
    if (!nextTier) return;

    const newKey = `${product.id}|${nextTierId}`;
    const existingTarget = cart.find(item => item.key === newKey);

    if (existingTarget) {
        existingTarget.qty += current.qty;
        cart.splice(idx, 1);
    } else {
        cart[idx] = {
            ...current,
            key: newKey,
            tierId: Number(nextTierId),
            tierLabel: nextTier.label,
            sheetLabel: nextTier.sheetLabel,
            unitPrice: nextTier.price,
            unitSavings: getTierSavings(product, Number(nextTierId))
        };
    }

    saveCart();
    renderCart();
    syncWhatsAppLinks();
    showAlert(`ممتاز! تمت ترقية "${product.name}" إلى باقة ${nextTier.label}`, 'success');
}

function updateItemQty(key, delta) {
    const idx = cart.findIndex(item => item.key === key);
    if (idx === -1) return;

    const nextQty = cart[idx].qty + delta;
    if (nextQty <= 0) cart.splice(idx, 1);
    else cart[idx].qty = nextQty;

    saveCart();
    renderCart();
    syncWhatsAppLinks();
}

function removeItem(key) {
    cart = cart.filter(item => item.key !== key);
    saveCart();
    renderCart();
    syncWhatsAppLinks();
    showAlert('تم حذف المنتج من السلة', 'success');
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    syncWhatsAppLinks();
}

// ==========================================
// 17. Render Cart, Progress Bar, Upsell & Checkout Summary
// ==========================================
function renderUpsellBanner() {
    if (!cartUpsellBox) return;
    // Find first eligible item with tier < 3 (prefer tier 2 -> 3 upgrade, else 1 -> 2)
    const upgradeCandidate = cart.find(i => i.tierId === 2) || cart.find(i => i.tierId === 1);

    if (!upgradeCandidate) {
        cartUpsellBox.hidden = true;
        cartUpsellBox.innerHTML = '';
        return;
    }

    const product = PRODUCTS[upgradeCandidate.productId];
    const nextTierId = upgradeCandidate.tierId + 1;
    const nextTier = product.tiers[nextTierId];
    const diff = nextTier.price - upgradeCandidate.unitPrice;
    const extraSave = getTierSavings(product, nextTierId);

    cartUpsellBox.hidden = false;
    cartUpsellBox.innerHTML = `
        <span class="upsell-badge"><i class="fas fa-fire"></i> عرض ترقية ذكي</span>
        <p>باقي لك <strong>${formatSAR(diff)}</strong> فقط على <strong>${escapeHTML(product.name)}</strong> وتاخذ <strong>${escapeHTML(nextTier.label)}</strong> بدل ${escapeHTML(upgradeCandidate.tierLabel)} (إجمالي التوفير ${formatSAR(extraSave)})!</p>
        <button type="button" class="upsell-btn" data-upgrade-key="${escapeHTML(upgradeCandidate.key)}" data-next-tier="${nextTierId}">
            <i class="fas fa-arrow-up-right-dots"></i> بدّلها لـ ${escapeHTML(nextTier.label)} بضغطة
        </button>
    `;
}

function renderCart() {
    const totalQty = getTotalQty();
    const totalPrice = getTotalPrice();
    const totalSavings = getTotalSavings();

    if (cartCountEl) cartCountEl.textContent = totalQty;

    // Progress bar inside cart drawer
    if (cartProgressLabel && cartProgressFill) {
        if (totalQty === 0) {
            cartProgressLabel.textContent = 'أضف باقة وحدة على الأقل عشان نجهز لك التوصيل';
            cartProgressFill.style.width = '12%';
        } else if (totalSavings > 0) {
            cartProgressLabel.textContent = `ممتاز! طلبك جاهز للتأكيد ووفّرت ${formatSAR(totalSavings)}`;
            cartProgressFill.style.width = '100%';
        } else {
            cartProgressLabel.textContent = 'توصيلك سريع لكل مناطق المملكة — طلبك جاهز للتأكيد';
            cartProgressFill.style.width = '82%';
        }
    }

    // Floating bar
    if (floatingCartBar) {
        const showBar = totalQty > 0;
        floatingCartBar.classList.toggle('visible', showBar);
        document.body.classList.toggle('has-cart-bar', showBar);
    }
    if (floatingCartCount) floatingCartCount.textContent = totalQty;
    if (floatingCartTotal) floatingCartTotal.textContent = formatSAR(totalPrice);

    // Drawer contents
    if (cartEmpty && cartItemsContainer && cartFooter) {
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartItemsContainer.style.display = 'none';
            cartItemsContainer.innerHTML = '';
            cartFooter.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartItemsContainer.style.display = 'flex';
            cartFooter.style.display = 'block';

            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item-card">
                    <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
                    <div class="cart-item-details">
                        <div class="cart-item-top">
                            <h4>${escapeHTML(item.name)}</h4>
                            <button type="button" class="remove-item-btn" data-action="remove" data-key="${escapeHTML(item.key)}" aria-label="حذف">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </div>
                        <div class="cart-item-tier">${escapeHTML(item.tierLabel)} — ${formatSAR(item.unitPrice)}</div>
                        <div class="cart-item-bottom">
                            <div class="qty-control">
                                <button type="button" class="qty-btn" data-action="inc" data-key="${escapeHTML(item.key)}" aria-label="زيادة الكمية">+</button>
                                <span class="qty-value">${item.qty}</span>
                                <button type="button" class="qty-btn" data-action="dec" data-key="${escapeHTML(item.key)}" aria-label="إنقاص الكمية">-</button>
                            </div>
                            <span class="cart-item-subtotal">${formatSAR(item.unitPrice * item.qty)}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            if (cartItemsCountText) cartItemsCountText.textContent = `${totalQty} ${totalQty === 1 ? 'باقة' : 'باقات'}`;
            if (cartSavingsRow && cartSavingsTotal) {
                cartSavingsRow.hidden = totalSavings <= 0;
                cartSavingsTotal.textContent = formatSAR(totalSavings);
            }
            if (cartTotalEl) cartTotalEl.textContent = formatSAR(totalPrice);
        }
    }

    renderUpsellBanner();

    // Checkout summary box
    if (checkoutCartSummary) {
        if (cart.length === 0) {
            checkoutCartSummary.innerHTML = `
                <div class="checkout-summary-header">
                    <h3><i class="fas fa-shopping-bag"></i> سلة مشترياتك</h3>
                    <a href="#offers" class="add-more-link">شوف العروض</a>
                </div>
                <div class="summary-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <p>لسا ما أضفت شي للسلة. اختار عرضك من قسم العروض أو من القائمة السريعة في النموذج.</p>
                </div>
            `;
        } else {
            checkoutCartSummary.innerHTML = `
                <div class="checkout-summary-header">
                    <h3><i class="fas fa-shopping-bag"></i> ملخص طلبك (${totalQty})</h3>
                    <a href="#offers" class="add-more-link">+ أضف عرض ثاني</a>
                </div>
                <div class="summary-items-list">
                    ${cart.map(item => `
                        <div class="summary-item">
                            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
                            <div class="summary-item-info">
                                <strong>${escapeHTML(item.name)}</strong>
                                <span>${escapeHTML(item.tierLabel)}</span>
                                <div style="margin-top:4px;">
                                    <button type="button" class="remove-item-btn" data-action="remove" data-key="${escapeHTML(item.key)}">
                                        <i class="fas fa-trash-alt"></i> حذف
                                    </button>
                                </div>
                            </div>
                            <div class="summary-item-controls">
                                <span class="summary-item-price">${formatSAR(item.unitPrice * item.qty)}</span>
                                <div class="qty-control">
                                    <button type="button" class="qty-btn" data-action="inc" data-key="${escapeHTML(item.key)}" aria-label="زيادة">+</button>
                                    <span class="qty-value">${item.qty}</span>
                                    <button type="button" class="qty-btn" data-action="dec" data-key="${escapeHTML(item.key)}" aria-label="نقص">-</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${totalSavings > 0 ? `<div class="summary-savings-note">🎉 وفّرت ${formatSAR(totalSavings)} في هذا الطلب!</div>` : ''}
                <div class="summary-total-bar">
                    <span>الإجمالي عند الاستلام:</span>
                    <span>${formatSAR(totalPrice)}</span>
                </div>
            `;
        }
    }

    if (quickSelectGroup) {
        const label = quickSelectGroup.querySelector('label');
        if (label) {
            label.textContent = cart.length === 0
                ? 'اختار العرض اللي تبيه وأضفه للسلة'
                : 'ودك تضيف عرض ثاني لطلبك؟ (اختياري)';
        }
    }

    // Move quick-add dropdown below the submit button when cart already has items
    if (leadForm) {
        leadForm.classList.toggle('has-items', cart.length > 0);
    }

    // Synced compact summary INSIDE #orderFormCard for mobile/tablet
    const mobileInlineSummary = document.getElementById('mobileInlineSummary');
    if (mobileInlineSummary) {
        if (cart.length === 0) {
            mobileInlineSummary.innerHTML = `
                <div class="mis-head">
                    <span><i class="fas fa-shopping-bag"></i> سلتك فاضية</span>
                    <a href="#offers" class="mis-add-link">تصفّح العروض</a>
                </div>
                <div class="mis-empty">اختر عرضك من القائمة تحت أو من قسم العروض</div>
            `;
        } else {
            mobileInlineSummary.innerHTML = `
                <div class="mis-head">
                    <span><i class="fas fa-shopping-bag"></i> طلبك الحالي (${totalQty})</span>
                    <a href="#offers" class="mis-add-link">+ أضف عرض</a>
                </div>
                ${cart.map(item => `
                    <div class="mis-item">
                        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
                        <div class="mis-info">
                            <strong>${escapeHTML(item.name)}</strong>
                            <span>${escapeHTML(item.tierLabel)}</span>
                            <div class="mis-actions">
                                <div class="qty-control">
                                    <button type="button" class="qty-btn" data-action="inc" data-key="${escapeHTML(item.key)}" aria-label="زيادة">+</button>
                                    <span class="qty-value">${item.qty}</span>
                                    <button type="button" class="qty-btn" data-action="dec" data-key="${escapeHTML(item.key)}" aria-label="نقص">-</button>
                                </div>
                                <button type="button" class="remove-item-btn" data-action="remove" data-key="${escapeHTML(item.key)}">
                                    <i class="fas fa-trash-alt"></i> حذف
                                </button>
                            </div>
                        </div>
                        <span class="mis-price">${formatSAR(item.unitPrice * item.qty)}</span>
                    </div>
                `).join('')}
                <div class="mis-total">
                    <span>الإجمالي عند الاستلام:</span>
                    <strong>${formatSAR(totalPrice)}</strong>
                </div>
            `;
        }
    }

    if (submitBtnText && submitOrderBtn && !submitOrderBtn.disabled) {
        submitBtnText.textContent = totalPrice > 0
            ? `أكّد طلبك الحين (${formatSAR(totalPrice)})`
            : 'أكّد طلبك الحين';
    }
}

// ==========================================
// 18. Quick View Modal & Lightbox Controls
// ==========================================
function renderQuickViewTiers() {
    const product = PRODUCTS[qvProductId];
    if (!product || !qvTiers) return;
    qvTiers.innerHTML = [1, 2, 3].map(tierId => {
        const tier = product.tiers[tierId];
        const orig = getTierOriginalTotal(product, tierId);
        const save = getTierSavings(product, tierId);
        const perUnit = tier.price / tier.qtyPacks;
        const selected = qvSelectedTier === tierId;
        const pill = tierId === 2 ? '<span class="tier-top-pill">اختيار الأغلب</span>' : (tierId === 3 ? '<span class="tier-top-pill value-pill">أفضل قيمة</span>' : '');
        return `
            <button type="button" class="tier ${selected ? 'selected' : ''}" data-qv-tier="${tierId}">
                ${pill}
                <span class="tier-main">
                    <span class="tier-label">
                        <i class="${selected ? 'fas fa-check-circle' : 'far fa-circle'} tier-icon"></i>
                        ${escapeHTML(tier.label)} ${save > 0 ? `<em>وفّر ${formatSAR(save)}</em>` : ''}
                    </span>
                    <span class="tier-unit">${formatSAR(perUnit)} للحبة ${tierId === 1 ? '' : 'بس'}</span>
                </span>
                <span class="tier-pricing">
                    ${save > 0 ? `<del>${formatSAR(orig)}</del>` : ''}
                    <span class="price">${formatSAR(tier.price)}</span>
                </span>
            </button>
        `;
    }).join('');
}

function openQuickView(productId) {
    const product = PRODUCTS[productId];
    if (!product || !quickViewOverlay) return;
    qvProductId = productId;
    qvSelectedTier = selectedTiers[productId] || 2;
    lastViewedProductId = productId;

    if (qvImg) { qvImg.src = product.image; qvImg.alt = product.name; }
    if (qvBadge) qvBadge.textContent = product.badge;
    if (qvTitle) qvTitle.textContent = product.name;
    if (qvDesc) qvDesc.textContent = product.shortDesc;
    if (qvContents) qvContents.innerHTML = product.contents.map(c => `<li>${escapeHTML(c)}</li>`).join('');
    if (qvUsage) qvUsage.textContent = product.usage;
    if (qvWhatsappBtn) {
        qvWhatsappBtn.href = buildWhatsAppURL(`السلام عليكم، أستفسر عن "${product.name}" من متجر السعادة.`);
        qvWhatsappBtn.target = '_blank';
        qvWhatsappBtn.rel = 'noopener';
    }

    renderQuickViewTiers();
    quickViewOverlay.classList.add('open');
    quickViewOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    trackEvent('ViewContent', { ids: [product.id], name: product.name, value: product.tiers[qvSelectedTier].price });
}

function closeQuickView() {
    if (!quickViewOverlay) return;
    quickViewOverlay.classList.remove('open');
    quickViewOverlay.setAttribute('aria-hidden', 'true');
    if (!cartDrawer?.classList.contains('open') && !orderModal?.classList.contains('open')) {
        document.body.classList.remove('drawer-open');
    }
}

function openLightbox(src, caption) {
    if (!lightboxOverlay || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightboxOverlay.classList.add('open');
    lightboxOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
}

function closeLightbox() {
    if (!lightboxOverlay) return;
    lightboxOverlay.classList.remove('open');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
}

if (closeQuickViewBtn) closeQuickViewBtn.addEventListener('click', closeQuickView);
if (quickViewOverlay) {
    quickViewOverlay.addEventListener('click', (e) => {
        if (e.target === quickViewOverlay) closeQuickView();
    });
}
if (qvAddCartBtn) qvAddCartBtn.addEventListener('click', () => addToCart(qvProductId, qvSelectedTier, { openDrawer: true }));
if (qvOrderNowBtn) qvOrderNowBtn.addEventListener('click', () => addToCart(qvProductId, qvSelectedTier, { goToCheckout: true }));

if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) closeLightbox();
    });
}

// ==========================================
// 19. Drawer, Modal & Delegated Click Handlers
// ==========================================
function openCartDrawer() {
    if (!cartDrawer || !cartOverlay) return;
    cartOverlay.classList.add('open');
    cartDrawer.classList.add('open');
    cartOverlay.setAttribute('aria-hidden', 'false');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
}

function closeCartDrawer() {
    if (!cartDrawer || !cartOverlay) return;
    cartOverlay.classList.remove('open');
    cartDrawer.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
}

function scrollToCheckout() {
    const formCard = document.getElementById('orderFormCard') || document.getElementById('leadForm') || document.getElementById('contact');
    if (!formCard) return;

    // 1. Ensure overlays/scroll-locks are completely cleared first
    document.body.classList.remove('drawer-open');

    // 2. Make sure every reveal target is settled at final height/position
    document.querySelectorAll('.guide-card, .product-card, .step-card, .review-card, .region-pill, .faq-item').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });

    if (cart.length > 0) {
        trackEvent('InitiateCheckout', {
            ids: cart.map(i => i.productId),
            name: `${cart.length} items`,
            value: getTotalPrice()
        });
    }

    // 3. Jump immediately & accurately straight to #orderFormCard on ALL browsers/WebViews
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;

    const jumpToForm = () => {
        const navHeight = (navbar ? navbar.offsetHeight : 66) + 10;
        const targetTop = Math.max(0, formCard.getBoundingClientRect().top + window.scrollY - navHeight);
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, targetTop);
    };

    requestAnimationFrame(() => {
        jumpToForm();

        // Re-align after layout/fonts/images settle so landing spot is ALWAYS exact
        setTimeout(() => {
            const navHeight = (navbar ? navbar.offsetHeight : 66) + 10;
            if (Math.abs(formCard.getBoundingClientRect().top - navHeight) > 8) {
                jumpToForm();
            }
        }, 180);

        setTimeout(() => {
            const navHeight = (navbar ? navbar.offsetHeight : 66) + 10;
            if (Math.abs(formCard.getBoundingClientRect().top - navHeight) > 8) {
                jumpToForm();
            }
            html.style.scrollBehavior = prevBehavior;

            formCard.style.boxShadow = '0 0 0 4px rgba(16, 185, 129, 0.38)';
            setTimeout(() => {
                formCard.style.boxShadow = '';
            }, 1200);

            if (window.innerWidth > 1024) {
                const firstEmptyField = cart.length === 0
                    ? document.getElementById('quickProductSelect')
                    : document.getElementById('name');
                if (firstEmptyField && !firstEmptyField.value.trim()) {
                    firstEmptyField.focus({ preventScroll: true });
                }
            }
        }, 450);
    });
}

function openOrderModal(refCode, detailsHTML, waMessage) {
    if (!orderModal) return;
    if (orderRefNumber) orderRefNumber.textContent = refCode;
    if (orderSummaryDetails) orderSummaryDetails.innerHTML = detailsHTML;
    if (orderWhatsappConfirmBtn) {
        orderWhatsappConfirmBtn.href = buildWhatsAppURL(waMessage);
    }
    orderModal.classList.add('open');
    orderModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
}

function closeOrderModal() {
    if (!orderModal) return;
    orderModal.classList.remove('open');
    orderModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
}

document.addEventListener('click', (e) => {
    // 1. Tier selection in product cards
    const tierBtn = e.target.closest('.product-card .tier');
    if (tierBtn) {
        const card = tierBtn.closest('.product-card');
        const productId = card?.dataset.productId;
        const tierId = Number(tierBtn.dataset.tier);
        if (productId && tierId) {
            selectedTiers[productId] = tierId;
            lastViewedProductId = productId;
            card.querySelectorAll('.tier').forEach(btn => {
                const isSelected = btn === tierBtn;
                btn.classList.toggle('selected', isSelected);
                const icon = btn.querySelector('.tier-icon');
                if (icon) icon.className = isSelected ? 'fas fa-check-circle tier-icon' : 'far fa-circle tier-icon';
            });
            syncWhatsAppLinks();
        }
        return;
    }

    // 2. Tier selection inside Quick View modal
    const qvTierBtn = e.target.closest('[data-qv-tier]');
    if (qvTierBtn) {
        qvSelectedTier = Number(qvTierBtn.dataset.qvTier);
        selectedTiers[qvProductId] = qvSelectedTier;
        renderQuickViewTiers();
        return;
    }

    // 3. Open Quick View modal
    const qvTrigger = e.target.closest('[data-quick-view]');
    if (qvTrigger) {
        openQuickView(qvTrigger.dataset.quickView);
        return;
    }

    // 4. Open Review Photo Lightbox
    const lbTrigger = e.target.closest('[data-lightbox-img]');
    if (lbTrigger) {
        openLightbox(lbTrigger.dataset.lightboxImg, lbTrigger.dataset.lightboxCaption);
        return;
    }

    // 5. Add to cart / Quick order
    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
        addToCart(addBtn.dataset.productId, selectedTiers[addBtn.dataset.productId], { openDrawer: true });
        return;
    }

    const quickOrderBtn = e.target.closest('.btn-quick-order');
    if (quickOrderBtn) {
        addToCart(quickOrderBtn.dataset.productId, selectedTiers[quickOrderBtn.dataset.productId], { goToCheckout: true });
        return;
    }

    // 6. Cart Upsell 1-click upgrade
    const upsellBtn = e.target.closest('[data-upgrade-key][data-next-tier]');
    if (upsellBtn) {
        upgradeCartItem(upsellBtn.dataset.upgradeKey, Number(upsellBtn.dataset.nextTier));
        return;
    }

    // 7. Cart qty / remove
    const actionBtn = e.target.closest('[data-action][data-key]');
    if (actionBtn) {
        const { action, key } = actionBtn.dataset;
        if (action === 'inc') updateItemQty(key, 1);
        else if (action === 'dec') updateItemQty(key, -1);
        else if (action === 'remove') removeItem(key);
        return;
    }

    // 8. Any direct order / checkout anchor link jumps straight to the form card
    const checkoutLink = e.target.closest('a[href="#orderFormCard"], a[href="#contact"], .js-goto-form');
    if (checkoutLink) {
        e.preventDefault();
        closeCartDrawer();
        closeQuickView();
        scrollToCheckout();
    }
});

// Keyboard accessibility for product media quick view
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartDrawer();
        closeQuickView();
        closeLightbox();
        closeOrderModal();
    } else if (e.key === 'Enter' && e.target.matches('[data-quick-view]')) {
        openQuickView(e.target.dataset.quickView);
    }
});

if (quickAddBtn && quickProductSelect) {
    quickAddBtn.addEventListener('click', () => {
        const val = quickProductSelect.value;
        if (!val) {
            showAlert('اختر العرض أول شي من القائمة عشان نضيفه لك', 'error');
            quickProductSelect.focus();
            return;
        }
        const [productId, tierId] = val.split('|');
        addToCart(productId, Number(tierId), { openDrawer: false });
        quickProductSelect.value = '';
    });
}

if (navCartBtn) navCartBtn.addEventListener('click', openCartDrawer);
if (floatingOpenCartBtn) floatingOpenCartBtn.addEventListener('click', openCartDrawer);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
if (browseOffersBtn) browseOffersBtn.addEventListener('click', closeCartDrawer);
if (drawerCheckoutBtn) {
    drawerCheckoutBtn.addEventListener('click', () => {
        closeCartDrawer();
        scrollToCheckout();
    });
}

if (closeOrderModalBtn) closeOrderModalBtn.addEventListener('click', closeOrderModal);
if (orderModal) {
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) closeOrderModal();
    });
}

// ==========================================
// 20. Saudi Phone Validation & Form Submission -> Google Sheets
// ==========================================
function normalizeSaudiPhone(raw) {
    const western = raw.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const cleaned = western.replace(/[\s\-()]/g, '');
    if (/^05\d{8}$/.test(cleaned)) return cleaned;
    if (/^5\d{8}$/.test(cleaned)) return '0' + cleaned;
    if (/^\+9665\d{8}$/.test(cleaned)) return '0' + cleaned.slice(4);
    if (/^009665\d{8}$/.test(cleaned)) return '0' + cleaned.slice(5);
    if (/^9665\d{8}$/.test(cleaned)) return '0' + cleaned.slice(3);
    return null;
}

if (leadForm) {
    leadForm.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', () => field.classList.remove('invalid'));
        field.addEventListener('change', () => field.classList.remove('invalid'));
    });

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const addressInput = document.getElementById('address');

        [nameInput, phoneInput, regionSelect, citySelect, addressInput, quickProductSelect].forEach(el => {
            if (el) el.classList.remove('invalid');
        });

        if (cart.length === 0) {
            showAlert('سلتك فاضية يا غالي! أضف عرض واحد على الأقل قبل ما تأكّد طلبك.', 'error');
            quickProductSelect?.classList.add('invalid');
            quickProductSelect?.focus();
            return;
        }

        const name = nameInput.value.trim();
        if (name.length < 3) {
            showAlert('فضلاً اكتب اسمك الكامل صح.', 'error');
            nameInput.classList.add('invalid');
            nameInput.focus();
            return;
        }

        const normalizedPhone = normalizeSaudiPhone(phoneInput.value.trim());
        if (!normalizedPhone) {
            showAlert('فضلاً اكتب رقم جوال سعودي صحيح (يبدأ بـ 05 ويتكون من 10 أرقام).', 'error');
            phoneInput.classList.add('invalid');
            phoneInput.focus();
            return;
        }

        const region = regionSelect?.value.trim() || '';
        if (!region) {
            showAlert('فضلاً اختار المنطقة الإدارية أولاً.', 'error');
            regionSelect?.classList.add('invalid');
            regionSelect?.focus();
            return;
        }

        const city = citySelect?.value.trim() || '';
        if (!city) {
            showAlert('فضلاً اختار محافظتك أو مدينتك في السعودية.', 'error');
            citySelect?.classList.add('invalid');
            citySelect?.focus();
            return;
        }

        const detailedAddress = addressInput.value.trim();
        if (detailedAddress.length < 5) {
            showAlert('فضلاً اكتب عنوانك بالتفصيل (الحي، اسم الشارع، أو أقرب معلم).', 'error');
            addressInput.classList.add('invalid');
            addressInput.focus();
            return;
        }

        const totalQty = getTotalQty();
        const subtotalPrice = getTotalPrice();
        const couponDiscount = getCouponDiscount(subtotalPrice);
        const totalPrice = Math.max(0, subtotalPrice - couponDiscount);
        const appliedCouponCode = appliedCoupon ? appliedCoupon.code : '';
        const productIds = cart.map(i => i.productId);
        const productSummaryForSheet = cart
            .map(item => `${item.sheetKey} - ${item.sheetLabel} x${item.qty} (${item.unitPrice * item.qty} SAR)`)
            .join(' | ');
        const fullAddressForSheet = `${region} - ${city} - ${detailedAddress}`;
        const refCode = `#SA-${Math.floor(1000 + Math.random() * 9000)}`;

        const itemsSnapshotHTML = cart
            .map(item => `• ${escapeHTML(item.name)} (${escapeHTML(item.tierLabel)}) × ${item.qty} — ${formatSAR(item.unitPrice * item.qty)}`)
            .join('<br>');
        const itemsPlainText = cart
            .map(item => `${item.name} (${item.tierLabel}) ×${item.qty}`)
            .join('، ');

        submitOrderBtn.disabled = true;
        submitBtnText.textContent = 'جاري إرسال طلبك...';

        // Fields matched cleanly with google-apps-script.gs (and backward compatible with old sheet!)
        const formData = new FormData();
        formData.append('OrderRef', refCode);
        formData.append('Name', name);
        formData.append('Phone', normalizedPhone);
        formData.append('Region', region);
        formData.append('City', city);
        formData.append('Address', fullAddressForSheet);
        formData.append('Product', productSummaryForSheet);
        formData.append('TotalQty', String(totalQty));
        formData.append('Total', `${totalPrice} SAR`);
        formData.append('PaymentMethod', 'الدفع عند الاستلام');
        if (appliedCouponCode) formData.append('Coupon', `${appliedCouponCode} (-${couponDiscount} SAR)`);
        // UTM Attribution fields for CPA campaign tracking
        formData.append('UTM_Source', ATTRIBUTION.utm_source);
        formData.append('UTM_Medium', ATTRIBUTION.utm_medium);
        formData.append('UTM_Campaign', ATTRIBUTION.utm_campaign);
        formData.append('UTM_Content', ATTRIBUTION.utm_content);
        formData.append('UTM_Term', ATTRIBUTION.utm_term);
        formData.append('ClickID', ATTRIBUTION.click_id);
        formData.append('LandingProduct', ATTRIBUTION.landing_product || lastViewedProductId);

        const onOrderSaved = () => {
            // Fire Purchase conversion event ONCE after confirmed submission
            firePurchaseOnce(refCode, {
                ids: productIds,
                name: itemsPlainText,
                value: totalPrice
            });

            const modalHTML = `
                    <div><strong>الاسم:</strong> ${escapeHTML(name)}</div>
                    <div><strong>الجوال:</strong> <span dir="ltr">${escapeHTML(normalizedPhone)}</span></div>
                    <div><strong>المنطقة:</strong> ${escapeHTML(region)}</div>
                    <div><strong>المحافظة / المدينة:</strong> ${escapeHTML(city)}</div>
                    <div><strong>العنوان:</strong> ${escapeHTML(detailedAddress)}</div>
                    <hr style="border:none;border-top:1px solid #e2e8f0;margin:8px 0;">
                    <div><strong>المنتجات:</strong><br>${itemsSnapshotHTML}</div>
                    <div style="margin-top:8px;"><strong>الإجمالي عند الاستلام:</strong> ${formatSAR(totalPrice)}</div>
                `;

            const waConfirmMsg = `السلام عليكم، سجلت طلبي في متجر السعادة برقم ${refCode}\nالاسم: ${name}\nالجوال: ${normalizedPhone}\nالمدينة: ${city} (${region})\nالمنتجات: ${itemsPlainText}\nالإجمالي: ${formatSAR(totalPrice)}`;

            leadForm.reset();
            appliedCoupon = null;
            const cFb = document.getElementById('couponFeedback');
            if (cFb) { cFb.hidden = true; cFb.textContent = ''; }
            populateCitiesForRegion('');
            clearCart();
            submitOrderBtn.disabled = false;
            submitBtnText.textContent = 'أكّد طلبك الحين';
            openOrderModal(refCode, modalHTML, waConfirmMsg);
        };

        const sendSheetsBackup = () => {
            const targetUrl = runtimeSheetsUrl || CONFIG.SCRIPT_URL;
            if (!targetUrl) return Promise.resolve();
            return fetch(targetUrl, { method: 'POST', body: formData });
        };

        // 1. Primary: Firebase Cloud Firestore (if configured)
        if (storeDb) {
            const now = new Date();
            const riyadhStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            const orderDoc = {
                OrderRef: refCode,
                CreatedAt: riyadhStr,
                createdAtMs: now.getTime(),
                Status: 'جديد',
                Name: name,
                Phone: normalizedPhone,
                Region: region,
                City: city,
                Address: fullAddressForSheet,
                Product: productSummaryForSheet,
                TotalQty: String(totalQty),
                Total: `${totalPrice} SAR`,
                Coupon: appliedCouponCode ? `${appliedCouponCode} (-${couponDiscount} SAR)` : '',
                PaymentMethod: 'الدفع عند الاستلام',
                UTM_Source: ATTRIBUTION.utm_source || '',
                UTM_Medium: ATTRIBUTION.utm_medium || '',
                UTM_Campaign: ATTRIBUTION.utm_campaign || '',
                UTM_Content: ATTRIBUTION.utm_content || '',
                UTM_Term: ATTRIBUTION.utm_term || '',
                ClickID: ATTRIBUTION.click_id || '',
                LandingProduct: ATTRIBUTION.landing_product || lastViewedProductId || ''
            };

            storeDb.collection('orders').add(orderDoc)
                .then(() => {
                    // Optional non-blocking backup to Google Sheets
                    if (runtimeSheetsBackupEnabled) {
                        sendSheetsBackup().catch(() => {});
                    }
                    onOrderSaved();
                })
                .catch(error => {
                    console.error('Firestore order error:', error);
                    // Fallback to Google Sheets if Firestore fails
                    sendSheetsBackup()
                        .then(onOrderSaved)
                        .catch(() => {
                            submitOrderBtn.disabled = false;
                            submitBtnText.textContent = `أكّد طلبك الحين (${formatSAR(totalPrice)})`;
                            showAlert('صار خطأ بسيط أثناء إرسال الطلب، فضلاً جرّب مرة ثانية أو راسلنا واتساب.', 'error');
                        });
                });
            return;
        }

        // 2. Fallback: Google Sheets (when Firebase isn't configured yet)
        sendSheetsBackup()
            .then(onOrderSaved)
            .catch(error => {
                console.error('Error!', error.message);
                submitOrderBtn.disabled = false;
                submitBtnText.textContent = `أكّد طلبك الحين (${formatSAR(totalPrice)})`;
                showAlert('صار خطأ بسيط أثناء إرسال الطلب، فضلاً جرّب مرة ثانية أو راسلنا واتساب.', 'error');
            });
    });
}

// ==========================================
// 21. Custom Toast Alert Helper
// ==========================================
function showAlert(message, type = 'success') {
    let container = document.querySelector('.custom-alert-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'custom-alert-container';
        document.body.appendChild(container);
    }

    const alertEl = document.createElement('div');
    alertEl.className = `custom-alert ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';

    alertEl.innerHTML = `
        <div class="custom-alert-content">
            <i class="fas ${icon}"></i>
            <span>${escapeHTML(message)}</span>
        </div>
        <button type="button" class="custom-alert-close" aria-label="إغلاق">&times;</button>
    `;

    alertEl.querySelector('.custom-alert-close').addEventListener('click', () => alertEl.remove());
    container.appendChild(alertEl);

    setTimeout(() => {
        if (!alertEl.parentElement) return;
        alertEl.style.animation = 'fadeOutUp 0.4s forwards';
        alertEl.addEventListener('animationend', () => alertEl.remove());
    }, 4500);
}

// ==========================================
// 22. Scroll Reveal Animation
// ==========================================
const revealTargets = document.querySelectorAll('.guide-card, .product-card, .step-card, .review-card, .region-pill, .faq-item');
if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.48s ease, transform 0.48s ease, box-shadow 0.25s ease, border-color 0.25s ease';
    });

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealTargets.forEach(el => observer.observe(el));
}

// Legacy compatibility helper
function selectProduct(type) {
    const map = {
        typeA: 'basic',
        typeA2: 'basic2',
        typeImg5: 'special',
        typeImg6: 'diamond',
        typeB: 'advanced',
        typeC: 'premium'
    };
    const productId = map[type];
    if (productId) addToCart(productId, 2, { goToCheckout: true });
}

// Initialize
renderCart();
syncWhatsAppLinks();
applyAdLandingTargeting();

// Scroll Reading Progress Bar
const scrollProgressBar = document.getElementById('scrollProgressBar');
if (scrollProgressBar) {
    const updateProgress = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        scrollProgressBar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

// Floating Back-to-Top Button
const backToTopBtn = document.getElementById('backToTopBtn');
if (backToTopBtn) {
    const toggleBackToTop = () => {
        backToTopBtn.classList.toggle('visible', window.scrollY > 520);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Active Section Scroll-Spy for Navbar Links
const spyLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const spyTargets = spyLinks
    .map(link => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id === 'orderFormCard' ? 'contact' : id);
        return target ? { link, target } : null;
    })
    .filter(Boolean);

if (spyTargets.length > 0) {
    const updateActiveNav = () => {
        const marker = window.scrollY + 180;
        let current = spyTargets[0];
        for (const item of spyTargets) {
            if (item.target.offsetTop <= marker) current = item;
        }
        spyLinks.forEach(l => l.classList.remove('active-link'));
        current?.link.classList.add('active-link');
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
}

// ==========================================
// 22. Firebase Firestore + Supabase Images Sync
// ==========================================
let storeDb = null;
let runtimeSheetsBackupEnabled = true;
let runtimeSheetsUrl = CONFIG.SCRIPT_URL;
let availableCoupons = [];
let appliedCoupon = null;

function getCouponDiscount(subtotal) {
    if (!appliedCoupon || subtotal <= 0) return 0;
    if (appliedCoupon.type === 'percent') {
        return Math.min(subtotal, Math.round((subtotal * Number(appliedCoupon.value || 0)) / 100));
    }
    return Math.min(subtotal, Math.round(Number(appliedCoupon.value || 0)));
}

document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const input = document.getElementById('couponInput');
    const fb = document.getElementById('couponFeedback');
    if (!input || !fb) return;
    const code = input.value.trim().toUpperCase();
    const match = availableCoupons.find(c => c.active !== false && String(c.code).toUpperCase() === code);
    if (!code || !match) {
        appliedCoupon = null;
        fb.hidden = false;
        fb.classList.add('error');
        fb.textContent = 'كود الخصم غير صحيح أو منتهي الصلاحية.';
        return;
    }
    appliedCoupon = match;
    const sub = getTotalPrice();
    const disc = getCouponDiscount(sub);
    fb.hidden = false;
    fb.classList.remove('error');
    fb.textContent = `تم تطبيق الكود (${match.code})! خصم ${match.type === 'percent' ? `${match.value}%` : `${match.value} ريال`} ${sub > 0 ? `(وفّرت ${disc} ريال)` : ''}`;
});

function initPixelsFromFirestore(pixels) {
    if (!pixels) return;
    // Meta Pixel
    if (pixels.metaPixelId && !window.fbq) {
        CONFIG.PIXELS.metaPixelId = pixels.metaPixelId;
        (function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', pixels.metaPixelId);
        window.fbq('track', 'PageView');
    }
    // TikTok Pixel
    if (pixels.tiktokPixelId && !window.ttq) {
        CONFIG.PIXELS.tiktokPixelId = pixels.tiktokPixelId;
        (function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var r='https://analytics.tiktok.com/i18n/pixel/events.js';var n=d.createElement('script');n.async=!0;n.src=r+'?sdkid='+e+'&lib='+t;var a=d.getElementsByTagName('script')[0];a.parentNode.insertBefore(n,a)};ttq.load(pixels.tiktokPixelId);ttq.page()})(window,document,'ttq');
    }
    // Snap Pixel
    if (pixels.snapPixelId && !window.snaptr) {
        CONFIG.PIXELS.snapPixelId = pixels.snapPixelId;
        (function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s='script';var r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode.insertBefore(r,u)})(window,document,'https://sc-static.net/scevent.min.js');
        window.snaptr('init', pixels.snapPixelId);
        window.snaptr('track', 'PAGE_VIEW');
    }
}

function applyContentFromFirestore(content) {
    if (!content) return;
    // 1. Announcement Ticker
    const bar = document.querySelector('.announcement-bar');
    if (bar) {
        if (content.tickerEnabled === false) {
            bar.hidden = true;
        } else if (Array.isArray(content.tickerItems) && content.tickerItems.length > 0) {
            bar.hidden = false;
            const groupHTML = content.tickerItems.map(txt =>
                `<span><i class="fas fa-check-circle"></i> ${escapeHTML(txt)}</span><span class="dot-sep" aria-hidden="true">✦</span>`
            ).join('');
            bar.querySelectorAll('.ticker-group').forEach(g => { g.innerHTML = groupHTML; });
        }
    }

    // 2. Coupons
    availableCoupons = Array.isArray(content.coupons) ? content.coupons.filter(c => c && c.active !== false) : [];
    const couponBox = document.getElementById('couponCheckoutBox');
    if (couponBox) couponBox.hidden = availableCoupons.length === 0;

    // 3. Reviews (only override defaults if admin added custom reviews)
    if (Array.isArray(content.reviews) && content.reviews.length > 0) {
        const grid = document.getElementById('reviewsGrid');
        if (grid) {
            grid.innerHTML = content.reviews.map(r => {
                const stars = '<i class="fas fa-star"></i>'.repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)));
                const photoHTML = r.image
                    ? `<div class="review-photo-wrap" data-lightbox-img="${escapeHTML(r.image)}" data-lightbox-caption="${escapeHTML(r.name)}"><img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.name)}" decoding="async"><span class="photo-tag"><i class="fas fa-camera"></i> صورة الطلب</span></div>`
                    : '';
                const firstChar = escapeHTML((r.name || 'ع').trim().charAt(0));
                return `<article class="review-card" data-has-photo="${r.image ? 'true' : 'false'}">
                    ${photoHTML}
                    <div class="review-head"><div class="review-stars">${stars}</div><span class="verified-tag"><i class="fas fa-check-circle"></i> عميل موثّق</span></div>
                    <p class="review-text">"${escapeHTML(r.text)}"</p>
                    <div class="review-author"><div class="avatar">${firstChar}</div><div><strong>${escapeHTML(r.name)}</strong><span>${escapeHTML(r.city || '')}</span></div></div>
                </article>`;
            }).join('');
        }
    }

    // 4. FAQs (only override defaults if admin added custom FAQs)
    if (Array.isArray(content.faqs) && content.faqs.length > 0) {
        const faqList = document.querySelector('.faq-list');
        if (faqList) {
            faqList.innerHTML = content.faqs.map((f, idx) => `
                <div class="faq-item ${idx === 0 ? 'open' : ''}">
                    <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                        <span>${escapeHTML(f.question)}</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="faq-answer"><p>${escapeHTML(f.answer)}</p></div>
                </div>
            `).join('');
        }
    }
}

function buildTopRibbonHTML(category) {
    if (category === 'bestseller') {
        return `<div class="spotlight-ribbon"><i class="fas fa-crown"></i> الأكثر طلباً — الأنسب للبداية</div>`;
    }
    if (category === 'value') {
        return `<div class="spotlight-ribbon value-ribbon"><i class="fas fa-tags"></i> أعلى توفير — أفضل قيمة</div>`;
    }
    return '';
}

function buildStorefrontCardHTML(p) {
    const t1 = p.tiers?.[1] || { label: 'حبة وحدة', price: 0, qtyPacks: 1 };
    const t2 = p.tiers?.[2] || { label: 'حبتين', price: 0, qtyPacks: 2 };
    const t3 = p.tiers?.[3] || { label: '3 حبات', price: 0, qtyPacks: 3 };
    const save2 = Math.max(0, t1.price * 2 - t2.price);
    const save3 = Math.max(0, t1.price * 3 - t3.price);
    const unit2 = (t2.price / 2).toFixed(1).replace(/\.0$/, '');
    const unit3 = (t3.price / 3).toFixed(1).replace(/\.0$/, '');
    const cat = normalizeProductCategory(p.category);
    const cardStateClass = cat === 'bestseller' ? 'spotlight-card' : (cat === 'value' ? 'value-card' : '');
    const ribbonHTML = buildTopRibbonHTML(cat);
    const cleanBadge = String(p.badge || '').trim();
    const badgeDuplicatesRibbon = (cat === 'bestseller' && cleanBadge.includes('الأكثر طلباً'))
        || (cat === 'value' && cleanBadge.includes('أعلى توفير'));
    const mediaBadgeHTML = cleanBadge && !badgeDuplicatesRibbon
        ? `<span class="product-badge badge-primary">${escapeHTML(cleanBadge)}</span>`
        : '';

    return `
        <article class="product-card ${cardStateClass}" id="card-${escapeHTML(p.id)}" data-product-id="${escapeHTML(p.id)}" data-category="${escapeHTML(cat)}">
            ${ribbonHTML}
            <div class="product-media" data-quick-view="${escapeHTML(p.id)}" role="button" tabindex="0" aria-label="عرض تفاصيل ${escapeHTML(p.name)}">
                ${mediaBadgeHTML}
                <img src="${escapeHTML(p.image || 'image/image-1.jpeg')}" alt="${escapeHTML(p.name)}" decoding="async">
                <span class="quick-view-chip"><i class="fas fa-eye"></i> عرض التفاصيل</span>
            </div>
            <div class="product-body">
                <div class="product-meta">
                    <span class="meta-rating"><i class="fas fa-star"></i> 4.9</span>
                    <span class="meta-stock"><i class="fas fa-circle"></i> متوفر وجاهز للشحن</span>
                </div>
                <h3>${escapeHTML(p.name)}</h3>
                <p class="product-desc">${escapeHTML(p.shortDesc || '')}</p>
                <div class="pricing-tiers" role="radiogroup" aria-label="اختر باقة ${escapeHTML(p.name)}">
                    <button type="button" class="tier" data-tier="1">
                        <span class="tier-main">
                            <span class="tier-label"><i class="far fa-circle tier-icon"></i> ${escapeHTML(t1.label)}</span>
                            <span class="tier-unit">سعر الحبة: ${t1.price} ريال</span>
                        </span>
                        <span class="tier-pricing">
                            <span class="price">${t1.price} ريال</span>
                        </span>
                    </button>
                    <button type="button" class="tier best-value selected" data-tier="2">
                        <span class="tier-top-pill">اختيار الأغلب</span>
                        <span class="tier-main">
                            <span class="tier-label"><i class="fas fa-check-circle tier-icon"></i> ${escapeHTML(t2.label)} ${save2 > 0 ? `<em>وفّر ${save2} ريال</em>` : ''}</span>
                            <span class="tier-unit">${unit2} ريال للحبة بس</span>
                        </span>
                        <span class="tier-pricing">
                            ${save2 > 0 ? `<del>${t1.price * 2} ريال</del>` : ''}
                            <span class="price">${t2.price} ريال</span>
                        </span>
                    </button>
                    <button type="button" class="tier" data-tier="3">
                        <span class="tier-top-pill value-pill">أفضل قيمة</span>
                        <span class="tier-main">
                            <span class="tier-label"><i class="far fa-circle tier-icon"></i> ${escapeHTML(t3.label)} ${save3 > 0 ? `<em>وفّر ${save3} ريال</em>` : ''}</span>
                            <span class="tier-unit">${unit3} ريال للحبة بس</span>
                        </span>
                        <span class="tier-pricing">
                            ${save3 > 0 ? `<del>${t1.price * 3} ريال</del>` : ''}
                            <span class="price">${t3.price} ريال</span>
                        </span>
                    </button>
                </div>
                <div class="card-cta-group">
                    <button type="button" class="btn-primary full-width btn-add-cart" data-product-id="${escapeHTML(p.id)}">
                        <i class="fas fa-cart-plus"></i> أضف للسلة
                    </button>
                    <div class="card-sub-ctas">
                        <button type="button" class="btn-quick-order" data-product-id="${escapeHTML(p.id)}">
                            <i class="fas fa-bolt"></i> اطلبها الحين
                        </button>
                        <button type="button" class="btn-details" data-quick-view="${escapeHTML(p.id)}">
                            <i class="fas fa-circle-info"></i> التفاصيل
                        </button>
                    </div>
                </div>
            </div>
        </article>
    `;
}

function applyRemoteProductsToStorefront(remoteList) {
    const activeList = remoteList.filter(p => p && p.id && p.active !== false);
    if (activeList.length === 0) return;

    // 1. Update central PRODUCTS catalog & default selectedTiers
    Object.keys(PRODUCTS).forEach(k => delete PRODUCTS[k]);
    activeList.forEach(p => {
        PRODUCTS[p.id] = {
            id: p.id,
            name: p.name || p.id,
            sheetKey: p.sheetKey || p.id,
            badge: p.badge || '',
            category: normalizeProductCategory(p.category),
            shortDesc: p.shortDesc || '',
            image: p.image || 'image/image-1.jpeg',
            contents: Array.isArray(p.contents) && p.contents.length ? p.contents : ['عبوة أصلية مغلقة بإحكام', 'تغليف شحن سري وآمن'],
            usage: p.usage || '',
            tiers: {
                1: Object.assign({ label: 'حبة وحدة', sheetLabel: '1 Pack', qtyPacks: 1 }, p.tiers?.[1] || { price: 0 }),
                2: Object.assign({ label: 'حبتين', sheetLabel: '2 Packs', qtyPacks: 2 }, p.tiers?.[2] || { price: 0 }),
                3: Object.assign({ label: '3 حبات', sheetLabel: '3 Packs', qtyPacks: 3 }, p.tiers?.[3] || { price: 0 })
            }
        };
        if (!selectedTiers[p.id]) selectedTiers[p.id] = 2;
    });

    // 2. Re-render #productsGrid
    const grid = document.getElementById('productsGrid');
    if (grid) {
        grid.innerHTML = activeList.map(p => buildStorefrontCardHTML(PRODUCTS[p.id])).join('');
    }

    // 3. Re-render #quickProductSelect
    if (quickProductSelect) {
        quickProductSelect.innerHTML = '<option value="" disabled selected>-- اختار العرض اللي تبيه --</option>' +
            activeList.map(p => {
                const prod = PRODUCTS[p.id];
                const opts = [1, 2, 3].map(k => {
                    const t = prod.tiers[k];
                    return `<option value="${escapeHTML(prod.id)}|${k}">${escapeHTML(t.label)} - ${t.price} ريال</option>`;
                }).join('');
                return `<optgroup label="${escapeHTML(prod.name)}">${opts}</optgroup>`;
            }).join('');
    }

    // 4. Update filter tab counts & re-apply the currently active filter tab
    const bestsellerCount = activeList.filter(p => normalizeProductCategory(p.category) === 'bestseller').length;
    const valueCount = activeList.filter(p => normalizeProductCategory(p.category) === 'value').length;
    const allTab = document.querySelector('.filter-tab[data-filter="all"]');
    const bestTab = document.querySelector('.filter-tab[data-filter="bestseller"]');
    const valTab = document.querySelector('.filter-tab[data-filter="value"]');
    if (allTab) allTab.textContent = `كل العروض (${activeList.length})`;
    if (bestTab) bestTab.textContent = `الأكثر طلباً (${bestsellerCount})`;
    if (valTab) valTab.textContent = `أعلى توفير (${valueCount})`;
    applyProductFilter();

    // 5. Rebuild Showcase thumbnails & preview from Firestore/Supabase products
    const thumbsContainer = document.getElementById('showcaseThumbs');
    if (thumbsContainer) {
        const firstActiveId = (typeof activeShowcaseProductId !== 'undefined' && PRODUCTS[activeShowcaseProductId])
            ? activeShowcaseProductId
            : activeList[0].id;
        thumbsContainer.innerHTML = activeList.map(p => {
            const prod = PRODUCTS[p.id];
            const isAct = prod.id === firstActiveId;
            return `<button type="button" class="thumb-btn ${isAct ? 'active' : ''}" data-product-id="${escapeHTML(prod.id)}" aria-label="${escapeHTML(prod.name)}">
                <img src="${escapeHTML(prod.image)}" alt="${escapeHTML(prod.name)}">
            </button>`;
        }).join('');
        if (typeof updateShowcase === 'function') updateShowcase(firstActiveId);
    }
}

function applyHeroConfigFromFirestore(heroCfg) {
    if (!heroCfg || !heroCfg.productId) return;
    // If visitor came from a specific ?product=... ad link, keep targeted ad hero!
    if (ATTRIBUTION && ATTRIBUTION.landing_product) return;

    const product = PRODUCTS[heroCfg.productId];
    if (!product) return;
    const tierId = [1, 2, 3].includes(Number(heroCfg.tier)) ? Number(heroCfg.tier) : 2;
    const tier = product.tiers?.[tierId] || product.tiers?.[2] || product.tiers?.[1];
    const t1 = product.tiers?.[1];
    const savings = (t1 && tierId > 1) ? Math.max(0, t1.price * tierId - tier.price) : 0;

    const heroImg = document.getElementById('heroProductImg');
    const heroBtn = document.getElementById('heroOrderBundleBtn');
    const topTitleEl = document.getElementById('heroTopTitle');
    const topSubEl = document.getElementById('heroTopSub');
    const floatTitleEl = document.getElementById('heroFloatTitle');
    const floatSubEl = document.getElementById('heroFloatSub');

    const imgSrc = (heroCfg.useCustomImage && heroCfg.customImage) ? heroCfg.customImage : product.image;
    if (heroImg && imgSrc) {
        heroImg.src = imgSrc;
        heroImg.alt = product.name;
    }

    if (heroBtn) {
        heroBtn.dataset.heroProduct = product.id;
        heroBtn.dataset.heroTier = String(tierId);
        const btnLabel = (heroCfg.btnText || 'اطلب هذه المجموعة الحين').trim();
        heroBtn.innerHTML = `<i class="fas fa-bolt"></i> ${escapeHTML(btnLabel)}`;
    }

    if (topTitleEl && heroCfg.topTitle) topTitleEl.textContent = heroCfg.topTitle;
    if (topSubEl && heroCfg.topSub) topSubEl.textContent = heroCfg.topSub;

    if (floatTitleEl) {
        floatTitleEl.textContent = heroCfg.floatTitle
            ? heroCfg.floatTitle
            : `${product.name} — ${tier.label}: ${tier.price} ريال`;
    }
    if (floatSubEl) {
        floatSubEl.textContent = heroCfg.floatSub
            ? heroCfg.floatSub
            : (savings > 0 ? `وفّر ${savings} ريال وتوصيل لكل المملكة` : 'تغليف سري وتوصيل لكل المملكة');
    }

    lastViewedProductId = product.id;
}

function recordStorefrontVisit(db) {
    if (!db) return;
    const SESSION_FLAG = 'saadah_visit_logged_v1';
    const VISITOR_ID_KEY = 'saadah_visitor_id_v1';
    try {
        // Avoid inflating visits on accidental instant refresh inside the same tab
        if (sessionStorage.getItem(SESSION_FLAG)) return;
        sessionStorage.setItem(SESSION_FLAG, '1');

        let visitorId = localStorage.getItem(VISITOR_ID_KEY);
        let isUnique = false;
        if (!visitorId) {
            visitorId = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
            localStorage.setItem(VISITOR_ID_KEY, visitorId);
            isUnique = true;
        }

        const now = new Date();
        const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        db.collection('visits').add({
            date: dateStr,
            createdAtMs: now.getTime(),
            visitorId,
            isUnique,
            source: (ATTRIBUTION && ATTRIBUTION.utm_source) ? String(ATTRIBUTION.utm_source).toLowerCase() : 'direct',
            landingProduct: (ATTRIBUTION && ATTRIBUTION.landing_product) ? String(ATTRIBUTION.landing_product) : ''
        }).catch(() => {
            // Silently ignore if Firestore rules haven't been updated yet
        });
    } catch {}
}

(function initStoreCloudSync() {
    if (typeof window.getSaadahCloudConfig !== 'function') return;
    const cfg = window.getSaadahCloudConfig();
    runtimeSheetsBackupEnabled = cfg.googleSheetsBackup ? cfg.googleSheetsBackup.enabled !== false : true;
    runtimeSheetsUrl = cfg.googleSheetsBackup?.scriptUrl || CONFIG.SCRIPT_URL;

    if (!window.isFirebaseConfigReady(cfg)) return;
    const fb = window.initSaadahFirebase(cfg);
    if (!fb || !fb.db) return;
    storeDb = fb.db;

    // Fetch store settings (WhatsApp + backup config + Ad Pixels)
    storeDb.collection('settings').doc('store').get().then(doc => {
        if (!doc.exists) return;
        const d = doc.data() || {};
        if (d.whatsapp) {
            CONFIG.WHATSAPP_NUMBER = d.whatsapp;
            if (typeof syncWhatsAppLinks === 'function') syncWhatsAppLinks();
        }
        if (typeof d.sheetsBackupEnabled === 'boolean') runtimeSheetsBackupEnabled = d.sheetsBackupEnabled;
        if (d.sheetsScriptUrl) runtimeSheetsUrl = d.sheetsScriptUrl;
        if (d.pixels) initPixelsFromFirestore(d.pixels);
    }).catch(() => {});

    // Fetch store content CMS (Ticker, Coupons, Reviews, FAQ)
    storeDb.collection('settings').doc('content').get().then(doc => {
        if (doc.exists) applyContentFromFirestore(doc.data());
    }).catch(() => {});

    // Record storefront visit (once per browser tab session; marks unique device via localStorage)
    recordStorefrontVisit(storeDb);

    // Fetch Hero config + listen to products in real time so dashboard changes appear immediately
    let latestHeroConfig = null;
    storeDb.collection('settings').doc('hero').get().then(doc => {
        if (doc.exists) {
            latestHeroConfig = doc.data();
            applyHeroConfigFromFirestore(latestHeroConfig);
        }
    }).catch(() => {});

    storeDb.collection('products').onSnapshot(
        (productsSnap) => {
            if (!productsSnap || productsSnap.empty) return;
            const list = [];
            productsSnap.forEach(doc => list.push(Object.assign({ id: doc.id }, doc.data() || {})));
            list.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
            applyRemoteProductsToStorefront(list);
            if (latestHeroConfig) applyHeroConfigFromFirestore(latestHeroConfig);
        },
        () => {
            // Fallback to single get if realtime listener is unavailable
            storeDb.collection('products').get().then(productsSnap => {
                if (!productsSnap || productsSnap.empty) return;
                const list = [];
                productsSnap.forEach(doc => list.push(Object.assign({ id: doc.id }, doc.data() || {})));
                list.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
                applyRemoteProductsToStorefront(list);
                if (latestHeroConfig) applyHeroConfigFromFirestore(latestHeroConfig);
            }).catch(() => {});
        }
    );
})();
