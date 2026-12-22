document.getElementById("save").addEventListener("click", function () {
  localStorage.setItem("yourName", document.getElementById("name").value);
  localStorage.setItem("yourHobby", document.getElementById("hobby").value);
  localStorage.setItem("yourCountry", document.getElementById("country").value);
  document.getElementById("output").textContent =
    "Name: " + localStorage.getItem("yourName") +
    " | Hobby: " + localStorage.getItem("yourHobby") +
    " | Country: " + localStorage.getItem("yourCountry");
});