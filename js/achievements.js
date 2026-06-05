{
const { addAchievement, getState } = window.CyberShield.storage;

const achievements = [
  { id: "rookie", title: "Новичок", condition: (state) => state.completed >= 1 },
  { id: "attentive", title: "Внимательный пользователь", condition: (state) => state.bestQuiz >= 10 || state.bestRedFlag >= 10 },
  { id: "expert", title: "Эксперт по безопасности", condition: (state) => state.bestQuiz >= 15 },
  { id: "defender", title: "КиберЗащитник", condition: (state) => state.bestQuiz >= 18 && state.checklistPercent >= 75 },
];

function evaluateAchievements(onUnlock) {
  const state = getState();
  achievements.forEach((achievement) => {
    if (achievement.condition(state) && addAchievement(achievement.id)) {
      onUnlock?.(achievement);
    }
  });
}

function getAchievementTitle(id) {
  return achievements.find((achievement) => achievement.id === id)?.title || id;
}

function showToast(message) {
  window.CyberShield.notifications?.success(message, "🏆 Достижение");
}

window.CyberShield.achievements = {
  achievements,
  evaluateAchievements,
  getAchievementTitle,
  showToast,
};

}
