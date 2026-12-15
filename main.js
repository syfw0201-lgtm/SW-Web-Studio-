const installBtn = document.getElementById("installAppBtn");
const footerInstallBtn = document.getElementById("footerInstallBtn");
const iosHelp = document.getElementById("iosHelp");
const toast = document.getElementById("toast");
let deferredPrompt = null;

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}
function showInstallButtons() {
  if (isStandalone) return;
  installBtn.hidden = false;
  footerInstallBtn.hidden = false;
}
function hideInstallButtons() {
  installBtn.hidden = true;
  footerInstallBtn.hidden = true;
}
async function installApp() {
  if (isStandalone) {
    showToast(document.documentElement.lang === "ar" ? "التطبيق مثبت بالفعل." : "App is already installed.");
    return;
  }
  if (isIOS) {
    iosHelp.hidden = false;
    return;
  }
  if (!deferredPrompt) {
    showToast(document.documentElement.lang === "ar"
      ? "لو لم يظهر خيار التثبيت، افتح الموقع من Chrome ثم قائمة ⋮ واختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية."
      : "Open this site in Chrome, then use the menu and choose Install app or Add to Home screen.");
    return;
  }
  deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  deferredPrompt = null;
  if (choice && choice.outcome === "accepted") hideInstallButtons();
}
installBtn.addEventListener("click", installApp);
footerInstallBtn.addEventListener("click", installApp);
document.getElementById("closeHelp").addEventListener("click", () => iosHelp.hidden = true);
document.getElementById("doneHelp").addEventListener("click", () => iosHelp.hidden = true);
iosHelp.addEventListener("click", e => { if (e.target === iosHelp) iosHelp.hidden = true; });

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  showInstallButtons();
});
window.addEventListener("appinstalled", () => {
  hideInstallButtons();
  showToast(document.documentElement.lang === "ar" ? "تم تثبيت SW Web Studio." : "SW Web Studio installed.");
});
if (!isStandalone && isIOS) showInstallButtons();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

let currentLang = "ar";
document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.innerHTML = el.dataset[currentLang];
  });
  document.getElementById("langToggle").textContent = currentLang === "ar" ? "EN" : "AR";
  installBtn.textContent = currentLang === "ar" ? "تثبيت التطبيق" : "Install app";
  footerInstallBtn.querySelector("span").textContent = currentLang === "ar" ? "تثبيت التطبيق" : "Install app";
});
document.getElementById("year").textContent = new Date().getFullYear();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("Service worker registration failed:", error);
    });
  });
}
