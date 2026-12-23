const THEMES = ["auto", "light", "dark"];
const root = document.documentElement;

root.dataset.theme = localStorage.getItem("theme") ?? "auto";

function setTheme(theme) {
  root.dataset.theme = theme;
  if (theme === "auto") localStorage.removeItem("theme");
  else localStorage.setItem("theme", theme);
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme");
  const showTheme = () => { button.textContent = `Theme: ${root.dataset.theme}`; };

  button.addEventListener("click", () => {
    const next = (THEMES.indexOf(root.dataset.theme) + 1) % THEMES.length;
    setTheme(THEMES[next]);
    showTheme();
  });

  showTheme();
});
