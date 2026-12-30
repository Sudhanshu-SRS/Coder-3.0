
const form = document.querySelector("#myForm");
const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");

firstName.addEventListener("invalid", () => {
    if (firstName.validity.valueMissing) {
        firstName.setCustomValidity("Please enter your first name!");
    }
});

lastName.addEventListener("invalid", () => {
    if (lastName.validity.valueMissing) {
        lastName.setCustomValidity("Please enter your last name!");
    }
});

// Clear the custom message when the user starts correcting the input
[firstName, lastName].forEach((input) => {
    input.addEventListener("input", () => {
        input.setCustomValidity("");
    });
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
});
