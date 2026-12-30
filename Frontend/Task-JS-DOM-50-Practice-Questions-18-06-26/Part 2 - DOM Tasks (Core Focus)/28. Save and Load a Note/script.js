const btn = document.querySelector("#btn");
const textArea = document.querySelector("#notes");
let notes = localStorage.getItem("notes") || "";
textArea.value = notes;
console.log(textArea);
btn.addEventListener("click", () => {
  notes = textArea.value;
  localStorage.setItem("notes", notes);
});

