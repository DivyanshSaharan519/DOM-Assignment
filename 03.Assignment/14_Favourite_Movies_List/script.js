const movies = ["3 Idiots", "Dangal", "Interstellar", "The Martian", "Taare Zameen Par"];
function saveMovies(list) {
  localStorage.setItem("movies", JSON.stringify(list));
}
function getMovies() {
  return JSON.parse(localStorage.getItem("movies")) || [];
}
function showMovies() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  getMovies().forEach(function (movie) {
    const item = document.createElement("li");
    item.textContent = movie;
    list.appendChild(item);
  });
}
document.getElementById("save").addEventListener("click", function () {
  saveMovies(movies);
  showMovies();
});
document.getElementById("show").addEventListener("click", showMovies);