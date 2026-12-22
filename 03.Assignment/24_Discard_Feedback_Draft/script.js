document.getElementById("discard").addEventListener("click", function () {
  localStorage.removeItem("feedbackDraft");
  document.getElementById("status").textContent = "Saved draft discarded.";
});