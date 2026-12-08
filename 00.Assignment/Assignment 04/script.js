let input = document.getElementById("input")
let counter = document.getElementById("counter")
input.addEventListener("keydown",key)
count=0
function key(e){
    if(e.key!=""){
        count++
    }
    counter.innerHTML=count
    if (count>40){
        counter.style.color="red"
    }
}