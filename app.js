// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add task function
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    li.textContent = taskText;

    // Add task to the list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}

// Button click event
addTaskBtn.addEventListener("click", addTask);

console.log("Add Task feature loaded!");