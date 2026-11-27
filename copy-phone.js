const phoneButton = document.querySelector(".copy-phone");
const copyNotice = document.querySelector(".copy-notice");
let copyNoticeTimer;

phoneButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(phoneButton.textContent.trim());
    copyNotice.textContent = "복사되었습니다.";
  } catch {
    copyNotice.textContent = "복사하지 못했습니다.";
  }

  clearTimeout(copyNoticeTimer);
  copyNotice.classList.add("is-visible");
  copyNoticeTimer = setTimeout(() => copyNotice.classList.remove("is-visible"), 1800);
});
