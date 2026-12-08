let box = document.getElementById("box")
document.addEventListener("keydown",(e)=>{
    if(e.code==="Space"){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    box.style.backgroundColor=`rgb(${r}, ${g}, ${b})`
    }
})