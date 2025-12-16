import { toastWrap } from "./dom.js";

export function toast({ title = "Info", message = "", type = "info", timeout = 2800 } = {}) {
  if (!toastWrap) return;

  const el = document.createElement("div");
  el.className = `toast toast--${type}`;

  el.innerHTML = `
    <div class="toast__top">
      <div class="toast__title">${title}</div>
      <button class="toast__close" type="button" aria-label="Close">×</button>
    </div>
    <div class="toast__msg">${message}</div>
  `;

  const remove = () => {
    el.style.animation = "toast-out .18s ease forwards";
    el.addEventListener("animationend", () => el.remove(), { once: true });
  };

  el.querySelector(".toast__close")?.addEventListener("click", remove);
  toastWrap.appendChild(el);

  if (timeout) setTimeout(remove, timeout);
}
