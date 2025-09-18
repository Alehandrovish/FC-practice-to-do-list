const SERVER_URL = "http://localhost:3000";

const themeToggle = document.querySelector(".theme-toggle");
const body = document.body;

function updateThemeIcon() {
  themeToggle.textContent = body.classList.contains("light-theme")
    ? "☀️"
    : "🌙";
}

function applyTheme(theme) {
  if (theme === "light") {
    body.classList.add("light-theme");
    body.classList.remove("dark-theme");
  } else {
    body.classList.add("dark-theme");
    body.classList.remove("light-theme");
  }
  updateThemeIcon();
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme = body.classList.contains("light-theme") ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

function createListItem(dataItem) {
  const { id, tasks, completed } = dataItem;

  const li = document.createElement("li");
  li.dataset.actionId = id;
  li.dataset.completedStatus = completed;
  li.classList.add("action-item");
  if (completed === 1) {
    li.classList.add("completed");
  }

  const span = document.createElement("span");
  span.classList.add("action-title");
  span.textContent = tasks;

  const delBtn = document.createElement("button");
  delBtn.classList.add("delete-action");
  delBtn.textContent = "✖";

  li.append(span, delBtn);
  return li;
}

function getToDoList() {
  fetch(`${SERVER_URL}/getTasks`)
    .then((res) => res.json())
    .then((data) => {
      const toDoList = document.getElementById("actions-list");
      data.forEach((item) => {
        toDoList.append(createListItem(item));
      });
      deleteTaskHandler();
      completedTaskHandler();
    });
}
getToDoList();

function addTask(e) {
  e.preventDefault();
  const nameOftask = document.getElementById("action-input").value;
  fetch(`${SERVER_URL}/addTask`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task: nameOftask }),
  });
}

addBtn.addEventListener("click", (e) => addTask(e));

function deleteTaskHandler() {
  function deleteTask(e) {
    e.stopPropagation();
    const idOfParent = e.target.parentElement.dataset.actionId;
    fetch(`${SERVER_URL}/deleteTask`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: idOfParent }),
    });
  }

  const delBtn = document.querySelectorAll(".delete-action");
  delBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => deleteTask(e));
  });
}

function completedTaskHandler() {
  function toggleCompletedtask(e) {
    const idOfListItem = e.target.dataset.actionId;
    const completedStatus = e.target.dataset.completedStatus;
    const newStatus = Number(completedStatus) === 0 ? 1 : 0;
    fetch(`${SERVER_URL}/toggleTask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: idOfListItem, status: newStatus }),
    });
  }

  const toDoList = document.querySelectorAll(".action-item");

  toDoList.forEach((item) => {
    item.addEventListener("dblclick", (e) => toggleCompletedtask(e));
  });
}
