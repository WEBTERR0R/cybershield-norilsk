{
const { checklistItems } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function initChecklist() {
  const root = document.querySelector("#checklist-root");
  if (!root) return;
  const checkedItems = new Set();

  function render() {
    const percent = Math.round((checkedItems.size / checklistItems.length) * 100);
    root.innerHTML = `
      <div class="security-score">
        <strong>${percent}%</strong>
        <span>уровень защищенности</span>
        <div class="training-progress"><span style="width:${percent}%"></span></div>
      </div>
      <div class="checklist-grid">
        ${checklistItems.map((item, index) => `
          <label class="interactive-check">
            <input type="checkbox" data-check="${index}" ${checkedItems.has(index) ? "checked" : ""} />
            <span>${item}</span>
          </label>
        `).join("")}
      </div>
    `;

    root.querySelectorAll("[data-check]").forEach((input) => {
      input.addEventListener("change", () => {
        const index = Number(input.dataset.check);
        input.checked ? checkedItems.add(index) : checkedItems.delete(index);
        const nextPercent = Math.round((checkedItems.size / checklistItems.length) * 100);
        recordModule("checklist", { percent: nextPercent });
        evaluateAchievements((achievement) => showToast(achievement.title));
        renderProgress();
        render();
      });
    });
  }

  render();
}

window.CyberShield.checklist = { initChecklist };

}
