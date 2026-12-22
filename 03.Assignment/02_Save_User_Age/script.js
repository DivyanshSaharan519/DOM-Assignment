document.getElementById("save").addEventListener("click", function () {
  const age = Number(document.getElementById("age").value);
  if (!Number.isInteger(age) || age <= 0) {
    alert("Enter a valid age.");
    return;
  }
  localStorage.setItem("userAge", age);
  document.getElementById("output").textContent = "Age saved: " + age;
});