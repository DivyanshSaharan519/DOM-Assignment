function getNotes() {
  return JSON.parse(localStorage.getItem("notes")) || [];
}
function showNotes() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  getNotes().forEach(function (note, index) {
    const item = document.createElement("li");
    item.textContent = note + " ";
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", function () {
      const notes = getNotes();
      notes.splice(index, 1);
      localStorage.setItem("notes", JSON.stringify(notes));
      showNotes();
    });
    item.appendChild(button);
    list.appendChild(item);
  });
}
document.getElementById("add").addEventListener("click", function () {
  const input = document.getElementById("note");
  if (!input.value.trim()) return;
  const notes = getNotes();
  notes.push(input.value.trim());
  localStorage.setItem("notes", JSON.stringify(notes));
  input.value = "";
  showNotes();
});
showNotes();