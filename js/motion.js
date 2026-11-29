/*
 * Motion controller for the CommunityPro portfolio customization.
 * Original template: https://github.com/CommunityPro/portfolio-html
 * One controller owns background motion, identity entrances, and scroll reveals.
 */
(() => { // Private scope: menu/theme/project variables in script.js stay independent.
  "use strict";

  function initializeMotion() {
    const root = document.documentElement;
    if (!root || root.dataset.portfolioMotionReady === "true") return;
    root.dataset.portfolioMotionReady = "true"; // Prevent duplicate listeners if a script is included twice.

    const button = document.querySelector("[data-motion-toggle]");
    const logo = document.getElementById("logo");
    const name = document.getElementById("intro-title") || document.querySelector(".header-container h1");
    logo?.classList.add("motion-logo"); // Keep these hooks even when their original classes were omitted.
    name?.classList.add("motion-name");

    let preference = null;
    try {
      if (typeof window.matchMedia === "function") preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    } catch { /* A blocked preference API must not stop the rest of the page. */ }
    let userPaused = false;
    let revealObserver = null;
    const revealed = new WeakSet(); // Each component gets at most one scroll entrance.
    const revealTargets = [...document.querySelectorAll(`
      .header-container > .profile-image,
      .header-container > .content-text,
      .header-container > .btn,
      #projects > .content-text,
      .project .card,
      .portfolio-section > .content-text,
      .portfolio-panel,
      #footer .container
    `)]; // Animate individual hero components, not the parent of the already-animated name.

    function updateReveals(reduced) {
      if (reduced) {
        revealObserver?.disconnect();
        revealObserver = null;
        revealTargets.forEach(element => element.classList.remove("motion-enter"));
        return; // All content stays visible, without any hidden initial state.
      }
      if (revealObserver || typeof window.IntersectionObserver !== "function") return;
      revealObserver = new window.IntersectionObserver((entries, observer) => {
        if (preference?.matches) return;
        entries.forEach(entry => {
          if (!entry.isIntersecting || revealed.has(entry.target)) return;
          const element = entry.target;
          revealed.add(element);
          observer.unobserve(element);
          element.addEventListener("animationend", () => element.classList.remove("motion-enter"), { once: true });
          element.classList.add("motion-enter");
        });
      }, { threshold: 0.08 });
      revealTargets.forEach(element => { if (!revealed.has(element)) revealObserver.observe(element); });
    }

    function updateMotion() {
      const reduced = Boolean(preference?.matches);
      const visible = !document.hidden;
      const running = !userPaused && !reduced && visible;
      root.style.setProperty("--math-play-state", running ? "running" : "paused"); // Shared by BOTH the grid and symbols.
      root.style.setProperty("--intro-play-state", !reduced && visible ? "running" : "paused"); // Save the one-time entrance until the tab is visible.
      root.dataset.motionState = reduced ? "reduced" : userPaused ? "paused" : visible ? "running" : "background";
      if (button) {
        button.hidden = false; // Explain reduced motion instead of silently hiding the only control.
        button.disabled = reduced;
        button.textContent = reduced ? "Reduced motion enabled" : "Pause background motion";
        button.setAttribute("aria-pressed", String(userPaused)); // Pressed means the visitor enabled pause.
        button.title = reduced ? "Your device requests reduced motion." : userPaused ? "Click to resume the grid and symbols." : "Pause the grid and symbols together.";
      }
      updateReveals(reduced);
    }

    updateMotion(); // Set visibility/preference state before starting the CSS entrances.
    const beginIntro = () => root.classList.add("motion-controller-ready");
    if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(beginIntro);
    else beginIntro(); // Without animation-frame support, still leave the identity readable.

    button?.addEventListener("click", () => {
      if (preference?.matches) return;
      userPaused = !userPaused;
      updateMotion();
    });
    document.addEventListener("visibilitychange", updateMotion);
    window.addEventListener("pageshow", updateMotion);
    if (typeof preference?.addEventListener === "function") preference.addEventListener("change", updateMotion);
    else if (typeof preference?.addListener === "function") preference.addListener(updateMotion);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeMotion, { once: true });
  else initializeMotion(); // Works with defer, a head script, or end-of-body loading.
})();
