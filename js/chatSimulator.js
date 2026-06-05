{
const { chatCases } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function initChatSimulator() {
  const root = document.querySelector("#chat-root");
  const next = document.querySelector("#chat-next");
  if (!root || !next) return;
  let index = 0;

  function render() {
    const item = chatCases[index % chatCases.length];
    root.innerHTML = `
      <div class="messenger-window">
        <div class="chat-top">${item.from}</div>
        <div class="chat-message">${item.text}</div>
      </div>
      <div class="answer-grid">
        ${item.actions.map((action, actionIndex) => `<button type="button" data-chat-answer="${actionIndex}">${action}</button>`).join("")}
      </div>
      <div class="module-feedback" id="chat-feedback"></div>
    `;
    root.querySelectorAll("[data-chat-answer]").forEach((button) => {
      button.addEventListener("click", () => {
        const safe = Number(button.dataset.chatAnswer) === item.safe;
        recordModule("chat", { safe });
        evaluateAchievements((achievement) => showToast(achievement.title));
        renderProgress();
        root.querySelector("#chat-feedback").innerHTML = `
          <div class="result-card ${safe ? "is-good" : "is-bad"}">
            <h4>${safe ? "Верная реакция" : "Рискованное действие"}</h4>
            <p>${item.explain}</p>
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

window.CyberShield.chatSimulator = { initChatSimulator };

}
