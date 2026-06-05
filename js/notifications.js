{
function notify(type, title, message) {
  const region = document.querySelector("#notification-region");
  if (!region) return;
  const note = document.createElement("div");
  note.className = `app-notification app-notification-${type}`;
  note.setAttribute("role", type === "error" ? "alert" : "status");
  note.innerHTML = `
    <strong>${title}</strong>
    <span>${message}</span>
    <button type="button" aria-label="Закрыть уведомление">×</button>
  `;
  note.querySelector("button").addEventListener("click", () => note.remove());
  region.append(note);
  requestAnimationFrame(() => note.classList.add("is-visible"));
  setTimeout(() => {
    note.classList.remove("is-visible");
    setTimeout(() => note.remove(), 250);
  }, 3800);
}

window.CyberShield = window.CyberShield || {};
window.CyberShield.notifications = {
  success: (message, title = "Успех") => notify("success", title, message),
  info: (message, title = "Информация") => notify("info", title, message),
  warning: (message, title = "Предупреждение") => notify("warning", title, message),
  error: (message, title = "Ошибка") => notify("error", title, message),
};
}
