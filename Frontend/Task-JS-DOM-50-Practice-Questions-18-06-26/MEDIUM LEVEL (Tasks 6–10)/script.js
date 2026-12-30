const products = [
  { name: "Laptop", price: 55000, category: "Electronics" },
  { name: "Mouse", price: 800, category: "Electronics" },
  { name: "T-Shirt", price: 600, category: "Clothing" },
  { name: "Shoes", price: 2500, category: "Clothing" },
  { name: "Phone", price: 25000, category: "Electronics" },
];

const name = products.map((a) => a.name);
console.log(name);
const electronics = products.filter((a) => a.category === "Electronics");
console.log(electronics);
const total = products.reduce((acc, cv) => {
  return acc + cv.price;
}, 0);
console.log(total);

function debounce(fn, delay) {
  let timer; // Remember the timer between calls

  return function (...args) {
    // TODO 1: Cancel the previous timer
    clearTimeout(timer);
    // TODO 2: Start a new timer using setTimeout
    timer = setTimeout(() => {
      console.log("Timer start");
      fn(...args);
    }, delay);
  };
}

function search(query) {
  console.log("Searching for:", query);
}

const debouncedSearch = debounce(search, 1000);

debouncedSearch("w");
debouncedSearch("wa");
debouncedSearch("wat");
debouncedSearch("water");

// 8. Sequential Task Runner

function f1() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res("Step 1 Done");
    }, 1000);
  });
}
function f2() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res("Step 2 Done");
    }, 1000);
  });
}

function f3() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res("Step 3 Done");
    }, 1000);
  });
}

async function runall() {
  const a = await f1();
  console.log(a);

  const b = await f2();
  console.log(b);

  const c = await f3();
  console.log(c);
}

runall();

//9. API Data Cleaner
async function getdata(){
    const data=await fetch("http://jsonplaceholder.typicode.com/users/1")
    try {
        const res=await data.json()
        console.log(res.id,res.name);
    } catch (error) {
        console.log(error);
    }
}

getdata()

//10. Mini Event Emitter

const emitter = {};
const events = {};

// 1. Register an event callback
emitter.on = function (eventName, callback) {
    if (!events[eventName]) {
        events[eventName] = [];
    }

    events[eventName].push(callback);
};

// 2. Trigger all callbacks registered for an event
emitter.emit = function (eventName, data) {
    if (!events[eventName]) {
        return;
    }

    events[eventName].forEach(callback => {
        callback(data);
    });
};

// 3. Remove a registered callback
emitter.off = function (eventName, callback) {
    if (!events[eventName]) {
        return;
    }

    events[eventName] = events[eventName].filter(
        fn => fn !== callback
    );
};

// Test the event emitter
function welcome(name) {
    console.log("Welcome", name);
}

function goodbye(name) {
    console.log("Goodbye", name);
}

emitter.on("login", welcome);
emitter.on("login", goodbye);

console.log("First emission:");
emitter.emit("login", "Sudhanshu");

emitter.off("login", welcome);

console.log("Second emission:");
emitter.emit("login", "Sudhanshu");
