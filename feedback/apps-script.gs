/**
 * SAGE feedback and usage receiver.
 * Paste this into the Apps Script editor of the "SAGE feedback" Google Sheet
 * (Extensions > Apps Script), then Deploy > Manage deployments > Edit > New version.
 *
 * - Feedback forms become rows in the first sheet.
 * - Anonymous usage events (type "events") become rows in the "Usage" sheet.
 *   No names, emails, IP addresses or lesson text are ever sent or stored.
 * - The "Dashboard" sheet summarises usage with formulas and a chart.
 */
const COLUMNS = ["subject","level","needs","overall","ease","quality","useful","worked","improve","missing","name","school","email","version"];
const USAGE_HEADERS = ["Timestamp","Session","Event","Step","Subject","Level","Needs","Detail","Device","Version"];
const EVENTS = ["visit","step","upload","download","copy","demo_start","demo_done","tour_open","feedback_sent"];

// Keep text short and stop anything that looks like a spreadsheet formula from running.
function clean(v, max) {
  let t = String(v == null ? "" : v).slice(0, max || 2000);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (data.type === "events") {
      saveEvents(data);
    } else {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets().filter(x => ["Usage","Dashboard"].indexOf(x.getName()) < 0)[0];
      sheet.appendRow([new Date()].concat(COLUMNS.map(k => clean(data[k]))));
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

function saveEvents(data) {
  const list = Array.isArray(data.events) ? data.events.slice(0, 50) : [];
  if (!list.length) return;
  const sheet = usageSheet();
  const session = clean(data.session, 40);
  const device = clean(data.device, 20);
  const version = clean(data.version, 40);
  const now = new Date();
  const rows = list
    .filter(ev => ev && EVENTS.indexOf(String(ev.event)) >= 0)
    .map(ev => [now, session, clean(ev.event, 30), ev.step ? Number(ev.step) || "" : "",
      clean(ev.subject, 40), clean(ev.level, 10), clean(ev.needs, 120), clean(ev.detail, 60), device, version]);
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, USAGE_HEADERS.length).setValues(rows);
  if (!SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Dashboard")) setupDashboard();
}

function usageSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName("Usage");
  if (!sh) {
    sh = ss.insertSheet("Usage");
    sh.appendRow(USAGE_HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, USAGE_HEADERS.length).setFontWeight("bold");
  }
  return sh;
}

/** Builds (or rebuilds) the Dashboard sheet. Safe to run again from the editor. */
function setupDashboard() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  usageSheet();
  let d = ss.getSheetByName("Dashboard");
  if (d) { d.getCharts().forEach(c => d.removeChart(c)); d.clear(); } else { d = ss.insertSheet("Dashboard", 0); }
  const U = "Usage!";
  const ids = (cond) => `IFERROR(COUNTUNIQUE(FILTER(${U}B2:B,${cond})),0)`;
  const rows = [
    ["SAGE usage dashboard", ""],
    ["Anonymous counts only. Updates by itself.", ""],
    ["", ""],
    ["Visits (all time)", `=COUNTIF(${U}C2:C,"visit")`],
    ["Visits (last 7 days)", `=COUNTIFS(${U}C2:C,"visit",${U}A2:A,">="&(TODAY()-7))`],
    ["Visits (last 30 days)", `=COUNTIFS(${U}C2:C,"visit",${U}A2:A,">="&(TODAY()-30))`],
    ["Sessions that downloaded", `=${ids(`${U}C2:C="download"`)}`],
    ["Word files downloaded", `=COUNTIF(${U}C2:C,"download")`],
    ["Live demos watched", `=COUNTIF(${U}C2:C,"demo_start")`],
    ["Feedback forms sent", `=COUNTIF(${U}C2:C,"feedback_sent")`],
    ["", ""],
    ["How far teachers get (sessions)", ""],
    ["1 Subject", `=${ids(`${U}C2:C="visit"`)}`],
    ["2 Lesson", `=${ids(`${U}C2:C="step",${U}D2:D>=2`)}`],
    ["3 Check", `=${ids(`${U}C2:C="step",${U}D2:D>=3`)}`],
    ["4 Needs", `=${ids(`${U}C2:C="step",${U}D2:D>=4`)}`],
    ["5 Profile", `=${ids(`${U}C2:C="step",${U}D2:D>=5`)}`],
    ["6 Changes", `=${ids(`${U}C2:C="step",${U}D2:D>=6`)}`],
    ["7 Outputs", `=${ids(`${U}C2:C="step",${U}D2:D>=7`)}`],
    ["Downloaded", `=${ids(`${U}C2:C="download"`)}`],
    ["", ""],
    ["Learning needs chosen (downloads)", ""],
    ["Dyslexia", `=COUNTIFS(${U}C2:C,"download",${U}G2:G,"*Dyslexia*")`],
    ["ADHD", `=COUNTIFS(${U}C2:C,"download",${U}G2:G,"*ADHD*")`],
    ["Autism (ASD)", `=COUNTIFS(${U}C2:C,"download",${U}G2:G,"*Autism*")`],
    ["Dyspraxia (DCD)", `=COUNTIFS(${U}C2:C,"download",${U}G2:G,"*Dyspraxia*")`]
  ];
  d.getRange(1, 1, rows.length, 2).setValues(rows);
  d.getRange("A1").setFontSize(16).setFontWeight("bold");
  d.getRange("A2").setFontColor("#5E6880");
  [12, 22].forEach(r => d.getRange(r, 1).setFontWeight("bold"));
  d.getRange("A4:A10").setFontWeight("bold");
  d.setColumnWidth(1, 260); d.setColumnWidth(2, 90);

  d.getRange("D1").setValue("Visits per week").setFontWeight("bold");
  d.getRange("D2").setFormula(`=IFERROR(QUERY({ARRAYFORMULA(IF(${U}A2:A="",,INT(${U}A2:A)-WEEKDAY(${U}A2:A,3))),${U}C2:C},"select Col1, count(Col2) where Col2='visit' and Col1 is not null group by Col1 label Col1 'Week of', count(Col2) 'Visits' format Col1 'd mmm yyyy'",0),"No visits yet")`);
  d.getRange("G1").setValue("Subjects (downloads)").setFontWeight("bold");
  d.getRange("G2").setFormula(`=IFERROR(QUERY(${U}A2:J,"select E, count(E) where C='download' group by E order by count(E) desc label E 'Subject', count(E) 'Downloads'",0),"No downloads yet")`);
  d.getRange("G12").setValue("Outputs downloaded").setFontWeight("bold");
  d.getRange("G13").setFormula(`=IFERROR(QUERY(${U}A2:J,"select H, count(H) where C='download' group by H order by count(H) desc label H 'Output', count(H) 'Files'",0),"No downloads yet")`);
  d.getRange("J1").setValue("Devices (visits)").setFontWeight("bold");
  d.getRange("J2").setFormula(`=IFERROR(QUERY(${U}A2:J,"select I, count(I) where C='visit' group by I label I 'Device', count(I) 'Visits'",0),"No visits yet")`);
  d.getRange("J8").setValue("Lesson source").setFontWeight("bold");
  d.getRange("J9").setFormula(`=IFERROR(QUERY(${U}A2:J,"select H, count(H) where C='upload' group by H order by count(H) desc label H 'Source', count(H) 'Times'",0),"No lessons yet")`);
  d.setColumnWidth(4, 110); d.setColumnWidth(7, 160); d.setColumnWidth(10, 120);

  const chart = d.newChart().asColumnChart()
    .addRange(d.getRange("D2:E60"))
    .setNumHeaders(1)
    .setOption("title", "Visits per week")
    .setOption("legend", { position: "none" })
    .setOption("colors", ["#1D3B8F"])
    .setPosition(28, 1, 0, 0)
    .build();
  d.insertChart(chart);
  const funnel = d.newChart().asBarChart()
    .addRange(d.getRange("A13:B20"))
    .setOption("title", "How far teachers get")
    .setOption("legend", { position: "none" })
    .setOption("colors", ["#F5A524"])
    .setPosition(28, 7, 0, 0)
    .build();
  d.insertChart(funnel);
}

/** Optional: run once from the editor to check the sheets receive rows. */
function testRow() {
  doPost({ postData: { contents: JSON.stringify({ subject: "Test", level: "Sec 1", overall: "5", worked: "Test row from Apps Script" }) } });
}
