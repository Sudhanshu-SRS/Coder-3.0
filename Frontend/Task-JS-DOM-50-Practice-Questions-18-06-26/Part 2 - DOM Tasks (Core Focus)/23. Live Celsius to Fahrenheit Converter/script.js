
const inp = document.querySelector("#inp");
const h1 = document.querySelector("#h1");

function convertToFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
}

inp.addEventListener("input", () => {
    const celsius = Number(inp.value);

    if (inp.value.trim() === "") {
        h1.textContent = "Enter a temperature";
        return;
    }

    const fahrenheit = convertToFahrenheit(celsius);
    h1.textContent = `${fahrenheit.toFixed(2)} °F`;
});
