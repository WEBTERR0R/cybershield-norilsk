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
  `;
}

window.CyberShield.latestSchemes = { initLatestSchemes };

}
