/**
 * ============================================================
 * متجر السعادة - كود الربط مع Google Sheets (المتجر + الداشبورد)
 * ============================================================
 * خطوات التحديث على نفس مشروع Apps Script الحالي:
 * 1. افتح مشروع Apps Script المرتبط بشيت "متجر السعادة".
 * 2. امسح الكود القديم بالكامل (Ctrl+A -> Delete) والصق هذا الكود.
 * 3. غيّر قيمة DASHBOARD_KEY بالأسفل لرقم سري خاص بك (مثلاً: '7744' أو 'Saadah2026').
 * 4. اضغط Save (Ctrl+S).
 * 5. اضغط Deploy -> Manage deployments -> أيقونة القلم (Edit)
 *    -> Version: New version -> اضغط Deploy.
 *    (كده نفس الرابط /exec هيفضل شغال للمتجر + الداشبورد مع بعض!)
 * ============================================================
 */

const SHEET_NAME = 'الطلبات';

// غيّر هذا الرمز لرمز سري خاص بك لدخول الداشبورد
const DASHBOARD_KEY = '2026';

const HEADERS = [
  'OrderRef',       // 1 - رقم الطلب المرجعي
  'CreatedAt',      // 2 - تاريخ ووقت الطلب
  'Status',         // 3 - حالة الطلب (جديد / مؤكد / قيد الشحن / مكتمل / ملغي)
  'Name',           // 4 - الاسم الكامل
  'Phone',          // 5 - رقم الجوال السعودي
  'Region',         // 6 - المنطقة الإدارية
  'City',           // 7 - المحافظة / المدينة
  'Address',        // 8 - العنوان بالتفصيل
  'Product',        // 9 - تفاصيل الباقات والكميات
  'TotalQty',       // 10 - إجمالي عدد الباقات
  'Total',          // 11 - الإجمالي بالريال
  'PaymentMethod',  // 12 - طريقة الدفع
  'UTM_Source',     // 13 - مصدر الإعلان
  'UTM_Medium',     // 14 - نوع الحملة
  'UTM_Campaign',   // 15 - اسم الحملة
  'UTM_Content',    // 16 - اسم الإعلان / الكريتيف
  'UTM_Term',       // 17 - الكلمة أو الجمهور
  'ClickID',        // 18 - ttclid / fbclid / ScCid
  'LandingProduct'  // 19 - المنتج الذي دخل عليه من رابط الإعلان
];

const ALLOWED_STATUSES = ['جديد', 'مؤكد', 'قيد الشحن', 'مكتمل', 'ملغي'];

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#064e3b');
    headerRange.setFontColor('#ffffff');
    headerRange.setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
  }
  return sheet;
}

function isAuthorized_(key) {
  return String(key || '').trim() === String(DASHBOARD_KEY).trim();
}

function readAllOrders_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const orders = [];

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    if (!row[0] && !row[3] && !row[4]) continue; // skip blank rows

    const obj = { rowNumber: i + 2 };
    for (let j = 0; j < HEADERS.length; j++) {
      const h = HEADERS[j];
      let val = row[j];
      if (val instanceof Date) {
        val = Utilities.formatDate(val, 'Asia/Riyadh', 'yyyy-MM-dd HH:mm:ss');
      } else {
        val = val !== undefined && val !== null ? String(val) : '';
      }
      if (h === 'Phone') {
        val = val.replace(/^'+/, '').trim();
        if (val && /^5\d{8}$/.test(val)) val = '0' + val;
      }
      obj[h] = val;
    }
    orders.push(obj);
  }

  return orders.reverse(); // أحدث الطلبات أولاً
}

function findOrderRowByRef_(sheet, orderRef) {
  const target = String(orderRef || '').trim();
  if (!target) return -1;
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;

  const refs = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = refs.length - 1; i >= 0; i--) {
    if (String(refs[i][0]).trim() === target) {
      return i + 2;
    }
  }
  return -1;
}

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const action = String(params.action || '').trim();

  if (action === 'orders') {
    if (!isAuthorized_(params.key)) {
      return jsonResponse_({ ok: false, error: 'unauthorized', message: 'رمز الدخول غير صحيح' });
    }
    const sheet = getOrCreateSheet_();
    const orders = readAllOrders_(sheet);
    return jsonResponse_({
      ok: true,
      store: 'متجر السعادة',
      count: orders.length,
      updatedAt: Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd HH:mm:ss'),
      orders: orders
    });
  }

  if (action === 'ping') {
    const authed = isAuthorized_(params.key);
    return jsonResponse_({ ok: authed, status: 'ok', store: 'متجر السعادة', version: '2.0' });
  }

  return jsonResponse_({ status: 'ok', store: 'متجر السعادة', version: '2.0' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const sheet = getOrCreateSheet_();
    const params = (e && e.parameter) ? e.parameter : {};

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

    const action = pick('action', 'createOrder');

    // === 1. تحديث حالة طلب من الداشبورد ===
    if (action === 'updateStatus') {
      if (!isAuthorized_(pick('key', ''))) {
        return jsonResponse_({ ok: false, error: 'unauthorized', message: 'رمز الدخول غير صحيح' });
      }
      const orderRef = pick('OrderRef', '');
      const status = pick('Status', '');
      if (ALLOWED_STATUSES.indexOf(status) === -1) {
        return jsonResponse_({ ok: false, error: 'invalid_status', message: 'حالة غير صالحة' });
      }
      const rowNum = findOrderRowByRef_(sheet, orderRef);
      if (rowNum === -1) {
        return jsonResponse_({ ok: false, error: 'not_found', message: 'الطلب غير موجود' });
      }
      sheet.getRange(rowNum, 3).setValue(status);
      return jsonResponse_({ ok: true, orderRef: orderRef, status: status });
    }

    // === 2. حذف طلب (للطلبات التجريبية/المكررة) ===
    if (action === 'deleteOrder') {
      if (!isAuthorized_(pick('key', ''))) {
        return jsonResponse_({ ok: false, error: 'unauthorized', message: 'رمز الدخول غير صحيح' });
      }
      const orderRef = pick('OrderRef', '');
      const rowNum = findOrderRowByRef_(sheet, orderRef);
      if (rowNum === -1) {
        return jsonResponse_({ ok: false, error: 'not_found', message: 'الطلب غير موجود' });
      }
      sheet.deleteRow(rowNum);
      return jsonResponse_({ ok: true, deleted: orderRef });
    }

    // === 3. إنشاء طلب جديد من المتجر (متوافق 100% مع index.html) ===
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd HH:mm:ss');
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
    return jsonResponse_({ ok: true, orderRef: row[0] });

  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}
