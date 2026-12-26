/*
  main.js — behaviour shared by every page.
  Keep page-specific code in its own file (see lessons.js).
*/

const THEME_KEY = "majedabakr-theme";

/** Apply the saved theme, or the visitor's system preference. */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (systemPrefersDark ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
}

function updateThemeButton(theme) {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;
  const nextTheme = theme === "dark" ? "light" : "dark";
  button.textContent = nextTheme === "dark" ? "Dark" : "Light";
  button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
}

function initThemeToggle() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  button.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
    updateThemeButton(next);
  });
}

/** Mobile navigation: one button, aria-expanded always kept in sync. */
function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const links = document.querySelector("[data-nav-links]");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initFooterYear() {
  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();
}

initTheme();
initThemeToggle();
initMobileNav();
initFooterYear();
