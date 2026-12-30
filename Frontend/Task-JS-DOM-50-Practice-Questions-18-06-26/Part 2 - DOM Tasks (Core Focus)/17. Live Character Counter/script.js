const text = document.querySelector("#text");
const h1 = document.querySelector("#h1");

text.addEventListener("input", () => {
    const count = text.value.length;
    h1.textContent = count;
});