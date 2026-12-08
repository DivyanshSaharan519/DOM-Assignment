let add = document.getElementById("add")
let counter = document.getElementById("counter")
let sub = document.getElementById("sub")
let rbtn = document.getElementById("rbtn")
let count = 0
add.addEventListener("click", function () {
    count+=1;
    counter.textContent = count;
    counter.style.color="green"
});
sub.addEventListener("click", function () {
    count-=1;
    if (count < 0) {
        counter.textContent = 0;
        count = 0
    } else {
        counter.textContent = count;
    counter.style.color="red"
    }
});
rbtn.addEventListener("click",()=>{
        counter.textContent=0
        count=0
})