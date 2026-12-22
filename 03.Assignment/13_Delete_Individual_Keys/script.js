const keys = ["firstName", "firstHobby", "firstCountry", "firstCity"];
document.getElementById("save").addEventListener("click", function () {
  keys.forEach(function (key, index) {
    localStorage.setItem(key, ["Riya", "Drawing", "India", "Jaipur"][index]);
  });
  showDeleteButtons();
});
function showDeleteButtons() {
  const area = document.getElementById("buttons");
  area.innerHTML = "";
  keys.forEach(function (key) {
    const button = document.createElement("button");
    button.textContent = "Delete " + key;
    button.addEventListener("click", function () {
      localStorage.removeItem(key);
      document.getElementById("output").textContent = key + " deleted.";
    });
    area.appendChild(button);
  });
}
showDeleteButtons();