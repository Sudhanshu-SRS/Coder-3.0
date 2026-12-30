const para=document.querySelector("#extraText");
const btn=document.querySelector("#toggleBtn")

btn.addEventListener("click",()=>{
    para.classList.toggle("hidden")
    if(para.classList.contains("hidden")){
        btn.textContent="Read More"
    }
    btn.textContent="Read Less"
})