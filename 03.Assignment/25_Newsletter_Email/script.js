const email = document.getElementById("email");
const remember = document.getElementById("remember");
if (localStorage.getItem("newsletterEmail")) {
  email.value = localStorage.getItem("newsletterEmail");
  remember.checked = true;
}
document.getElementById("save").addEventListener("click", function () {
  if (remember.checked) {
    localStorage.setItem("newsletterEmail", email.value);
    document.getElementById("status").textContent = "Email saved.";
  } else {
    localStorage.removeItem("newsletterEmail");
    document.getElementById("status").textContent = "Email not saved.";
  }
});