let enabled = localStorage.getItem("notificationsEnabled") === "true";
function showStatus() {
  document.getElementById("status").textContent =
    enabled ? "Notifications On" : "Notifications Off";
}
document.getElementById("toggle").addEventListener("click", function () {
  enabled = !enabled;
  localStorage.setItem("notificationsEnabled", enabled);
  showStatus();
});
showStatus();