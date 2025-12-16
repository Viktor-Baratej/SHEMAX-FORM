import { form, fields, progressFill, progressValue } from "./dom.js";
import { dict } from "./i18n-dict.js";
import { toast } from "./toast.js";
import { getLang } from "./helpers.js";

const STORAGE_KEY = "shemax_warranty_form_v1";

function getFilledCount() {
  return fields.filter((el) => String(el.value || "").trim().length > 0).length;
}

function updateProgress() {
  if (!fields.length) return;

  const total = fields.length;
  const filled = getFilledCount();
  const percent = Math.round((filled / total) * 100);

  if (progressFill) progressFill.style.width = `${percent}%`;
  if (progressValue) progressValue.textContent = `${percent}%`;
}

function saveForm() {
  if (!fields.length) return;

  const data = {};
  fields.forEach((el) => {
    data[el.dataset.field] = el.value;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadForm() {
  if (!fields.length) return;

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    fields.forEach((el) => {
      const key = el.dataset.field;
      if (data[key] !== undefined) el.value = data[key];
    });
  } catch {
    // ignore
  }
}

export function initAutoSaveAndProgress() {
  loadForm();
  updateProgress();

  fields.forEach((el) => {
    el.addEventListener("input", () => {
      saveForm();
      updateProgress();
    });
    el.addEventListener("change", () => {
      saveForm();
      updateProgress();
    });
  });

  if (form) {
    form.addEventListener("reset", () => {
      setTimeout(() => {
        localStorage.removeItem(STORAGE_KEY);
        updateProgress();

        const t = dict[getLang()] || dict.en;
        toast({
          title: `🧹 ${t.toast_cleared_title}`,
          message: t.toast_cleared_msg,
          type: "info",
          timeout: 1600,
        });
      }, 0);
    });
  }
}
