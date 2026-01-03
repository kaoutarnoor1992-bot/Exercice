let tasks = [];
let currentFilter = "all"; 

const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const counter = document.querySelector("#counter");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearDoneBtn = document.querySelector("#clearDoneBtn");
const clearAllBtn = document.querySelector("#clearAllBtn");

// Local Storage
const STORAGE_KEY = "todo_smart_tasks_v1";



function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function load() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    tasks = JSON.parse(data);
  }
}


function getVisibleTasks() {
  let result = [];

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done === false) {
      result.push(tasks[i]);
    }
  }

  return result;
}


function updateCounter() {
  let remaining = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done === false) {
      remaining++;
    }
  }

  if (remaining > 1) {
    counter.textContent = remaining + " restantes";
  } else {
    counter.textContent = remaining + " restante";
  }
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "item";

  
  if (task.done === true) {
    li.className = "item done";
  }

 
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;

  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
  });

  
  const span = document.createElement("span");
  span.className = "text";
  span.textContent = task.text;

  
  const spacer = document.createElement("span");
  spacer.className = "spacer";

  
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Supprimer";
  deleteBtn.className = "icon-btn";

  deleteBtn.addEventListener("click", function () {
    deleteTask(task.id);
  });

 
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(spacer);
  li.appendChild(deleteBtn);

  return li;
}

function render() {
  taskList.innerHTML = "";

  const visibleTasks = getVisibleTasks();

  for (let i = 0; i < visibleTasks.length; i++) {
    const li = createTaskElement(visibleTasks[i]);
    taskList.appendChild(li);
  }

  updateCounter();
}


function addTask(text) {
  const cleanText = text.trim(); 
  if (cleanText === "") {
    return;
  }

  const task = {
    id: Date.now().toString(), 
    text: cleanText,
    done: false
  };

  tasks.push(task);
  save();
  render();
}

function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      
      if (tasks[i].done === true) {
        tasks[i].done = false;
      } else {
        tasks[i].done = true;
      }
      break;
    }
  }

  save();
  render();
}


function deleteTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks.splice(i, 1); 
      break;
    }
  }

  save();
  render();
}


function setActiveFilterButton(activeBtn) {
  for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].classList.remove("is-active");
  }
  activeBtn.classList.add("is-active");
}

addBtn.addEventListener("click", function () {
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});


taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
  }
});


for (let i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function () {
    currentFilter = filterBtns[i].dataset.filter;
    setActiveFilterButton(filterBtns[i]);
    render();
  });
}


clearDoneBtn.addEventListener("click", function () {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done === true) {
      tasks.splice(i, 1);
    }
  }
  save();
  render();
});


clearAllBtn.addEventListener("click", function () {
  tasks = [];
  save();
  render();
});

load();
render();

