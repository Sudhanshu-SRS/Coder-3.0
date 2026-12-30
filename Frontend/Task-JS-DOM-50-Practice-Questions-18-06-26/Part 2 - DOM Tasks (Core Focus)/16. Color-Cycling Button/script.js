const btn=document.querySelector("#colorButton")
const colors = ["red", "blue", "green", "yellow"];
let index=0
btn.addEventListener("click",()=>{
    document.body.style.backgroundColor=colors[index]
    index++
    if(index>colors.length){
        index=0
    }
})