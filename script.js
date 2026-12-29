const BRI_CONFIG = {
  accountNumber: "0274_0101_2263_538",
  accountHolder: "A.N. SKOLASTIKA_MAYA_NIO",
};

const surveySection = document.getElementById("step-survey");
const greetingSection = document.getElementById("step-greeting");
const revealSection = document.getElementById("step-reveal");

const surveyForm = document.getElementById("survey-form");
const nameInput = document.getElementById("respondent-name");
const nameField = nameInput.closest(".field");

const greetingTitle = document.getElementById("greeting-title");
const openGiftBtn = document.getElementById("open-gift-btn");

const giftPopup = document.getElementById("gift-popup");
const popupDear = document.getElementById("popup-dear");

const accountNumberEl = document.getElementById("account-number");
const accountHolderEl = document.getElementById("account-holder");
const copyBtn = document.getElementById("copy-btn");
const copyStatusEl = document.getElementById("copy-status");
const backBtn = document.getElementById("back-btn");

let currentName = "";

accountNumberEl.textContent = BRI_CONFIG.accountNumber;
accountHolderEl.textContent = BRI_CONFIG.accountHolder;

function switchScreen(fromEl, toEl) {
  fromEl.classList.remove("is-active");
  fromEl.classList.add("is-hidden");

  toEl.classList.remove("is-hidden");
  toEl.classList.add("is-active");

  window.scrollTo({ top: 0, behavior: "instant" });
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
  if (nameInput.value.trim()) nameField.classList.remove("has-error");
});

openGiftBtn.addEventListener("click", () => {
  popupDear.textContent = `Dear ${currentName}`;
  copyStatusEl.textContent = "";

  switchScreen(greetingSection, revealSection);

  giftPopup.classList.remove("is-popping");
  void giftPopup.offsetWidth;
  giftPopup.classList.add("is-popping");
});

copyBtn.addEventListener("click", async () => {
  const rawNumber = BRI_CONFIG.accountNumber.replaceAll("_", "").trim();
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
  giftPopup.classList.remove("is-popping");

  document.body.classList.remove("mode-festive");
  document.body.classList.add("mode-survey");

  switchScreen(revealSection, surveySection);
});
["./assets/karakter-natal.png", "./assets/kado-tertutup.png", "./assets/kado-terbuka.png"].forEach((src) => {
  const img = new Image();
  img.src = src;
  if (img.decode) img.decode().catch(() => {});
});
