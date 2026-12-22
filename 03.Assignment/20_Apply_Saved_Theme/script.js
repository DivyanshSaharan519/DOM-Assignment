const theme = localStorage.getItem("theme") || "light";
document.body.className = theme;
document.getElementById("status").textContent = "Applied theme: " + theme;