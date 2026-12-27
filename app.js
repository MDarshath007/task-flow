const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Complete task
    span.addEventListener("click", function () {
        li.classList.toggle("completed");
        applyFilter();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    applyFilter();
}

// Filter tasks
function applyFilter() {
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
        const isCompleted = task.classList.contains("completed");

        if (currentFilter === "all") {
            task.style.display = "flex";
        }
        else if (currentFilter === "active") {
            task.style.display = isCompleted ? "none" : "flex";
        }
        else if (currentFilter === "completed") {
            task.style.display = isCompleted ? "flex" : "none";
        }
    });
}

// Filter button events
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        applyFilter();
    });
});

// Add task button event
addTaskBtn.addEventListener("click", addTask);

console.log("TaskFlow filter feature loaded!");