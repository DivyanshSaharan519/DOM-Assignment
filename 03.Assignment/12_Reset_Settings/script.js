document.getElementById("reset").addEventListener("click", function () {
  if (confirm("Clear all localStorage data for this website?")) {
    localStorage.clear();
    document.getElementById("output").textContent = "All saved data cleared.";
  }
});