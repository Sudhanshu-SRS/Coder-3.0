
const inp = document.querySelector("#password");
const strength = document.querySelector("#strength");
strength.classList.add("strength-show")
inp.addEventListener("input", () => {
  const value = inp.value;

  if (value === "") {
    strength.textContent = "";
    return;
  }

  if (value.length < 8) {
    strength.textContent = "Weak";
  } else if (
    value.length >= 8 &&
    value.length <= 15
  ) {
    strength.textContent = "Medium";
  }

  if (
    value.length >= 8 &&
    value.length <= 15 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /[0-9]/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  ) {
    strength.textContent = "Strong";
  }

  if (value.length > 15) {
    strength.textContent = "Too long";
  }
});
