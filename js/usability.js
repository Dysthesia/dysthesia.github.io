/* Back to top addition for the CommunityPro portfolio customization.
 * Original template: https://github.com/CommunityPro/portfolio-html
 * No libraries needed. Load once with defer, alongside your existing scripts.
 */
(() => {
  "use strict";

  function initializeBackToTop() {
    const control = document.querySelector("[data-back-to-top]");
    if (!control || control.dataset.backToTopReady === "true") return;
    control.dataset.backToTopReady = "true"; // Prevent duplicate listeners if loaded twice.

    const topTarget = document.getElementById("intro-title") || document.getElementById("hero");
    const showAfter = 400; // EDIT: pixels scrolled before the control appears.

    function focusTop() {
      if (!topTarget) return;
      // Headings need tabindex=-1 to receive focus without joining the Tab sequence.
      const addedTabindex = !topTarget.hasAttribute("tabindex");
      if (addedTabindex) topTarget.setAttribute("tabindex", "-1");
      topTarget.focus({ preventScroll: true }); // Scrolling is handled separately below.
      if (addedTabindex) {
        topTarget.addEventListener("blur", () => topTarget.removeAttribute("tabindex"), { once: true });
      }
    }

    function updateVisibility() {
      const nearTop = window.scrollY <= showAfter;
      // Move keyboard focus before hiding a control that currently has focus.
      if (nearTop && document.activeElement === control) focusTop();
      control.hidden = nearTop;
    }

    control.addEventListener("click", (event) => {
      event.preventDefault();
      focusTop(); // Keyboard users continue from the start of the page.
      const reduceMotion = typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "instant" : "smooth" });
    });
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("pageshow", updateVisibility); // Handles restored scroll positions.
    updateVisibility(); // Correct initial state even after reloading halfway down the page.
  }

  // Works both with defer and if you later move this script into <head>.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeBackToTop, { once: true });
  } else {
    initializeBackToTop();
  }
})();
