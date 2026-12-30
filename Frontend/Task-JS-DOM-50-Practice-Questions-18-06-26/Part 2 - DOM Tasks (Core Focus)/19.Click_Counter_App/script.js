const h1=document.querySelector("#h1")
const btn=document.querySelector("#btn")
let count=0
btn.addEventListener("click",()=>{
    count++
    h1.textContent=count
})