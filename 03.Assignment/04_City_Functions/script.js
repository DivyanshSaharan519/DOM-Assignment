function saveCity(city) {
  localStorage.setItem("savedCity", city);
}
function getCity() {
  return localStorage.getItem("savedCity") || "Not found";
}
document.getElementById("save").addEventListener("click", function () {
  saveCity(document.getElementById("city").value);
  document.getElementById("output").textContent = "City saved.";
});
document.getElementById("get").addEventListener("click", function () {
  document.getElementById("output").textContent = getCity();
});