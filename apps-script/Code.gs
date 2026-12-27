// Google Apps Script: nhận kết quả bài thi và ghi vào Google Sheet.
// Gắn vào Sheet: Extensions > Apps Script > dán code này > Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone) > copy "Web app URL" dán vào js/config.js (SHEET_URL).
const HEADERS = ["Thời gian", "Họ tên", "Liên hệ", "Trình độ", "Điểm", "Tối đa", "Từ vựng", "Ngữ pháp", "Đọc", "Nghe", "Đáp án", "Mã kết quả"];
function doPost(e) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  const d = JSON.parse(e.postData.contents);
  sh.appendRow([d.d, d.n, d.c, d.l, d.s, d.m, d.sec.vocab, d.sec.grammar, d.sec.reading, d.sec.listening, d.a, d.code]);
  return ContentService.createTextOutput("ok");
}
function doGet() { return ContentService.createTextOutput("Placement test receiver is running."); }
