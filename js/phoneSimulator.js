{
const { phoneScenarios } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function initPhoneSimulator() {
  const root = document.querySelector("#phone-root");
  const next = document.querySelector("#phone-next");
  if (!root || !next) return;
  let index = 0;

  function render() {
    const scenario = phoneScenarios[index % phoneScenarios.length];
    root.innerHTML = `
      <div class="phone-frame">
        <div class="phone-screen">
          <span class="incoming-call">Входящий звонок</span>
          <h4>Неизвестный номер</h4>
          <p>${scenario.call}</p>
        </div>
        <div class="answer-grid">
          ${scenario.options.map((option, optionIndex) => `<button type="button" data-phone-answer="${optionIndex}">${option}</button>`).join("")}
        </div>
        <div class="module-feedback" id="phone-feedback"></div>
      </div>
    `;
    root.querySelectorAll("[data-phone-answer]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = Number(button.dataset.phoneAnswer);
        const safe = selected === scenario.safe;
        recordModule("phone", { safe });
        evaluateAchievements((achievement) => showToast(achievement.title));
        renderProgress();
        root.querySelector("#phone-feedback").innerHTML = `
          <div class="result-card ${safe ? "is-good" : "is-bad"}">
            <h4>${safe ? "Безопасный выбор" : "Опасный выбор"}</h4>
            <p><b>Заметные признаки:</b> ${scenario.flags.join(", ")}.</p>
            <p>${safe ? "Вы не дали мошеннику управлять ситуацией." : "В такой ситуации лучше прекратить разговор и проверить информацию самостоятельно."}</p>
          </div>
        `;
      });
    });
  }

  next.addEventListener("click", () => {
    index += 1;
    render();
  });
  render();
}

window.CyberShield.phoneSimulator = { initPhoneSimulator };

}
