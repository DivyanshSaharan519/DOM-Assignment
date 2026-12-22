function getMovies() {
  return JSON.parse(localStorage.getItem("movies")) || ["3 Idiots", "Dangal"];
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
document.getElementById("add").addEventListener("click", function () {
  const input = document.getElementById("movie");
  const movie = input.value.trim();
  if (movie === "") return;
  const movies = getMovies();
  movies.push(movie);
  localStorage.setItem("movies", JSON.stringify(movies));
  input.value = "";
  showMovies();
});
showMovies();