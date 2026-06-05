{
const { phishingSites } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function initPhishingTrainer() {
  const root = document.querySelector("#phishing-root");
  const next = document.querySelector("#phishing-next");
  if (!root || !next) return;
  let index = 0;
  let score = 0;

  function render() {
    const [url] = phishingSites[index % phishingSites.length];
    root.innerHTML = `
      <div class="site-card">
        <span>Адрес сайта</span>
        <strong>${url}</strong>
      </div>
      <div class="answer-grid two-actions">
        <button type="button" data-phishing="fake">Подделка</button>
        <button type="button" data-phishing="safe">Официальный</button>
      </div>
      <div class="module-feedback" id="phishing-feedback"></div>
    `;
    root.querySelectorAll("[data-phishing]").forEach((button) => {
      button.addEventListener("click", () => {
        const [, isFake, explain] = phishingSites[index % phishingSites.length];
        const correct = (button.dataset.phishing === "fake") === isFake;
        if (correct) score += 1;
        recordModule("phishing", { score });
        evaluateAchievements((achievement) => showToast(achievement.title));
        renderProgress();
        root.querySelector("#phishing-feedback").innerHTML = `
          <div class="result-card ${correct ? "is-good" : "is-bad"}">
            <h4>${correct ? "Правильно" : "Неверно"}</h4>
            <p>${explain}</p>
            <p>Текущий счет: ${score}</p>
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

window.CyberShield.phishingTrainer = { initPhishingTrainer };

}
