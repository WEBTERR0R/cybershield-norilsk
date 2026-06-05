{
const { quizQuestions } = window.CyberShield.data;
const { evaluateAchievements, showToast } = window.CyberShield.achievements;
const { renderProgress } = window.CyberShield.progress;
const { recordModule } = window.CyberShield.storage;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function resultText(score) {
  if (score <= 5) return "Стоит внимательнее изучить материалы сайта";
  if (score <= 10) return "Вы знаете основные схемы мошенников";
  if (score <= 15) return "Отличный результат";
  return "Вы настоящий киберзащитник";
}

function initQuiz() {
  const root = document.querySelector("#quiz-root");
  const start = document.querySelector("#quiz-start");
  if (!root || !start) return;

  let questions = [];
  let index = 0;
  let score = 0;

  function renderQuestion() {
    const question = questions[index];
    const progress = Math.round((index / questions.length) * 100);
    root.innerHTML = `
      <div class="training-progress"><span style="width:${progress}%"></span></div>
      <div class="question-card">
        <span class="question-topic">${question.topic}</span>
        <h4>${index + 1}. ${question.text}</h4>
        <div class="answer-grid">
          ${question.options.map((option, optionIndex) => `<button type="button" data-answer="${optionIndex}">${option}</button>`).join("")}
        </div>
      </div>
    `;

    root.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = Number(button.dataset.answer);
        const correct = selected === question.answer;
        if (correct) score += 1;
        root.innerHTML = `
          <div class="result-card ${correct ? "is-good" : "is-bad"}">
            <h4>${correct ? "Верно" : "Есть риск ошибки"}</h4>
            <p>${question.explain}</p>
            <button class="button button-primary" type="button" id="quiz-continue">${index + 1 === questions.length ? "Показать результат" : "Следующий вопрос"}</button>
          </div>
        `;
        root.querySelector("#quiz-continue").addEventListener("click", () => {
          index += 1;
          if (index >= questions.length) {
            finish();
          } else {
            renderQuestion();
          }
        });
      });
    });
  }

  function finish() {
    recordModule("quiz", { score, total: questions.length });
    evaluateAchievements((achievement) => showToast(achievement.title));
    renderProgress();
    root.innerHTML = `
      <div class="result-card is-final">
        <span class="final-score">${score}/${questions.length}</span>
        <h4>${resultText(score)}</h4>
        <p>Лучший результат сохранен в личном прогрессе. Можно пройти квиз заново: порядок вопросов снова изменится.</p>
        <button class="button button-primary" type="button" id="quiz-restart">Пройти еще раз</button>
      </div>
    `;
    root.querySelector("#quiz-restart").addEventListener("click", startQuiz);
  }

  function startQuiz() {
    questions = shuffle(quizQuestions).slice(0, 20);
    index = 0;
    score = 0;
    renderQuestion();
  }

  start.addEventListener("click", startQuiz);
  startQuiz();
}

window.CyberShield.quiz = { initQuiz };

}
