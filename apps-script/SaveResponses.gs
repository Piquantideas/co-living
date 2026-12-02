/**
 * Brand & Grant Questions (Peter): saves each submission to the "Responses" tab.
 *
 * Runs as a standalone Apps Script project that writes to the sheet below by its ID.
 *
 * Setup (once):
 * 1. Go to script.new, delete any code there and paste this whole file. Save.
 * 2. Deploy > New deployment > Select type: Web app.
 *    Execute as: Me. Who has access: Anyone. Deploy, and allow the permissions it asks for.
 * 3. Copy the Web app URL (it ends in /exec) and send it to Claude.
 *
 * After any change to this code: Deploy > Manage deployments > Edit > Version: New version > Deploy.
 * The URL stays the same.
 *
 * Each response has an ID. Submitting again from the same browser updates that row
 * instead of adding a new one.
 */

var SHEET_ID = '1jK1bI3V1MnT24KK3BCT1esdBWJ0dpT89blk7fYuO7ww'; // Peter — Brand & Grant Questions (Responses)
var SHEET_NAME = 'Responses';
var MAX_TEXT = 5000;
var KEYS = ['a1', 'a2', 'markets', 'a3', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6',
  'rev1', 'rev2', 'rev3', 'pro1', 'pro2', 'pro3', 'b9', 'c1', 'c2', 'c3', 'c4'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d || typeof d.id !== 'string' || !/^[A-Za-z0-9_-]{8,64}$/.test(d.id)) {
      return reply_({ ok: false, reason: 'missing id' });
    }
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) return reply_({ ok: false, reason: 'Responses tab not found' });

    var a = d.answers || {};
    a.markets = (d.markets || []).join(', ');
    var row = [new Date(), d.status === 'submitted' ? 'Submitted' : 'Draft', d.id];
    KEYS.forEach(function (k) { row.push(a[k]); });
    row = row.map(clean_);

    var last = sheet.getLastRow();
    var found = 0;
    if (last > 1) {
      var ids = sheet.getRange(2, 3, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) { if (ids[i][0] === d.id) { found = i + 2; break; } }
    }
    if (found) sheet.getRange(found, 1, 1, row.length).setValues([row]);
    else sheet.appendRow(row);
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, reason: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you check the deployment is live by opening the URL in a browser.
function doGet() {
  return reply_({ ok: true, message: 'Peter form endpoint is running.' });
}

// Stops text answers from being read as spreadsheet formulas, and caps their length.
function clean_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') {
    v = v.slice(0, MAX_TEXT);
    if (/^[=+\-@]/.test(v)) v = "'" + v;
  }
  return v;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
