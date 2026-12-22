document.getElementById("save").addEventListener("click", function () {
  localStorage.setItem("decimalValue", 4.75);
  const value = Number(localStorage.getItem("decimalValue"));
  document.getElementById("output").textContent =
    value + " | typeof: " + typeof value;
});