const h1=document.querySelector("#h1")
setInterval(() => {
    const dateFromString = new Date();
    h1.textContent = dateFromString.toLocaleTimeString();
}, 10);