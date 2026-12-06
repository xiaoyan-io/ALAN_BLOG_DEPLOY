(() => {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const key = "alan-blog:theme";
  let choice;

  try {
    choice = localStorage.getItem(key);
  } catch {
    choice = null;
  }

  function applyTheme() {
    const theme = choice === "light" || choice === "dark" ? choice : media.matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      const label = theme === "dark" ? "切换至浅色模式" : "切换至深色模式";
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }
  }

  applyTheme();
  media.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
      choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, choice);
      } catch {
        // The current page can still apply a manual choice.
      }
      applyTheme();
    });
  });
})();
