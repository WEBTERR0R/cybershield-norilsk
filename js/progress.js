{
const { achievements, getAchievementTitle } = window.CyberShield.achievements;
const { getState, resetState } = window.CyberShield.storage;

function initTabs() {
  const tabs = document.querySelectorAll(".training-tab");
  const panels = document.querySelectorAll(".training-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.moduleTarget;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        const active = panel.id === `module-${target}`;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    });

    tab.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const current = [...tabs].indexOf(tab);
      const next = event.key === "ArrowRight" ? (current + 1) % tabs.length : (current - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });
}

function renderProgress() {
  const state = getState();
  const metrics = document.querySelector("#progress-metrics");
  const list = document.querySelector("#achievement-list");
  if (!metrics || !list) return;

  const level = state.bestQuiz >= 18 ? "КиберЗащитник" : state.bestQuiz >= 15 ? "Эксперт" : state.bestQuiz >= 10 ? "Уверенный уровень" : "Начальный уровень";

  metrics.innerHTML = `
    <div><strong>${state.completed}</strong><span>модулей пройдено</span></div>
    <div><strong>${state.bestQuiz}/20</strong><span>лучший квиз</span></div>
    <div><strong>${state.checklistPercent}%</strong><span>защищенность</span></div>
    <div class="progress-level"><strong>${level}</strong><span>уровень знаний</span></div>
  `;

  list.innerHTML = achievements
    .map((achievement) => {
      const unlocked = state.achievements.includes(achievement.id);
      return `<span class="${unlocked ? "is-unlocked" : ""}">🏆 ${getAchievementTitle(achievement.id)}</span>`;
    })
    .join("");
}

function initProgressReset() {
  document.querySelector("#reset-progress")?.addEventListener("click", () => {
    resetState();
    renderProgress();
    window.CyberShield.notifications?.info("Личный прогресс очищен.");
  });
}

window.CyberShield.progress = {
  initTabs,
  renderProgress,
  initProgressReset,
};

}
