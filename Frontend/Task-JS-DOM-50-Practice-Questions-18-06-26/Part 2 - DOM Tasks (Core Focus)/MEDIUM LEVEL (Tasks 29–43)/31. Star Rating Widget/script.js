const rating = document.querySelector("#rating");

rating.addEventListener("click", (e) => {
  // Check whether a star was clicked
  if (!e.target.classList.contains("star")) return;

  // Get the clicked star's rating
  const selectedRating = Number(e.target.dataset.rating);

  // Select all stars
  const stars = document.querySelectorAll(".star");

  // Highlight stars up to the selected rating
  stars.forEach((star) => {
    const starRating = Number(star.dataset.rating);

    if (starRating <= selectedRating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });
});