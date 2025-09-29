export const selectElement = document.getElementById("modalTypes");
const addTaskButton = document.getElementById("addTaskButton");
const newTaskInput = document.getElementById("newTaskInput");
const deleteAll = document.getElementById("deleteAll");
const tasksDiv = document.getElementById("tasks");
const typeDropdown = document.getElementById("modalTypes");

const tasks = localStorage.getItem("tasks")
  ? JSON.parse(localStorage.getItem("tasks"))
  : [];

tasks.sort((a, b) => a.completed - b.completed);

export const displayTypesInModal = (types) => {
  types.forEach((type) => {
    const option = document.createElement("option");
    option.className = "modalTypeOptions";
    option.innerText = type.value.toUpperCase();
    option.value = JSON.stringify(type);

    selectElement.appendChild(option);
  });
};

const displayTasks = (tasks) => {
  tasksDiv.innerHTML = "";
  tasks.forEach((task, index) => {
    const newDiv = document.createElement("div");
    newDiv.className = "task-item";
    newDiv.dataset.index = index;

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "task-checkbox";

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text || task;

    if (task.completed) {
      input.checked = true;
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    const deleteButton = document.createElement("button");
    deleteButton.className = "deleteOne";
    deleteButton.textContent = "Delete";
    deleteButton.style.backgroundColor = "red";
    deleteButton.style.border = "none";
    deleteButton.style.borderRadius = "10px";
    deleteButton.style.color = "white";

    newDiv.appendChild(input);
    newDiv.appendChild(span);
    newDiv.appendChild(deleteButton);

    tasksDiv.appendChild(newDiv);
  });

  deleteAll.style.display = tasks.length > 1 ? "inline-block" : "none";
};

addTaskButton.addEventListener("click", function (e) {
  e.preventDefault();
  const inputValue = newTaskInput.value.trim();
  const typeDropdownValue = typeDropdown.value;

  if (!inputValue) {
    alert("Please write your task");
    return;
  }

  tasks.push({ text: inputValue, completed: false, type: typeDropdownValue });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  newTaskInput.value = "";
  displayTasks(tasks);
});

tasksDiv.addEventListener("click", function (e) {
  const parentDiv = e.target.closest(".task-item");
  if (!parentDiv) return;
  const index = parentDiv.dataset.index;

  // delete one task
  if (e.target.classList.contains("deleteOne")) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks(tasks);
  }

  if (e.target.type === "checkbox") {
    const span = e.target.nextElementSibling;
    if (e.target.checked) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
      tasks[index].completed = true;
    } else {
      span.style.textDecoration = "none";
      span.style.color = "black";
      tasks[index].completed = false;
    }

    setTimeout(() => {
      tasks.sort((a, b) => a.completed - b.completed);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      displayTasks(tasks);
    }, 300);
  }
});

deleteAll.addEventListener("click", function () {
  if (tasks.length === 0) return;
  if (confirm("Bugdiig ustgah uu?")) {
    tasks.length = 0;
    localStorage.removeItem("tasks");
    displayTasks(tasks);
  }
});

displayTasks(tasks);
