const question=document.querySelectorAll(".faq-question")
console.log(question);
question.forEach((single)=>{
    return single.addEventListener("click",()=>{
        const Squestion=single.parentElement
       const icon=single.querySelector("span")
       Squestion.classList.toggle("active")
       if(Squestion.classList.contains("active")){
        icon.textContent="-"
       }else{
        icon.textContent="+"
       }
    })
})