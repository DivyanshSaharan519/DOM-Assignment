let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
addBtn.addEventListener("click", function() {
    let task = input.value.trim();
    if (task === "") {
        alert("Please enter a task!");
        return;
    }
    let li = document.createElement("li");
    li.innerHTML = task + " "
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete"
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li)
    input.value = "";
});