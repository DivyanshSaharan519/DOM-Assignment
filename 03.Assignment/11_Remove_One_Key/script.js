document.getElementById("save").addEventListener("click", function () {
  localStorage.setItem("dummyName", "Aarav");
  localStorage.setItem("dummyHobby", "Reading");
  localStorage.setItem("dummyCountry", "India");
  document.getElementById("output").textContent = "Three values saved.";
});
document.getElementById("remove").addEventListener("click", function () {
  localStorage.removeItem("dummyHobby");
  document.getElementById("output").textContent = "Only dummyHobby removed.";
});