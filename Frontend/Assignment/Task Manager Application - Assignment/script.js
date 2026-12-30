const form = document.querySelector("#form");
const titleInput = document.querySelector("#title");
const categoryInput = document.querySelector("#category");
const taskContainer = document.querySelector("#task-container");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#filter-category");
const statusFilter = document.querySelector("#filter-status");
const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");
const clearAllButton = document.querySelector("#clear-all");
const submitButton = document.querySelector("#submit-button");
const cancelEditButton = document.querySelector("#cancel-edit");
const formMode = document.querySelector("#form-mode");
const formMessage = document.querySelector("#form-message");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const themeLabel = document.querySelector("#theme-label");

const STORAGE_KEY = "vanillaTaskManager.tasks.v1";
const THEME_KEY = "vanillaTaskManager.theme.v1";
let tasks = loadTasks();
let editingTaskId = null;
let nextId = tasks.reduce((max, task) => Math.max(max, Number(task.id) || 0), 0) + 1;

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(task =>
      task && typeof task.id !== "undefined" &&
      typeof task.title === "string" &&
      typeof task.category === "string" &&
      (task.status === "pending" || task.status === "complete")
    ) : [];
  } catch (error) {
    console.warn("Could not read saved tasks:", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    showMessage("Tasks could not be saved in this browser.", true);
    console.error("Could not save tasks:", error);
  }
}

function showMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("error", isError);
}

function resetForm() {
  form.reset();
  editingTaskId = null;
  submitButton.textContent = "＋ Add task";
  formMode.textContent = "New task";
  cancelEditButton.hidden = true;
}

function updateStats() {
  const completed = tasks.filter(task => task.status === "complete").length;
  totalCount.textContent = String(tasks.length);
  completedCount.textContent = String(completed);
  pendingCount.textContent = String(tasks.length - completed);
}

function makeButton(label, action, extraClass = "button-secondary") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `button ${extraClass}`;
  button.dataset.action = action;
  // createTextNode() explicitly creates the text node for this button.
  button.append(document.createTextNode(label));
  return button;
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.classList.add("task-card");
  // Custom data attributes are reflected through dataset.
  card.dataset.id = String(task.id);
  card.dataset.status = task.status;
  card.dataset.category = task.category;

  const topLine = document.createElement("div");
  topLine.classList.add("task-topline");

  const heading = document.createElement("h3");
  heading.append(document.createTextNode(task.title));

  const category = document.createElement("span");
  category.classList.add("category-pill");
  category.append(document.createTextNode(task.category));

  const status = document.createElement("span");
  status.classList.add("status-pill");
  status.dataset.role = "status";
  status.append(document.createTextNode(task.status === "complete" ? "Completed" : "Pending"));

  const actions = document.createElement("div");
  actions.classList.add("task-actions");
  actions.append(
    makeButton("Edit", "edit"),
    makeButton(task.status === "complete" ? "Reopen" : "Complete", "toggle", "button-primary"),
    makeButton("Delete", "delete", "button-danger")
  );

  topLine.append(heading, category);
  // append() adds all content nodes to the card.
  card.append(topLine, status, actions);

  if (task.status === "complete") card.classList.add("is-complete");

  // Demonstrate hasAttribute(), getAttribute(), and setAttribute().
  if (card.hasAttribute("data-status")) {
    card.setAttribute("aria-label", `${task.title}, ${task.status}`);
  }
  const idFromAttribute = card.getAttribute("data-id");
  if (idFromAttribute !== String(task.id)) {
    console.warn("Task ID attribute did not match the task record.");
  }
  return card;
}

function getVisibleTasks() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;
  return tasks.filter(task => {
    const matchesTitle = task.title.toLowerCase().includes(query);
    const matchesCategory = category === "all" || task.category === category;
    const matchesStatus = status === "all" || task.status === status;
    return matchesTitle && matchesCategory && matchesStatus;
  });
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  // DocumentFragment batches additions before one insertion into the live DOM.
  const fragment = document.createDocumentFragment();

  visibleTasks.forEach(task => {
    const card = createTaskCard(task);
    fragment.append(card);
  });

  // Replace the rendered list in one operation.
  taskContainer.replaceChildren(fragment);
  emptyState.hidden = visibleTasks.length > 0;

  if (tasks.length === 0) {
    emptyState.textContent = "No tasks yet. Add your first task above.";
  } else if (visibleTasks.length === 0) {
    emptyState.textContent = "No tasks match your search or filters.";
  }

  updateStats();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const category = categoryInput.value;

  if (!title || !category) {
    showMessage("Please enter a task title and choose a category.", true);
    return;
  }

  if (editingTaskId !== null) {
    const task = tasks.find(item => String(item.id) === String(editingTaskId));
    if (!task) {
      showMessage("That task no longer exists. Please add it again.", true);
      resetForm();
      return;
    }
    task.title = title;
    task.category = category;
    showMessage("Task updated successfully.");
  } else {
    tasks.unshift({ id: nextId++, title, category, status: "pending" });
    showMessage("Task added successfully.");
  }

  saveTasks();
  renderTasks();
  resetForm();
});

cancelEditButton.addEventListener("click", () => {
  resetForm();
  showMessage("Edit cancelled.");
});

// One delegated listener handles all task-card action buttons.
taskContainer.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button || !taskContainer.contains(button)) return;

  const card = button.closest(".task-card");
  if (!card) return;
  const id = card.dataset.id;
  const task = tasks.find(item => String(item.id) === String(id));
  if (!task) return;

  switch (button.dataset.action) {
    case "edit": {
      editingTaskId = task.id;
      titleInput.value = task.title;
      categoryInput.value = task.category;
      submitButton.textContent = "Save changes";
      formMode.textContent = "Editing task";
      cancelEditButton.hidden = false;
      titleInput.focus();
      showMessage(`Editing: ${task.title}`);
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      break;
    }
    case "toggle": {
      task.status = task.status === "complete" ? "pending" : "complete";
      saveTasks();
      renderTasks();
      showMessage(task.status === "complete" ? "Task marked complete." : "Task moved back to pending.");
      break;
    }
    case "delete": {
      // remove() removes this task card from the DOM; the data array is updated too.
      tasks = tasks.filter(item => String(item.id) !== String(id));
      if (String(editingTaskId) === String(id)) resetForm();
      card.remove();
      saveTasks();
      renderTasks();
      showMessage("Task deleted.");
      break;
    }
  }
});

searchInput.addEventListener("input", renderTasks);
categoryFilter.addEventListener("change", renderTasks);
statusFilter.addEventListener("change", renderTasks);

clearAllButton.addEventListener("click", () => {
  if (tasks.length === 0) {
    showMessage("There are no tasks to clear.");
    return;
  }
  if (!window.confirm("Delete all tasks? This cannot be undone.")) return;
  tasks = [];
  saveTasks();
  renderTasks();
  resetForm();
  showMessage("All tasks cleared.");
});

// Theme state is stored in data-theme and localStorage.
function applyTheme(theme) {
  const safeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", safeTheme);
  document.documentElement.dataset.theme = safeTheme;
  document.documentElement.classList.toggle("dark-mode", safeTheme === "dark");
  themeToggle.setAttribute("aria-pressed", String(safeTheme === "dark"));
  themeIcon.textContent = safeTheme === "dark" ? "☀️" : "🌙";
  themeLabel.textContent = safeTheme === "dark" ? "Light mode" : "Dark mode";
  try {
    localStorage.setItem(THEME_KEY, safeTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved:", error);
  }
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem(THEME_KEY) || "light";
} catch (error) {
  console.warn("Theme preference could not be loaded:", error);
}
applyTheme(savedTheme);

// Attributes vs properties demonstration.
// The input's value property changes as the user types; the value attribute remains the HTML default.
const attributeInput = document.querySelector("#attribute-input");
const propertyOutput = document.querySelector("#property-output");
const attributeOutput = document.querySelector("#attribute-output");
document.querySelector("#compare-values").addEventListener("click", () => {
  propertyOutput.textContent = attributeInput.value;
  const originalAttribute = attributeInput.getAttribute("value");
  attributeOutput.textContent = originalAttribute === null ? "(no value attribute)" : originalAttribute;
});

// Required DOM method demonstrations: before(), after(), prepend(), replaceWith(), remove().
// A temporary demonstration node is inserted next to the propagation controls when requested.
function demonstrateInsertionMethods() {
  const parent = document.querySelector("#parent");
  const childButton = document.querySelector("#propagation-child");

  const beforeNote = document.createElement("span");
  beforeNote.className = "hint";
  beforeNote.append(document.createTextNode("Inserted with before()"));
  childButton.before(beforeNote);

  const afterNote = document.createElement("span");
  afterNote.className = "hint";
  afterNote.append(document.createTextNode("Inserted with after()"));
  childButton.after(afterNote);

  const prependedNote = document.createElement("span");
  prependedNote.className = "hint";
  prependedNote.append(document.createTextNode("Inserted with prepend()"));
  parent.prepend(prependedNote);

  // replaceWith() replaces the first note, then remove() cleans up the other temporary notes.
  const replacement = document.createElement("span");
  replacement.className = "hint";
  replacement.append(document.createTextNode("Original note replaced using replaceWith()"));
  beforeNote.replaceWith(replacement);

  window.setTimeout(() => {
    replacement.remove();
    afterNote.remove();
    prependedNote.remove();
  }, 5000);
}
demonstrateInsertionMethods();

// Event propagation demonstration: the handlers log only when a demo button dispatches its event.
const grandparent = document.querySelector("#grandparent");
const parent = document.querySelector("#parent");
const propagationChild = document.querySelector("#propagation-child");

let propagationDemoMode = null;

function logCapture(label) {
  return event => {
    if (propagationDemoMode !== "capturing" || event.target !== propagationChild) return;
    console.log(`Capturing: ${label}`);
  };
}
function logBubble(label) {
  return event => {
    if (propagationDemoMode !== "bubbling" || event.target !== propagationChild) return;
    console.log(`Bubbling: ${label}`);
  };
}

// Capturing listeners run from the outer ancestor toward the event target.
grandparent.addEventListener("click", logCapture("Grandparent"), true);
parent.addEventListener("click", logCapture("Parent"), true);
propagationChild.addEventListener("click", logCapture("Child"), true);

// Bubbling listeners run from the event target back up through its ancestors.
propagationChild.addEventListener("click", logBubble("Child"));
parent.addEventListener("click", logBubble("Parent"));
grandparent.addEventListener("click", logBubble("Grandparent"));

document.querySelector("#run-bubbling").addEventListener("click", () => {
  console.clear();
  console.log("BUBBLING demo: target → parent → grandparent");
  propagationDemoMode = "bubbling";
  propagationChild.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  propagationDemoMode = null;
});
document.querySelector("#run-capturing").addEventListener("click", () => {
  console.clear();
  console.log("CAPTURING demo: grandparent → parent → target");
  propagationDemoMode = "capturing";
  propagationChild.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  propagationDemoMode = null;
});

// Initial render loads persisted tasks into the page.
renderTasks();


// removeAttribute() demonstration: clicking the compare button also removes a temporary marker.
attributeInput.setAttribute("data-demo-marker", "present");
document.querySelector("#compare-values").addEventListener("click", () => {
  if (attributeInput.hasAttribute("data-demo-marker")) {
    attributeInput.removeAttribute("data-demo-marker");
  }
});
