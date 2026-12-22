document.getElementById("show").addEventListener("click", function () {
  const age = localStorage.getItem("userAge");
  const heading = document.createElement("h2");
  heading.textContent = age === null ? "Age not found" : "Your age is " + age;
  document.getElementById("output").replaceChildren(heading);
});