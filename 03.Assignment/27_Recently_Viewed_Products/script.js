function showRecent() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  (JSON.parse(localStorage.getItem("recentProducts")) || []).forEach(function (name) {
    const item = document.createElement("li");
    item.textContent = name;
    list.appendChild(item);
  });
}
document.querySelectorAll("[data-product]").forEach(function (button) {
  button.addEventListener("click", function () {
    let recent = JSON.parse(localStorage.getItem("recentProducts")) || [];
    const product = button.dataset.product;
    recent = recent.filter(function (name) { return name !== product; });
    recent.unshift(product);
    localStorage.setItem("recentProducts", JSON.stringify(recent.slice(0, 3)));
    showRecent();
  });
});
showRecent();