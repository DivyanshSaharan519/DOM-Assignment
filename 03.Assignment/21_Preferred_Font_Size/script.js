const select = document.getElementById("size");
function applySize(size) {
  const sizes = { small: "14px", medium: "18px", large: "24px" };
  document.body.style.fontSize = sizes[size] || sizes.medium;
  select.value = sizes[size] ? size : "medium";
}
select.addEventListener("change", function () {
  localStorage.setItem("fontSize", select.value);
  applySize(select.value);
});
applySize(localStorage.getItem("fontSize") || "medium");