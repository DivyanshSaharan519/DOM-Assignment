let box = document.getElementById("box");
let btn = document.getElementById("btn")
btn.addEventListener("click",changeBox)
let isChanged = false;
function changeBox() {
    if (isChanged === false) {
        box.innerHTML = "<h2>Welcome to JavaScript!</h2>";
        box.style.backgroundColor = "lightgreen";
        isChanged = true;
    } else {
        box.innerHTML = "<h2>Hello, World!</h2>";
        box.style.backgroundColor = "lightblue";
        isChanged = false;
    }
}
