const heading = document.querySelector("#heading");
const button = document.querySelector("#changeButton");
const description = document.querySelector("#description");
const clickCount = document.querySelector("#clickCount");

const messages = [
  { title: "Hello, World!", detail: "The original welcome message." },
  {
    title: "Welcome to the page!",
    detail: "This page is now more interactive.",
  },
  {
    title: "Have a great day!",
    detail: "A little positivity goes a long way.",
  },
  {
    title: "You clicked the button!",
    detail: "JavaScript is responding to your action.",
  },
];

let messageIndex = 0;
let clicks = 0;

button.addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;
  clicks += 1;

  heading.textContent = messages[messageIndex].title;
  description.textContent = messages[messageIndex].detail;
  clickCount.textContent = clicks;
});

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskProgress = document.querySelector("#taskProgress");

let tasks = JSON.parse(localStorage.getItem("dailyTasks") || "[]");

function saveTasks() {
  localStorage.setItem("dailyTasks", JSON.stringify(tasks));
}

function updateProgress() {
  const completed = tasks.filter((task) => task.completed).length;
  taskProgress.textContent = `${completed} / ${tasks.length} done`;
}

function renderTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "task-empty";
    empty.textContent = "No tasks yet — add one to get started.";
    taskList.appendChild(empty);
  } else {
    tasks.forEach((task) => {
      const item = document.createElement("li");
      item.className = `task-item${task.completed ? " completed" : ""}`;

      const check = document.createElement("input");
      check.className = "task-check";
      check.type = "checkbox";
      check.checked = task.completed;
      check.setAttribute("aria-label", `Mark ${task.text} complete`);
      check.addEventListener("change", () => {
        task.completed = check.checked;
        saveTasks();
        renderTasks();
      });

      const name = document.createElement("span");
      name.className = "task-name";
      name.textContent = task.text;

      const remove = document.createElement("button");
      remove.className = "task-delete";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Delete ${task.text}`);
      remove.addEventListener("click", () => {
        tasks = tasks.filter((candidate) => candidate.id !== task.id);
        saveTasks();
        renderTasks();
      });

      item.append(check, name, remove);
      taskList.appendChild(item);
    });
  }

  updateProgress();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) return;

  tasks.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

renderTasks();
