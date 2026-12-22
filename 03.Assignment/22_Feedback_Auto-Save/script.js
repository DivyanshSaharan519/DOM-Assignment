const nameInput = document.getElementById("name");
const feedbackInput = document.getElementById("feedback");
const savedDraft = JSON.parse(localStorage.getItem("feedbackDraft") || "{}");
nameInput.value = savedDraft.name || "";
feedbackInput.value = savedDraft.feedback || "";
function saveDraft() {
  localStorage.setItem("feedbackDraft", JSON.stringify({
    name: nameInput.value,
    feedback: feedbackInput.value
  }));
  document.getElementById("status").textContent = "Draft saved.";
}
nameInput.addEventListener("input", saveDraft);
feedbackInput.addEventListener("input", saveDraft);