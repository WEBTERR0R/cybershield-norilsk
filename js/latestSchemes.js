{
const { latestSchemes } = window.CyberShield.data;

function initLatestSchemes() {
  const root = document.querySelector("#schemes-root");
  if (!root) return;

  root.innerHTML = `
    <div class="latest-grid">
      ${latestSchemes.map((item) => `
        <article class="latest-card">
          <span>${item.tag}</span>
          <h4>${item.title}</h4>
          <p>${item.text}</p>
        </article>
      `).join("")}
    </div>
    <p class="data-note">Данные продублированы в <code>data/latest-schemes.json</code>, чтобы карточки было удобно обновлять.</p>
  `;
}

window.CyberShield.latestSchemes = { initLatestSchemes };

}
