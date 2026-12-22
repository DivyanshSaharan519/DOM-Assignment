let score = Number(localStorage.getItem("score")) || 0;
const scoreText = document.getElementById("score");
scoreText.textContent = score;
document.getElementById("add").addEventListener("click", function () {
  score += 10;
  localStorage.setItem("score", score);
  scoreText.textContent = score;
});