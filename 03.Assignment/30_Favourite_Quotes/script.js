const quotes = [
  "The secret of getting ahead is getting started.",
  "Great things are done by a series of small things brought together.",
  "It always seems impossible until it's done.",
  "Learning never exhausts the mind.",
  "Well done is better than well said."
];
function getFavorites() {
  return JSON.parse(localStorage.getItem("favoriteQuotes")) || [];
}
function showQuotes() {
  const area = document.getElementById("quotes");
  const favoritesList = document.getElementById("favorites");
  area.innerHTML = "";
  favoritesList.innerHTML = "";
  const favorites = getFavorites();
  quotes.forEach(function (quote) {
    const row = document.createElement("p");
    row.textContent = quote + " ";
    const button = document.createElement("button");
    button.textContent = favorites.includes(quote) ? "Remove favorite" : "Add favorite";
    button.addEventListener("click", function () {
      let updated = getFavorites();
      if (updated.includes(quote)) {
        updated = updated.filter(function (item) { return item !== quote; });
      } else {
        updated.push(quote);
      }
      localStorage.setItem("favoriteQuotes", JSON.stringify(updated));
      showQuotes();
    });
    row.appendChild(button);
    area.appendChild(row);
  });
  favorites.forEach(function (quote) {
    const item = document.createElement("li");
    item.textContent = quote;
    favoritesList.appendChild(item);
  });
}
showQuotes();