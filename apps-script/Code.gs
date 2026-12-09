// 구글시트 > 확장 프로그램 > Apps Script에 붙여넣고 "웹 앱"으로 배포(액세스: 모든 사용자).
// 배포 URL을 form.js의 ENDPOINT에 넣는다.
const NOTIFY_EMAIL = ""; // 비우면 시트 소유자에게 보냄

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["접수시각", "이름", "연락처", "문의내용", "페이지"]);
  }
  sheet.appendRow([new Date(), data.name || "", data.phone || "", data.message || "", data.page || ""]);
  MailApp.sendEmail(
    NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(),
    "[새 상담 문의] " + (data.name || ""),
    "연락처: " + (data.phone || "") + "\n내용: " + (data.message || "")
  );
  return ContentService.createTextOutput("ok");
}
