const enabled = localStorage.getItem("notificationsEnabled") === "true";
document.getElementById("status").textContent =
  enabled ? "Notifications On" : "Notifications Off";