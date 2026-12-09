// 상담폼 → 구글시트. ENDPOINT에 Apps Script 웹앱 URL을 넣으면 실제 저장, 비어 있으면 데모 모드.
const ENDPOINT = "";

document.querySelectorAll("form[data-lead]").forEach((form) => {
  const msg = form.querySelector("[data-msg]");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    data.page = location.pathname;
    try {
      if (ENDPOINT) {
        // Apps Script는 CORS 헤더를 안 주므로 no-cors. 응답은 못 읽지만 저장은 됨.
        await fetch(ENDPOINT, { method: "POST", mode: "no-cors", body: JSON.stringify(data) });
        msg.textContent = "접수됐습니다. 영업일 기준 하루 안에 연락드릴게요.";
      } else {
        msg.textContent = "데모 모드: 실제 납품 시 이 내용이 구글시트에 저장되고 담당자에게 메일이 갑니다.";
      }
      form.reset();
    } catch {
      msg.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";
    } finally {
      btn.disabled = false;
    }
  });
});
