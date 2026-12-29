(() => {
  "use strict";
  const key = "nest.privacy.v1";
  const marker = "nest-india-transition";
  let temporary = null;
  let expiryTimer;

  function readChoice() {
    try {
      const choice = temporary || JSON.parse(localStorage.getItem(key));
      if (typeof choice?.motion === "boolean" && Number.isFinite(choice.expires) &&
          choice.expires > Date.now()) return choice;
      if (choice) localStorage.removeItem(key);
      temporary = null;
    } catch { /* Storage may be blocked. Optional storage stays off. */ }
    return null;
  }

  window.NestPrivacy = { allowsTransition: () => readChoice()?.motion === true };

  const ui = document.createElement("div");
  ui.id = "nest-privacy";
  ui.innerHTML = `
    <section class="np-banner" aria-labelledby="np-title" hidden>
      <svg width="36" height="40" viewBox="0 0 36 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M18 2 33 8v10q0 12-15 20Q3 30 3 18V8Z"/><path d="m11 19 5 5 9-10"/>
      </svg>
      <div>
        <h2 id="np-title">Your privacy choices</h2>
        <p>We use essential browser storage for site features. May we also store a short-lived timestamp to animate the transition to our home page?</p>
        <div class="np-links"><a href="cookies.html">Cookie Policy</a><a href="privacy.html">Privacy Notice</a></div>
      </div>
      <div class="np-actions">
        <button type="button" data-choice="no">Reject All</button>
        <button type="button" data-settings aria-haspopup="dialog">Customise</button>
        <button type="button" data-choice="yes">Accept All</button>
      </div>
    </section>
    <dialog aria-labelledby="np-heading" aria-describedby="np-description">
      <button type="button" class="np-close" aria-label="Close cookie settings" autofocus>&times;</button>
      <h2 id="np-heading">Cookie settings</h2>
      <p id="np-description">Choose what NEST India can store in this browser. You can change your choice at any time.</p>
      <div class="np-group">
        <strong>Essential storage</strong><span>Always active</span>
        <p>Remembers your privacy choice for six months and carries a demo request to the contact form when you ask to review it.</p>
      </div>
      <div class="np-group">
        <label for="np-motion">Functional preferences</label>
        <input id="np-motion" type="checkbox" role="switch" aria-describedby="np-detail">
        <p id="np-detail">Allow a timestamp in this tab to continue the welcome animation on the home page. Reduced motion settings take priority.</p>
      </div>
      <p>We use no analytics or advertising trackers. <a href="cookies.html">Cookie Policy</a></p>
      <div class="np-actions">
        <button type="button" data-choice="no">Reject All</button>
        <button type="button" data-choice="yes">Accept All</button>
        <button type="button" data-choice="save">Save Preferences</button>
      </div>
    </dialog>
    <div class="np-status" role="status"></div>`;
  document.body.append(ui);
  const banner = ui.querySelector("section");
  const dialog = ui.querySelector("dialog");
  const motion = ui.querySelector("input");
  const status = ui.querySelector('[role="status"]');
  const entry = document.body.classList.contains("entry");
  if (entry) {
    ui.insertAdjacentHTML("beforeend", '<button class="np-entry" type="button" data-settings aria-haspopup="dialog">Cookie Settings</button>');
  }

  function refresh() {
    const choice = readChoice();
    banner.hidden = !!choice;
    if (entry) ui.querySelector(".np-entry").hidden = !choice;
    if (!choice?.motion) {
      try { sessionStorage.removeItem(marker); } catch {}
    }
    clearTimeout(expiryTimer);
    // Browser timeouts cannot span six months. Recheck at most once a day.
    if (choice) expiryTimer = setTimeout(refresh, Math.min(86400000, choice.expires - Date.now()));
  }

  function save(enabled) {
    const expires = new Date();
    expires.setMonth(expires.getMonth() + 6);
    const choice = { motion: enabled, expires: expires.getTime() };
    try {
      localStorage.setItem(key, JSON.stringify(choice));
      temporary = null;
    } catch {
      temporary = choice;
    }
    dialog.close();
    refresh();
    status.textContent = temporary
      ? "Browser storage is blocked. Your choice applies to this page only."
      : "Cookie preferences saved.";
    setTimeout(() => { status.textContent = ""; }, 3500);
  }

  document.addEventListener("click", event => {
    if (event.target.closest("[data-cookie-settings], #nest-privacy [data-settings]")) {
      motion.checked = window.NestPrivacy.allowsTransition();
      dialog.showModal();
    }
  });
  ui.querySelector(".np-close").onclick = () => dialog.close();
  for (const button of ui.querySelectorAll("[data-choice]")) {
    button.onclick = () => save(button.dataset.choice === "save" ? motion.checked : button.dataset.choice === "yes");
  }
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      temporary = null;
      dialog.close();
      refresh();
    }
  });
  window.addEventListener("pageshow", refresh);
  refresh();
})();
