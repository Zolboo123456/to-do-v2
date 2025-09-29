import { displayTypes } from "./types.js";
import { displayTypesInModal } from "./modal.js";

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const taskItems = document.querySelectorAll(".taskItem");
  const deleteAll = document.getElementById("deleteAll");
  const tasksDiv = document.getElementById("tasks");
  const addButton = document.getElementById("addButton");
  const closeButtonModal = document.getElementsByClassName("close")[0];
  const modal = document.getElementById("myModal");

  const taskTypes = JSON.parse(localStorage.getItem("types")) || [];
  const taskAddButton = document.getElementById("task-add-button");
  const taskInput = document.getElementById("task-input");
  const taskColor = document.getElementsByClassName("color-input")[0];

  const tasks = localStorage.getItem("tasks")
    ? JSON.parse(localStorage.getItem("tasks"))
    : [];

  tasks.sort((a, b) => a.completed - b.completed);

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
      deleteButton.id = "deleteOne";
      deleteButton.textContent = "Delete";

      newDiv.appendChild(input);
      newDiv.appendChild(span);
      newDiv.appendChild(deleteButton);

      tasksDiv.appendChild(newDiv);
    });

    deleteAll.style.display = tasks.length > 1 ? "block" : "none";
    deleteAll.style.margin = "20px 20px";
    deleteAll.style.padding = "6px 10px";
  };

  displayTasks(tasks);
  displayTypes(taskTypes);

  // searchInput.addEventListener("input", function (e) {
  //   e.preventDefault();
  //   const query = this.value.toLowerCase();

  //   taskItems.forEach((task) => {
  //     const taskText = task.textContent.toLowerCase();
  //     if (taskText.includes(query)) {
  //       task.style.display = "block";
  //     } else {
  //       task.style.display = "none";
  //     }
  //   });

  //   const inputValue = searchInput.value.trim();

  //   if (!inputValue) {
  //     alert("There is no tasts that is matching your search!");
  //     return;
  //   }

  //   displayTasks(tasks);
  // });

  addButton.addEventListener("click", function (e) {
    e.preventDefault();

    displayTypesInModal(taskTypes);

    modal.style.display = "block";
  });

  closeButtonModal.addEventListener("click", function (e) {
    modal.style.display = "none";
  });

  window.onclick = function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };

  deleteAll.addEventListener("click", function () {
    if (tasks.length === 0) return;
    if (confirm("Bugdin ustghda itgelte bnu?")) {
      tasks.length = 0;
      localStorage.removeItem("tasks");
      displayTasks(tasks);
    }
  });

  taskAddButton.addEventListener("click", function (e) {
    e.preventDefault();

    console.log("Add button clicked");

    console.log(typeDropdown);
    const typeDropdownValue = typeDropdown.value;

    console.log(typeDropdownValue);

    if (taskInput.value == "") {
      alert("Write a task to add!!!");
    } else {
      const newType = {
        value: taskInput.value,
        color: taskColor.value,
        type: typeDropdownValue,
      };

      taskTypes.push(newType);

      localStorage.setItem("types", JSON.stringify(taskTypes));

      taskInput.value = "";
      taskColor.value = "#000000";

      displayTypes(taskTypes);
    }
  });
});
