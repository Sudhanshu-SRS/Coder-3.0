const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Remove active class from all content sections
    contents.forEach((content) => {
      content.classList.remove("active");
    });

    // Highlight the clicked button
    button.classList.add("active");

    // Get the matching content ID
    const tabId = button.dataset.tab;

    // Show the matching content
    document.getElementById(tabId).classList.add("active");
  });
});