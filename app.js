// State: one array holds every task -> { id, text, done }
const STORAGE_KEY = "tasks";
let tasks = load();
let filter = "all";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const filtersEl = document.getElementById("filters");
const clearBtn = document.getElementById("clear");

// ---- Storage ----
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data.filter(isValidTask) : [];
  } catch (err) {
    return []; // corrupted or blocked storage never breaks the page
  }
}
function isValidTask(t) {
  return t && typeof t.id === "number" && typeof t.text === "string" && typeof t.done === "boolean";
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch (err) { console.warn("Could not save tasks:", err); }
}

// ---- Rendering: rebuild the list from the array ----
function visibleTasks() {
  if (filter === "active") return tasks.filter(t => !t.done);
  if (filter === "done") return tasks.filter(t => t.done);
  return tasks;
}

function render() {
  list.innerHTML = ""; // clearing only; user text is never inserted as HTML
  const shown = visibleTasks();

  shown.forEach(t => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    if (t.done) li.classList.add("done");

    const label = document.createElement("span");
    label.textContent = t.text;

    const toggle = document.createElement("button");
    toggle.textContent = t.done ? "Undo" : "Done";
    toggle.dataset.action = "toggle";

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.dataset.action = "delete";

    li.append(label, toggle, del);
    list.append(li);
  });

  const left = tasks.filter(t => !t.done).length;
  countEl.textContent = left + " left";

  const messages = {
    all: "No tasks yet. Add your first one above.",
    active: "Nothing left to do.",
    done: "No completed tasks yet."
  };
  emptyEl.hidden = shown.length > 0;
  emptyEl.textContent = messages[filter];

  clearBtn.hidden = !tasks.some(t => t.done);
  filtersEl.querySelectorAll("button").forEach(b =>
    b.classList.toggle("on", b.dataset.filter === filter));
}

// ---- Events ----
form.addEventListener("submit", e => {
  e.preventDefault(); // Enter key and Add button both land here
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  tasks.push({ id: Date.now(), text, done: false });
  input.value = "";
  save();
  render();
});

// Event delegation: one listener handles every Done/Undo/Delete button
list.addEventListener("click", e => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.closest("li").dataset.id);

  if (btn.dataset.action === "delete") {
    tasks = tasks.filter(t => t.id !== id);
  } else if (btn.dataset.action === "toggle") {
    const t = tasks.find(t => t.id === id);
    if (t) t.done = !t.done;
  }
  save();
  render();
});

filtersEl.addEventListener("click", e => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  filter = btn.dataset.filter;
  render();
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

render();
