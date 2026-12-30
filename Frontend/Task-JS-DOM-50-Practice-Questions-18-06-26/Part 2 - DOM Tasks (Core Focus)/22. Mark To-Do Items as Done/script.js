
const btn = document.querySelector("#btn");
const inp = document.querySelector("#inp");
const ul = document.querySelector("#ul");

btn.addEventListener("click", () => {
    if (inp.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = inp.value;

    const del = document.createElement("button");
    del.textContent = "Delete";

    li.append(del);

    li.addEventListener("click", () => {
        li.classList.toggle("strikethrough");
    });

    del.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    });

    ul.append(li);
    inp.value = "";
});
