let todo = JSON.parse(localStorage.getItem("todo")) || [];

const todoINPUT = document.getElementById("todoinput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const addButton = document.querySelector(".btn");
const deleteButton = document.getElementById("delete-button");

// Load tasks on page load
document.addEventListener("DOMContentLoaded", function () {
    displayTasks();
});

// Add task
addButton.addEventListener("click", addTask);

todoINPUT.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});

// Add Task Function
function addTask() {
    const newTask = todoINPUT.value.trim();  // FIXED

    if (newTask === "") return;

    todo.push({
        text: newTask,
        disabled: false
    });

    todoINPUT.value = "";
    saveToLocalStore();
    displayTasks();
}

// Delete all
deleteButton.addEventListener("click", function () {
    todo = [];
    saveToLocalStore();
    displayTasks();
});

// Display tasks
function displayTasks() {
    todoList.innerHTML = "";

    todo.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.disabled ? "disabled" : ""}" onclick="toggleTask(${index})">
                ${task.text}
            </span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        todoList.appendChild(li);
    });

    todoCount.innerText = todo.length;
}

// Toggle complete
function toggleTask(index) {
    todo[index].disabled = !todo[index].disabled;
    saveToLocalStore();
    displayTasks();
}

// Delete single task
function deleteTask(index) {
    todo.splice(index, 1);
    saveToLocalStore();
    displayTasks();
}

// Save to localStorage
function saveToLocalStore() {
    localStorage.setItem("todo", JSON.stringify(todo)); // FIXED KEY
}