const btn=document.querySelector("#btn")
const inp=document.querySelector("#inp")
const ul=document.querySelector("#ul")

btn.addEventListener("click",()=>{
    const li=document.createElement("li")
    console.log(inp.value);
    li.textContent=inp.value
    const del=document.createElement("button")
    del.textContent="Delete"
    li.append(del)
   del.addEventListener("click",(e)=>{
   e.target.parentElement.remove()
   })
    
    ul.append(li)

    inp.value=""
})