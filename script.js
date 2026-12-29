
const BRI_CONFIG = {
  accountNumber: "0274-0101-2263-538",
  accountHolder: "A.N. SKOLASTIKA_MAYA_NIO",
};

const surveySection = document.getElementById("step-survey");
const greetingSection = document.getElementById("step-greeting");
const revealSection = document.getElementById("step-reveal");

const surveyForm = document.getElementById("survey-form");
const nameInput = document.getElementById("respondent-name");
const nameField = nameInput.closest(".field");

const greetingTitle = document.getElementById("greeting-title");
const modusText = document.getElementById("modus-text");
const openGiftBtn = document.getElementById("open-gift-btn");

const accountNumberEl = document.getElementById("account-number");
const accountHolderEl = document.getElementById("account-holder");
const copyBtn = document.getElementById("copy-btn");
const copyStatusEl = document.getElementById("copy-status");
const backBtn = document.getElementById("back-btn");

let currentName = "";

accountNumberEl.textContent = BRI_CONFIG.accountNumber;
accountHolderEl.textContent = BRI_CONFIG.accountHolder;

function switchScreen(fromEl, toEl, onAfterSwitch) {
  fromEl.classList.add("is-leaving");
  fromEl.classList.remove("is-active");

  window.setTimeout(() => {
    fromEl.classList.remove("is-leaving");
    toEl.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof onAfterSwitch === "function") onAfterSwitch();
  }, 340);
}

surveyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const trimmedName = nameInput.value.trim();

  if (!trimmedName) {
    nameField.classList.add("has-error");
    nameInput.focus();
    return;
  }

  nameField.classList.remove("has-error");
  currentName = trimmedName;
  greetingTitle.textContent = `Selamat Natal & Tahun Baru, ${currentName}!`;

  document.body.classList.remove("mode-survey");
  document.body.classList.add("mode-festive");

  switchScreen(surveySection, greetingSection);
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameField.classList.remove("has-error");
  }
});

openGiftBtn.addEventListener("click", () => {
  modusText.textContent = `dear ${currentName}, tulung lah adikmu yang cantik, imut dan lucuk ini, lagi butuh duwit🫰`;
  copyStatusEl.textContent = "";

  switchScreen(greetingSection, revealSection);
});

copyBtn.addEventListener("click", async () => {
  const rawNumber = BRI_CONFIG.accountNumber.replaceAll("-", "").trim();

  try {
    await navigator.clipboard.writeText(rawNumber);
    copyStatusEl.textContent = "Nomor rekening berhasil disalin!";
  } catch {
    copyStatusEl.textContent = "Gagal auto-copy, silakan blok & salin manual ya.";
  }
});

backBtn.addEventListener("click", () => {
  surveyForm.reset();
  currentName = "";
  copyStatusEl.textContent = "";

  document.body.classList.remove("mode-festive");
  document.body.classList.add("mode-survey");

  switchScreen(revealSection, surveySection);
});