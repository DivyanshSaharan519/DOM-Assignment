function getExpenses() {
  return JSON.parse(localStorage.getItem("expenses")) || [];
}
function showExpenses() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  let total = 0;
  getExpenses().forEach(function (expense, index) {
    total += expense.amount;
    const item = document.createElement("li");
    item.textContent = expense.name + " - ₹" + expense.amount + " ";
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", function () {
      const expenses = getExpenses();
      expenses.splice(index, 1);
      localStorage.setItem("expenses", JSON.stringify(expenses));
      showExpenses();
    });
    item.appendChild(button);
    list.appendChild(item);
  });
  document.getElementById("total").textContent = "Total: ₹" + total.toFixed(2);
}
document.getElementById("add").addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!name || !Number.isFinite(amount) || amount <= 0) {
    alert("Enter a name and valid amount.");
    return;
  }
  const expenses = getExpenses();
  expenses.push({ name: name, amount: amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  showExpenses();
});
showExpenses();