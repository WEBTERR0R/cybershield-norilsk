{
const { redFlagMessages } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function tokenize(text, flags) {
  return text.split(/(\s+)/).map((part) => {
    const clean = part.replace(/[,.]/g, "").toLowerCase();
    const dangerous = flags.some((flag) => flag.toLowerCase().includes(clean) && clean.length > 3);
    return { part, dangerous };
  });
}

function initRedFlagGame() {
  const root = document.querySelector("#redflag-root");
  const next = document.querySelector("#redflag-next");
  if (!root || !next) return;
  let index = 0;
  let score = 0;

  function render() {
    const item = redFlagMessages[index % redFlagMessages.length];
    const tokens = tokenize(item.text, item.flags);
    root.innerHTML = `
      <div class="redflag-message">
        ${tokens.map((token, tokenIndex) => token.part.trim() ? `<button type="button" data-token="${tokenIndex}" data-danger="${token.dangerous}">${token.part}</button>` : token.part).join("")}
      </div>
      <button class="button button-primary" type="button" id="redflag-check">Проверить</button>
      <div class="module-feedback" id="redflag-feedback"></div>
    `;
    const selected = new Set();
    root.querySelectorAll("[data-token]").forEach((button) => {
      button.addEventListener("click", () => {
        button.classList.toggle("is-selected");
        selected.has(button.dataset.token) ? selected.delete(button.dataset.token) : selected.add(button.dataset.token);
      });
    });
    root.querySelector("#redflag-check").addEventListener("click", () => {
      const dangerButtons = [...root.querySelectorAll("[data-danger='true']")];
      const correctSelected = dangerButtons.filter((button) => selected.has(button.dataset.token)).length;
      const wrongSelected = [...root.querySelectorAll("[data-token]")].filter((button) => selected.has(button.dataset.token) && button.dataset.danger !== "true").length;
      const gained = Math.max(0, correctSelected - wrongSelected);
      score += gained;
      recordModule("redflags", { score });
      evaluateAchievements((achievement) => showToast(achievement.title));
      renderProgress();
      root.querySelector("#redflag-feedback").innerHTML = `
        <div class="result-card ${gained > 0 ? "is-good" : "is-bad"}">
          <h4>Найдено признаков: ${correctSelected} из ${dangerButtons.length}</h4>
          <p><b>Опасные признаки:</b> ${item.flags.join(", ")}.</p>
          <p>Очки: ${score}</p>
        </div>
      `;
    });
  }

  next.addEventListener("click", () => {
    index += 1;
    render();
  });
  render();
}

window.CyberShield.redFlagGame = { initRedFlagGame };

}
