// Montone website → Google Sheet
// Paste this whole file into Extensions → Apps Script in the Google Sheet, then deploy as a Web app.
var SECRET = 'bv1xoHx1fwAVBzw_tXsy4mjUfe6Cju9f';

function doPost(e) {
  var data = JSON.parse(e.postData.contents || '{}');
  if (data.secret !== SECRET) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'bad secret' })).setMimeType(ContentService.MimeType.JSON);
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = data.kind === 'subscribe' ? 'Email sign-ups' : 'Quote requests';
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(data.headers);
    sheet.getRange(1, 1, 1, data.headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  sheet.appendRow(data.row);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
