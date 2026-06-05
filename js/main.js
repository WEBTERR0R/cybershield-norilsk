{
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const preloader = document.querySelector("#preloader");
const offlineBanner = document.querySelector("#offline-banner");
const printSeniorMemo = document.querySelector("#print-senior-memo");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Открыть меню");
    }
  });
}

const revealItems = document.querySelectorAll(
  ".section-heading, .info-card, .fraud-type-card, .golden-card, .topic-block, .info-panel, .resource-card, .step-card, .notice, .scenario-flow, .senior-banner, .senior-rule, .threat-node, .scam-stage, .counter-card, .knowledge-card",
);

revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
  preloader?.classList.add("is-hidden");
});

function updateOfflineStatus() {
  offlineBanner?.classList.toggle("is-visible", !navigator.onLine);
  if (!navigator.onLine) {
    window.CyberShield.notifications?.info("Сайт работает в автономном режиме", "Offline");
  }
}

window.addEventListener("online", updateOfflineStatus);
window.addEventListener("offline", updateOfflineStatus);
updateOfflineStatus();

printSeniorMemo?.addEventListener("click", () => {
  window.CyberShield.notifications?.info("Откроется окно печати. Распечатайте памятку для близких.");
  window.print();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      window.CyberShield.notifications?.warning("PWA-кэш не зарегистрирован в этом окружении.");
    });
  });
}

const counters = document.querySelectorAll("[data-counter]");

function animateCounter(counter) {
  const target = Number(counter.dataset.counter || 0);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = String(Math.round(target * eased));

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

const app = window.CyberShield;

app.progress.initTabs();
app.progress.initProgressReset();
app.progress.renderProgress();
app.quiz.initQuiz();
app.phoneSimulator.initPhoneSimulator();
app.chatSimulator.initChatSimulator();
app.phishingTrainer.initPhishingTrainer();
app.redFlagGame.initRedFlagGame();
app.checklist.initChecklist();
app.memoGenerator.initMemoGenerator();
app.latestSchemes.initLatestSchemes();

if (counters.length) {
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.55 },
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}

}
