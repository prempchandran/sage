/**
 * SAGE feedback receiver.
 * Paste this into the Apps Script editor of the "SAGE feedback" Google Sheet
 * (Extensions > Apps Script), then Deploy > New deployment > Web app.
 * Each feedback form sent from SAGE becomes one new row.
 */
const COLUMNS = ["subject","level","needs","overall","ease","quality","useful","worked","improve","missing","name","school","email","version"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    // Keep text short and stop anything that looks like a spreadsheet formula from running.
    const clean = v => {
      let t = String(v == null ? "" : v).slice(0, 2000);
      if (/^[=+\-@]/.test(t)) t = "'" + t;
      return t;
    };
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([new Date()].concat(COLUMNS.map(k => clean(data[k]))));
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

/** Optional: run this once from the editor to check the sheet receives a row. */
function testRow() {
  doPost({ postData: { contents: JSON.stringify({ subject: "Test", level: "Sec 1", overall: "5", worked: "Test row from Apps Script" }) } });
}
