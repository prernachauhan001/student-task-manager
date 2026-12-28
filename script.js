const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const priorityInput = document.getElementById("priority");

const dueDateInput = document.getElementById("dueDate");
function addTask(shouldSave = true) {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = document.createElement("li");
    task.dataset.priority = priorityInput.value;
    task.dataset.dueDate = dueDateInput.value;

    task.textContent = taskText;
    const priorityLabel = document.createElement("small");

priorityLabel.textContent = priorityInput.value;

priorityLabel.className = "priority-label";

task.appendChild(priorityLabel);
if (dueDateInput.value) {
    const dateLabel = document.createElement("small");

    dateLabel.textContent = dueDateInput.value;

    dateLabel.className = "date-label";

    task.appendChild(dateLabel);
}
    const editBtn = document.createElement("button");

editBtn.textContent = "Edit";
editBtn.className = "edit-btn";
    const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete";

deleteBtn.className = "delete-btn";
    task.addEventListener("click", function() {
    task.classList.toggle("completed");
    filterTasks(currentFilter);
    if (shouldSave) {
    saveTasks();
}
});
deleteBtn.addEventListener("click", function(event) {
    event.stopPropagation();
    task.remove();
    saveTasks();
});
editBtn.addEventListener("click", function(event) {
    event.stopPropagation();

    const updatedText = prompt(
        "Edit your task:",
        task.firstChild.textContent
    );

    if (updatedText !== null && updatedText.trim() !== "") {
        task.firstChild.textContent = updatedText.trim();
        saveTasks();
    }
});
    task.appendChild(editBtn);
    task.appendChild(deleteBtn);
    taskList.appendChild(task);

    taskInput.value = "";
    saveTasks();
}
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
function saveTasks() {
    const tasks = [];

    taskList.querySelectorAll("li").forEach(function(task) {
        tasks.push({
            text: task.firstChild.textContent,
           completed: task.classList.contains("completed"),
priority: task.dataset.priority,
dueDate: task.dataset.dueDate
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
    const tasks = JSON.parse(
        localStorage.getItem("tasks") || "[]"
    );

    tasks.forEach(function(savedTask) {
        priorityInput.value = savedTask.priority || "low";

dueDateInput.value = savedTask.dueDate || "";
        taskInput.value = savedTask.text;

        addTask(false);
        priorityInput.value = "low";
dueDateInput.value = "";

        if (savedTask.completed) {
            taskList.lastElementChild.classList.add("completed");
        }
    });
    saveTasks();
}
loadTasks();
let currentFilter = "all";

function filterTasks(filter) {
    currentFilter = filter;

    taskList.querySelectorAll("li").forEach(function(task) {
        const completed = task.classList.contains("completed");

        if (filter === "all") {
            task.style.display = "flex";
        } else if (filter === "completed") {
            task.style.display = completed ? "flex" : "none";
        } else {
            task.style.display = completed ? "none" : "flex";
        }
    });
}
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});