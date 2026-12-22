function getMovies() {
  return JSON.parse(localStorage.getItem("movies")) || ["3 Idiots", "Dangal", "Interstellar"];
}
function showMovies() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  getMovies().forEach(function (movie, index) {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = movie + " ";
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", function () {
      const movies = getMovies();
      movies.splice(index, 1);
      localStorage.setItem("movies", JSON.stringify(movies));
      showMovies();
    });
    item.append(label, button);
    list.appendChild(item);
  });
}
if (!localStorage.getItem("movies")) {
  localStorage.setItem("movies", JSON.stringify(["3 Idiots", "Dangal", "Interstellar"]));
}
showMovies();