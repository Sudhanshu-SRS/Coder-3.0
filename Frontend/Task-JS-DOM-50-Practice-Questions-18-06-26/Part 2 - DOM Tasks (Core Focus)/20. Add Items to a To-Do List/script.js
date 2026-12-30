const btn=document.querySelector("#btn")
const inp=document.querySelector("#inp")
const ul=document.querySelector("#ul")

btn.addEventListener("click",()=>{
    const li=document.createElement("li")
    console.log(inp.value);
    li.textContent=inp.value
    ul.append(li)
    inp.value=""
})