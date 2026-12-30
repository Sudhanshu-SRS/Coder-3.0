const btn=document.querySelector("#btn")
const body=document.querySelector("#body")
btn.addEventListener("click",()=>{
    if(!body.classList.contains("dark-mode")){
        btn.textContent="Light-theme"
         body.classList.toggle("dark-mode")
    }else{
        
        body.classList.toggle("dark-mode")
      btn.textContent="Dark-theme"
    }

})