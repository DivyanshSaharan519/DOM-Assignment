function showMood() {
  const saved = JSON.parse(localStorage.getItem("dailyMood") || "null");
  document.getElementById("status").textContent = saved
    ? "Last mood: " + saved.mood + " on " + saved.date
    : "No mood saved yet.";
}
document.getElementById("save").addEventListener("click", function () {
  const mood = document.getElementById("mood").value;
  if (!mood) return;
  localStorage.setItem("dailyMood", JSON.stringify({
    mood: mood,
    date: new Date().toLocaleDateString()
  }));
  showMood();
});
showMood();