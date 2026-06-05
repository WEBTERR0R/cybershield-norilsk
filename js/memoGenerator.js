{
const { memoTemplates } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

const labels = {
  parents: "для родителей",
  seniors: "для пенсионеров",
  teens: "для подростков",
  students: "для студентов",
};

function initMemoGenerator() {
  const root = document.querySelector("#memo-root");
  if (!root) return;

  function render(type = "parents") {
    const items = memoTemplates[type];
    root.innerHTML = `
      <div class="memo-buttons">
        ${Object.entries(labels).map(([key, label]) => `<button class="${key === type ? "is-active" : ""}" type="button" data-memo="${key}">${label}</button>`).join("")}
      </div>
      <article class="memo-card">
        <h4>Памятка ${labels[type]}</h4>
        <ol>
          ${items.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </article>
    `;
    root.querySelectorAll("[data-memo]").forEach((button) => {
      button.addEventListener("click", () => {
        recordModule("memo", { type: button.dataset.memo });
        evaluateAchievements((achievement) => showToast(achievement.title));
        renderProgress();
        render(button.dataset.memo);
      });
    });
  }

  render();
}

window.CyberShield.memoGenerator = { initMemoGenerator };

}
