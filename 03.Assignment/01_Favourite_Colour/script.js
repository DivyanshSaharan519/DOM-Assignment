const input = document.getElementById("colour");
document.getElementById("save").addEventListener("click", function () {
  localStorage.setItem("favColor", input.value);
  document.getElementById("output").textContent = "Colour saved!";
});
document.getElementById("show").addEventListener("click", function () {
  document.getElementById("output").textContent =
    "Favourite colour: " + (localStorage.getItem("favColor") || "Not found");
});