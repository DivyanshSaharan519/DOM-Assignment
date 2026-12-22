const draft = JSON.parse(localStorage.getItem("feedbackDraft") || "null");
document.getElementById("name").textContent = draft ? "Name: " + draft.name : "No saved name.";
document.getElementById("feedback").textContent = draft ? "Feedback: " + draft.feedback : "No saved feedback.";