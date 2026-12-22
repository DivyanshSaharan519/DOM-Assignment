function applyTheme(theme) {
  document.body.className = theme;
  document.getElementById("status").textContent = "Theme: " + theme;
}
document.querySelectorAll("[data-theme]").forEach(function (button) {
  button.addEventListener("click", function () {
    const theme = button.dataset.theme;
    localStorage.setItem("theme", theme);
    applyTheme(theme);
  });
});
applyTheme(localStorage.getItem("theme") || "light");