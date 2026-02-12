let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let counter = document.getElementById("counter");

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {

    if (taskInput.value.trim() === "") return;

    let task = {
        id: Date.now(),
        text: taskInput.value,
        completed: false,
        date: new Date().toLocaleString()
    };

    saveTask(task);
    displayTask(task);

    taskInput.value = "";
    updateCounter();
}

function displayTask(task) {

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text + " - " + task.date;

    if (task.completed) {
        span.classList.add("completed");
    }

    span.onclick = function () {
        span.classList.toggle("completed");
        toggleComplete(task.id);
    };

    let del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";

    del.onclick = function () {
        deleteTask(task.id);
        li.remove();
        updateCounter();
    };

    li.appendChild(span);
    li.appendChild(del);

    taskList.appendChild(li);
}

// ===== LOCAL STORAGE FUNCTIONS =====

function saveTask(task) {
    let tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function loadTasks() {

    taskList.innerHTML = "";

    let tasks = getTasks();

    tasks.forEach(task => {
        displayTask(task);
    });

    updateCounter();
}

function deleteTask(id) {

    let tasks = getTasks();

    tasks = tasks.filter(task => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function toggleComplete(id) {

    let tasks = getTasks();

    tasks.forEach(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearAll() {
    localStorage.removeItem("tasks");
    taskList.innerHTML = "";
    updateCounter();
}

function updateCounter() {
    let tasks = getTasks();
    counter.textContent = `Total Tasks: ${tasks.length}`;
}

// ENTER KEY SUPPORT
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
