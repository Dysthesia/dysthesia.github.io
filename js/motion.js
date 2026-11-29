/*
 * Motion controller for the CommunityPro portfolio customization.
 * https://github.com/CommunityPro/portfolio-html
 * CSS performs the animation; JavaScript only handles pause/resume and preferences.
 */
(() => { // Private scope avoids collisions with script.js or your earlier scroll-reveal code.
  "use strict";
  const root = document.documentElement; // Store the CSS animation state on <html>.
  const button = document.querySelector("[data-motion-toggle]");
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userPaused = false; // This control affects the moving mathematics only.

  function updateMotion() {
    const reduced = preference.matches; // Re-read because the visitor can change the OS setting.
    const running = !userPaused && !reduced && !document.hidden;
    root.style.setProperty("--math-play-state", running ? "running" : "paused");
    if (!button) return; // Background still follows OS preferences if the control is omitted.
    button.hidden = reduced; // The OS has already requested static decoration; no redundant control is needed.
    button.setAttribute("aria-pressed", String(userPaused)); // Fixed label: pressed means pause is enabled.
  }

  if (button) {
    button.addEventListener("click", () => {
      userPaused = !userPaused;
      updateMotion();
    });
  }
  document.addEventListener("visibilitychange", updateMotion); // Pause continuous animation in an inactive tab.
  preference.addEventListener("change", updateMotion); // Respect preference changes without a reload.
  updateMotion(); // Start only after the controller is ready; no animation loop or library is needed.
})();
