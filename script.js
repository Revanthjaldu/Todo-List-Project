
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update dashboard
function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(task => task.completed).length;
    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
}

// Display tasks
function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Task name
        let span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#aaa";
        }

        // Mark completed
        checkbox.onchange = function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
            searchTasks();
        };

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            let newName = prompt("Enter new task name:", task.name);

            if (newName !== null && newName.trim() !== "") {
                tasks[index].name = newName.trim();
                saveTasks();
                displayTasks();
                searchTasks();
            }
        };

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
            searchTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateStats();
}

// Add task
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter your task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    saveTasks();
    displayTasks();

    input.value = "";
    searchTasks();
}

// Clear all tasks
function clearAllTasks() {
    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        saveTasks();
        displayTasks();
        searchTasks();
    }
}

// Search tasks
function searchTasks() {
    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    let taskItems = document.querySelectorAll("#taskList li");
    let visibleCount = 0;

    taskItems.forEach(function(item) {
        let taskName = item
            .querySelector("span")
            .textContent.toLowerCase();

        if (taskName.includes(searchValue)) {
            item.style.display = "flex";
            visibleCount++;
        } else {
            item.style.display = "none";
        }
    });

    let notFound = document.getElementById("notFound");

    notFound.style.display =
        visibleCount === 0 ? "block" : "none";
}

// Initial display
displayTasks();




