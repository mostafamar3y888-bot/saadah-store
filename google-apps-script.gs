/**
 * ============================================================
 * متجر السعادة - كود الربط مع Google Sheets (Apps Script)
 * ============================================================
 * خطوات التفعيل السريعة:
 * 1. افتح ملف Google Sheet جديد (أو الملف الحالي).
 * 2. من القائمة العلوية اختر: Extensions -> Apps Script
 * 3. امسح أي كود قديم والصق هذا الكود بالكامل ثم اضغط حفظ (Ctrl+S).
 * 4. اضغط: Deploy -> New deployment -> Select type: Web app
 *    - Description: Saadah Store Orders
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. اضغط Deploy وانسخ رابط الـ Web app URL (ينتهي بـ /exec).
 * 6. الصق الرابط في ملف script.js داخل CONFIG.SCRIPT_URL.
 * ============================================================
 */

const SHEET_NAME = 'الطلبات';

const HEADERS = [
  'OrderRef',       // رقم الطلب المرجعي
  'CreatedAt',      // تاريخ ووقت الطلب
  'Status',         // حالة الطلب (جديد / مؤكد / قيد الشحن / مكتمل / ملغي)
  'Name',           // الاسم الكامل
  'Phone',          // رقم الجوال السعودي
  'Region',         // المنطقة الإدارية
  'City',           // المحافظة / المدينة
  'Address',        // العنوان بالتفصيل (أو مدمج)
  'Product',        // تفاصيل الباقات والكميات
  'TotalQty',       // إجمالي عدد الباقات
  'Total',          // الإجمالي بالريال
  'PaymentMethod',  // طريقة الدفع
  'UTM_Source',     // مصدر الإعلان (tiktok / snapchat / meta / instagram)
  'UTM_Medium',     // نوع الحملة (cpc / cpa / social)
  'UTM_Campaign',   // اسم الحملة
  'UTM_Content',    // اسم الإعلان / الكريتيف
  'UTM_Term',       // الكلمة أو الجمهور
  'ClickID',        // ttclid / fbclid / ScCid
  'LandingProduct'  // المنتج الذي دخل عليه من رابط الإعلان
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  // إنشاء عناوين الأعمدة تلقائياً أول مرة
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#059669');
    headerRange.setFontColor('#ffffff');
    headerRange.setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const sheet = getOrCreateSheet_();
    const params = (e && e.parameter) ? e.parameter : {};

    // دعم JSON أيضاً لو تم الإرسال كـ application/json مستقبلاً
    let body = {};
    if (e && e.postData && e.postData.contents && (!params || Object.keys(params).length === 0)) {
      try {
        body = JSON.parse(e.postData.contents);
      } catch (err) {
        body = {};
      }
    }

    const pick = (key, fallback) => {
      if (params[key] !== undefined && params[key] !== '') return String(params[key]);
      if (body[key] !== undefined && body[key] !== '') return String(body[key]);
      return fallback !== undefined ? fallback : '';
    };

    // صيغة التاريخ بتوقيت السعودية (الرياض)
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd HH:mm:ss');

    // إضافة ' قبل رقم الجوال لمنع Google Sheets من حذف الصفر الأول (05xxxxxxxx)
    const rawPhone = pick('Phone', '');
    const safePhone = rawPhone ? "'" + rawPhone : '';

    const row = [
      pick('OrderRef', '#SA-' + Math.floor(1000 + Math.random() * 9000)),
      nowStr,
      'جديد',
      pick('Name', ''),
      safePhone,
      pick('Region', ''),
      pick('City', ''),
      pick('Address', ''),
      pick('Product', ''),
      pick('TotalQty', ''),
      pick('Total', ''),
      pick('PaymentMethod', 'الدفع عند الاستلام'),
      pick('UTM_Source', ''),
      pick('UTM_Medium', ''),
      pick('UTM_Campaign', ''),
      pick('UTM_Content', ''),
      pick('UTM_Term', ''),
      pick('ClickID', ''),
      pick('LandingProduct', '')
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, orderRef: row[0] }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', store: 'متجر السعادة' }))
    .setMimeType(ContentService.MimeType.JSON);
}
