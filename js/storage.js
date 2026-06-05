{
const KEY = "cybershield:norilsk:progress:v1";

const defaultState = {
  completed: 0,
  bestQuiz: 0,
  bestRedFlag: 0,
  checklistPercent: 0,
  achievements: [],
  modules: {},
};

function getState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...defaultState };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...defaultState, ...state }));
  } catch {
    window.CyberShield.notifications?.warning("Браузер не разрешил сохранить прогресс. Остальной функционал продолжит работать.");
  }
}

function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    window.CyberShield.notifications?.warning("Не удалось очистить прогресс в этом браузере.");
  }
}

function recordModule(module, payload = {}) {
  const state = getState();
  const firstTime = !state.modules[module];
  state.modules[module] = { ...(state.modules[module] || {}), ...payload, completedAt: new Date().toISOString() };

  if (firstTime) {
    state.completed += 1;
  }

  if (module === "quiz") {
    state.bestQuiz = Math.max(state.bestQuiz, payload.score || 0);
  }

  if (module === "redflags") {
    state.bestRedFlag = Math.max(state.bestRedFlag, payload.score || 0);
  }

  if (module === "checklist") {
    state.checklistPercent = payload.percent || state.checklistPercent;
  }

  saveState(state);
  return state;
}

function addAchievement(id) {
  const state = getState();
  if (!state.achievements.includes(id)) {
    state.achievements.push(id);
    saveState(state);
    return true;
  }
  return false;
}

function getStorageSchema() {
  return {
    key: KEY,
    value: {
      completed: "number: сколько интерактивных модулей завершено",
      bestQuiz: "number: лучший результат квиза из 20",
      bestRedFlag: "number: лучший результат игры Красный флаг",
      checklistPercent: "number: процент защищенности по чек-листу",
      achievements: "string[]: id открытых достижений",
      modules: "object: результаты отдельных модулей",
    },
  };
}

window.CyberShield = window.CyberShield || {};
window.CyberShield.storage = {
  getState,
  saveState,
  resetState,
  recordModule,
  addAchievement,
  getStorageSchema,
};

}
