const caseNav = document.querySelector(".case-duneolas .case-nav");
const overviewLink = caseNav.querySelector('a[href="#overview"]');
const studyButtons = [...caseNav.querySelectorAll(".case-study-lock")];
const passwordDialog = document.querySelector(".case-password");
const passwordTitle = document.getElementById("case-password-title");

function openStudy(button) {
  if (passwordDialog.open) return;
  endObserver.disconnect();
  overviewLink.removeAttribute("aria-current");
  button.setAttribute("aria-current", "true");
  passwordTitle.textContent = button.querySelector(".case-study-name").textContent;
  passwordDialog.showModal();
}

studyButtons.forEach(button => button.addEventListener("click", () => openStudy(button)));

passwordDialog.addEventListener("close", () => {
  studyButtons.forEach(button => button.removeAttribute("aria-current"));
  overviewLink.setAttribute("aria-current", "true");
});

const endObserver = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) openStudy(studyButtons[0]);
}, { rootMargin: "0px 0px -25% 0px" });
endObserver.observe(document.querySelector(".case-overview-end"));
