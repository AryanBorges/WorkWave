document.addEventListener("DOMContentLoaded", loadTasks);

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    if (taskText.length < 3) {
        alert("Task must be at least 3 characters!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);

    createTaskElement(task);
    input.value = "";
}

function createTaskElement(task) {
    const li = document.createElement("li");

    li.innerHTML = `
        <span class="${task.completed ? "completed" : ""}">${task.text}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.addEventListener("click", () => toggleTask(task.id));
    li.querySelector(".delete-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        deleteTask(task.id);
    });

    taskList.appendChild(li);
}

function toggleTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    saveTasks(tasks);
    reloadUI();
}

function deleteTask(id) {
    const tasks = getTasks().filter(t => t.id !== id);
    saveTasks(tasks);
    reloadUI();
}

function loadTasks() {
    const tasks = getTasks();
    tasks.forEach(task => createTaskElement(task));
}

function reloadUI() {
    taskList.innerHTML = "";
    loadTasks();
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}