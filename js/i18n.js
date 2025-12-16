import { dict } from "./i18n-dict.js";
import { toast } from "./toast.js";
import { getLang } from "./helpers.js";
import { langButtons } from "./dom.js";

export function applyLang(lang, { silent = false } = {}) {
  const t = dict[lang] || dict.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.setAttribute("placeholder", t[key]);
  });

  document.documentElement.lang = lang === "ua" ? "uk" : lang;

  langButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  localStorage.setItem("shemax_lang", lang);

  if (!silent) {
    toast({
      title: t.toast_lang_title,
      message: t.toast_lang_msg,
      type: "info",
      timeout: 1600,
    });
  }
}

export function initLang() {
  applyLang(getLang(), { silent: true });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
}
