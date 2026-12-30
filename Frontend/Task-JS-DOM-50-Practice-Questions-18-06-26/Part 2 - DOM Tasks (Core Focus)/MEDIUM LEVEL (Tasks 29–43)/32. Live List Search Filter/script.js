const ul=document.querySelector("#ul")
const inp=document.querySelector("#search")
const list = [
  "list",
  "phone",
  "iphone",
  "laptop",
  "PC",
  "Gaming pc",
  "PSP 5 PRo",
];
function showList(items) {
  ul.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.append(li);
  });
}

// Display all items initially
showList(list);
inp.addEventListener("input",()=>{
    const searchtext=inp.value.toLowerCase().trim()
    console.log(searchtext);
 const FilteredList=list.filter((a)=>a.toLowerCase().includes(searchtext))
 console.log(FilteredList);
 showList(FilteredList)
})