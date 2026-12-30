const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
];
const nextBtn = document.querySelector("#nBtn");
const backBtn = document.querySelector("#bBtn");
const img = document.querySelector("#img");

const imageslength = images.length;
console.log(imageslength);
let count = 0;
img.setAttribute("src", images[count]);
nextBtn.addEventListener("click", () => {
  count++;

  if (count >= imageslength) {
    count = 0;
  }

  img.setAttribute("src", images[count]);
});

backBtn.addEventListener("click", () => {
  count--;

  if (count < 0) {
    count = imageslength - 1;
  }

  img.setAttribute("src", images[count]);
});
