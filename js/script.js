/*
 * Original menu/theme features: CommunityPro/portfolio-html.
 * https://github.com/CommunityPro/portfolio-html — retain its credit and LICENSE.
 * The original selectors and .active menu classes are retained.
 * Changes: remove duplicate switchTheme, handle blocked storage, support keyboard
 * navigation and system themes, and add project-category filtering.
 */
(() => { // Run immediately inside a private scope instead of creating global variables.
  "use strict"; // Catch accidental assignments to undeclared variables.

  const root = document.documentElement; // The <html> element stores our theme state.
  const hamburger = document.querySelector(".hamburger"); // Original control, now a real button.
  const navMenu = document.querySelector(".nav-menu"); // Original navigation list.
  const mobileViewport = window.matchMedia("(max-width: 670px)"); // Match the source CSS breakpoint.

  function setMenu(open) {
    if (!hamburger || !navMenu) return; // Missing markup must not break other features.
    hamburger.classList.toggle("active", open); // Retain the original bar animation.
    navMenu.classList.toggle("active", open); // Retain the original drawer class.
    hamburger.setAttribute("aria-expanded", String(open)); // Announce expanded/collapsed state.
    hamburger.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navMenu.hidden = mobileViewport.matches && !open; // Off-screen links must not receive keyboard focus.
  }

  if (hamburger && navMenu) {
    root.classList.add("portfolio-js"); // Enable collapsed navigation only once JS can control it.
    hamburger.hidden = false;
    setMenu(false); // Desktop links stay visible; mobile starts closed.
    hamburger.addEventListener("click", () => setMenu(hamburger.getAttribute("aria-expanded") !== "true"));
    navMenu.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && hamburger.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        hamburger.focus(); // Return focus to the control that opened the menu.
      }
    });
    mobileViewport.addEventListener("change", () => setMenu(false)); // Recalculate visibility after a resize.
    document.addEventListener("click", event => {
      if (mobileViewport.matches && !event.target.closest(".navbar")) setMenu(false); // Close on an outside click.
    });
  }

  const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]'); // Original checkbox selector.
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let chosenTheme = null; // No explicit choice means follow the operating system.
  try {
    const saved = localStorage.getItem("theme"); // Keep the original storage key for returning visitors.
    if (saved === "light" || saved === "dark") chosenTheme = saved; // Ignore unsupported values.
  } catch { /* Storage can be blocked; the page should still work for this visit. */ }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme); // Retain the original CSS theme hook.
    if (toggleSwitch) toggleSwitch.checked = theme === "dark"; // Synchronize checkbox and page.
  }
  applyTheme(chosenTheme || (systemTheme.matches ? "dark" : "light"));
  if (toggleSwitch) {
    toggleSwitch.closest(".theme-switch").hidden = false; // Without JS the inactive switch stays hidden.
    toggleSwitch.addEventListener("change", event => {
      chosenTheme = event.target.checked ? "dark" : "light";
      applyTheme(chosenTheme);
      try { localStorage.setItem("theme", chosenTheme); } catch { /* Saving the preference is optional. */ }
    });
  }
  systemTheme.addEventListener("change", event => {
    if (!chosenTheme) applyTheme(event.matches ? "dark" : "light"); // A manual choice takes priority.
  });

  const filterGroup = document.querySelector("[data-project-filters]"); // Custom data attributes link HTML and JS.
  const cards = [...document.querySelectorAll(".project .card[data-project-category]")]; // Spread converts a NodeList into an array.
  const categorizedItems = [...document.querySelectorAll("[data-project-category]")]; // Cards AND their paired details blocks.
  const countLabel = document.querySelector("[data-project-count]"); // aria-live announces changes without moving focus.
  const emptyMessage = document.querySelector("[data-project-empty]");

  if (filterGroup && cards.length) {
    const buttons = [...filterGroup.querySelectorAll("button[data-filter]")];
    function matchesCategory(element, category) {
      return category === "all" || element.dataset.projectCategory.split(/\s+/).includes(category); // Space-separated categories permit shared subjects.
    }
    function showCategory(category) {
      categorizedItems.forEach(item => { item.hidden = !matchesCategory(item, category); }); // Hide both tile and metadata together.
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === category)));
      const visible = cards.filter(card => matchesCategory(card, category)).length; // Count cards once, excluding metadata.
      if (countLabel) countLabel.textContent = `${visible} project ${visible === 1 ? "card" : "cards"} shown`;
      if (emptyMessage) emptyMessage.hidden = visible !== 0;
    }
    filterGroup.hidden = false; // Without JS, all projects remain visible and these controls remain hidden.
    filterGroup.addEventListener("click", event => {
      const button = event.target.closest("button[data-filter]"); // Works even if a button later contains a span.
      if (button && filterGroup.contains(button)) showCategory(button.dataset.filter);
    });
    showCategory("all"); // Initialize the count and selected button consistently.
  }

  document.querySelectorAll("[data-open-project]").forEach(link => {
    link.addEventListener("click", () => {
      const details = document.getElementById(link.dataset.openProject); // Value must match its paired details ID.
      if (details?.tagName === "DETAILS") details.open = true; // Expand before normal anchor navigation scrolls here.
    });
  });

  document.querySelectorAll("[data-year]").forEach(element => { element.textContent = new Date().getFullYear(); }); // Update the footer year.
})();

/* ADDED FOR MOTION */

/* Scroll entrances — original portfolio template by CommunityPro. */
(() => {
  // Keep content still when reduced motion is preferred.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Unsupported browsers simply display the content normally.
  if (!("IntersectionObserver" in window)) return;

  // Watch for elements entering the visible part of the page.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return; // Wait until this element appears.

      const element = entry.target;

      // Remove the animation afterward so hover effects work normally.
      element.addEventListener("animationend", () => {
        element.classList.remove("motion-enter");
      }, { once: true });

      element.classList.add("motion-enter");
      observer.unobserve(element); // Animate each element only once.
    });
  }, {
    threshold: 0.08 // Start when roughly 8% of the element is visible.
  });

  // Select existing components; no HTML changes are necessary.
  document.querySelectorAll(`
    .header-container,
    #projects > .content-text,
    .project .card,
    .portfolio-section > .content-text,
    .portfolio-panel,
    #footer .container
  `).forEach((element) => observer.observe(element));
})();
