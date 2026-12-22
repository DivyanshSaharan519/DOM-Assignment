document.getElementById("save").addEventListener("click", function () {
  const count = Number(document.getElementById("siblings").value);
  if (!Number.isInteger(count) || count < 0) {
    alert("Enter a whole number zero or above.");
    return;
  }
  localStorage.setItem("siblings", count);
  const savedCount = Number(localStorage.getItem("siblings"));
  document.getElementById("output").textContent =
    savedCount + " | typeof: " + typeof savedCount;
});