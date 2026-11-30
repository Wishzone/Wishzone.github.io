(() => {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  const preference = matchMedia("(prefers-color-scheme: dark)");
  let theme;

  try {
    theme = localStorage.getItem("theme");
  } catch {
    // The control can still change the theme for the current page.
  }

  function render() {
    if (theme === "light" || theme === "dark") {
      root.dataset.theme = theme;
    } else {
      delete root.dataset.theme;
    }
    button.setAttribute("aria-pressed", String(theme === "dark" || (!root.dataset.theme && preference.matches)));
  }

  button.hidden = false;
  button.addEventListener("click", () => {
    theme = button.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Some browsers disallow storage in private contexts.
    }
    render();
  });
  preference.addEventListener("change", render);
  render();
})();
