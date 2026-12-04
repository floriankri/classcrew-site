(() => {
  const key = "classcrew-appearance";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = null;

  try {
    const stored = window.localStorage.getItem(key);
    if (stored === "light" || stored === "dark") preference = stored;
  } catch {
    // The control still works if browser storage is disabled.
  }

  function applyAppearance() {
    const appearance = preference ?? (system.matches ? "dark" : "light");
    const other = appearance === "dark" ? "light" : "dark";
    document.documentElement.dataset.appearance = appearance;
    const browserColor = document.querySelector('meta[name="theme-color"]');
    browserColor.content = appearance === "dark" ? "#151713" : "#f3f0e5";
    const toggle = document.querySelector("[data-appearance-toggle]");
    if (toggle) {
      toggle.textContent = `${other === "dark" ? "Dark" : "Light"} mode`;
      toggle.hidden = false;
    }
  }

  applyAppearance();
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-appearance-toggle]");
    applyAppearance();
    toggle.addEventListener("click", () => {
      preference =
        document.documentElement.dataset.appearance === "dark"
          ? "light"
          : "dark";
      try {
        window.localStorage.setItem(key, preference);
      } catch {
        // Keep the new appearance for the current page.
      }
      applyAppearance();
    });
    system.addEventListener("change", applyAppearance);
  });
})();
