const loader = document.getElementById("loader");
const app = document.getElementById("app");
const progressBar = document.getElementById("progressBar");
const progressValue = document.getElementById("progressValue");
const loadingText = document.getElementById("loadingText");
const reloadButton = document.getElementById("reloadButton");
const progressRoot = document.querySelector(".progress");

const loadingSteps = [
  "Memuat data...",
  "Menghubungkan modul...",
  "Menyiapkan tampilan...",
  "Hampir selesai...",
];

let timerId;

function setProgress(value) {
  const progress = Math.min(value, 100);
  progressBar.style.width = `${progress}%`;
  progressValue.textContent = `${progress}%`;
  progressRoot.setAttribute("aria-valuenow", String(progress));
  loadingText.textContent = loadingSteps[Math.min(Math.floor(progress / 28), loadingSteps.length - 1)];
}

function showApp() {
  loader.classList.add("is-hidden");
  app.classList.add("is-ready");
  app.removeAttribute("aria-hidden");
}

function startLoading() {
  clearInterval(timerId);
  let progress = 0;

  loader.classList.remove("is-hidden");
  app.classList.remove("is-ready");
  app.setAttribute("aria-hidden", "true");
  setProgress(progress);

  timerId = setInterval(() => {
    const increment = progress < 75 ? Math.ceil(Math.random() * 10) : Math.ceil(Math.random() * 4);
    progress += increment;
    setProgress(progress);

    if (progress >= 100) {
      clearInterval(timerId);
      setTimeout(showApp, 450);
    }
  }, 170);
}

reloadButton.addEventListener("click", startLoading);
window.addEventListener("load", startLoading);
