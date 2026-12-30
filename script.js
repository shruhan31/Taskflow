let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
}
catch (error) {
    tasks = [];
}

const statuses = ["todo", "doing", "done"];

const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const priorityInput = document.getElementById("priority");
const board = document.getElementById("board");
const searchInput = document.getElementById("search-input");
const importBtn = document.getElementById("import-btn");
const importMessage = document.getElementById("import-message");
const columns = document.querySelectorAll(".column");

let draggedTaskId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getNextId() {
    let id = Date.now();

    while (tasks.some(task => task.id === id)) {
        id++;
    }

    return id;
}

function render() {
    const search = searchInput.value.trim().toLowerCase();

    for (let status of statuses) {
        const column = document.getElementById(status);
        column.innerHTML = "";

        const columnTasks = tasks.filter(task =>
            task.status === status &&
            task.title.toLowerCase().includes(search)
        );

        document.getElementById(status + "-count").textContent =
            "(" + columnTasks.length + ")";

        for (let task of columnTasks) {
            const card = document.createElement("div");
            card.className = "task-card";
            card.draggable = true;
            card.dataset.id = task.id;

            card.innerHTML = `
                <h3 class="task-title"></h3>
                <span class="priority-${task.priority}">
                    ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <p class="due-date">Due: ${task.dueDate}</p>
                <div class="task-buttons">
                    <button class="move-left" data-id="${task.id}"
                        aria-label="Move task left"
                        ${task.status === "todo" ? "disabled" : ""}>
                        ←
                    </button>
                    <button class="move-right" data-id="${task.id}"
                        aria-label="Move task right"
                        ${task.status === "done" ? "disabled" : ""}>
                        →
                    </button>
                    <button class="delete-btn" data-id="${task.id}">
                        Delete
                    </button>
                </div>
            `;

            card.querySelector(".task-title").textContent = task.title;
            column.appendChild(card);
        }
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();
    const priority = priorityInput.value;

    if (title === "") {
        alert("Please enter a task title");
        return;
    }

    const newTask = {
        id: getNextId(),
        title: title,
        priority: priority,
        status: "todo",
        dueDate: "Not set"
    };

    tasks.push(newTask);
    saveTasks();
    form.reset();
    render();
});

board.addEventListener("click", function(event) {
    const button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    const id = Number(button.dataset.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    const index = statuses.indexOf(task.status);
    let direction = "";

    if (button.classList.contains("move-left")) {
        if (index > 0) {
            task.status = statuses[index - 1];
            direction = "move-left";
        }
    }
    else if (button.classList.contains("move-right")) {
        if (index < statuses.length - 1) {
            task.status = statuses[index + 1];
            direction = "move-right";
        }
    }
    else if (button.classList.contains("delete-btn")) {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks = tasks.filter(task => task.id !== id);
        }
        else {
            return;
        }
    }

    saveTasks();
    render();

    if (direction !== "") {
        const movedCard = board.querySelector(
            `.task-card[data-id="${id}"]`
        );

        if (movedCard) {
            let nextButton = movedCard.querySelector("." + direction);

            if (nextButton.disabled) {
                nextButton = movedCard.querySelector(
                    ".task-buttons button:not(:disabled)"
                );
            }

            if (nextButton) {
                nextButton.focus();
            }
        }
    }
    else {
        taskInput.focus();
    }
});

board.addEventListener("dragstart", function(event) {
    const card = event.target.closest(".task-card");

    if (!card) {
        return;
    }

    draggedTaskId = Number(card.dataset.id);

    event.dataTransfer.setData("text/plain", card.dataset.id);
    event.dataTransfer.effectAllowed = "move";

    card.classList.add("dragging");
});

board.addEventListener("dragend", function() {
    clearDragStyles();
});

function clearDragStyles() {
    draggedTaskId = null;

    const draggingCard = document.querySelector(".dragging");

    if (draggingCard) {
        draggingCard.classList.remove("dragging");
    }

    for (let column of columns) {
        column.classList.remove("drag-over");
    }
}

for (let column of columns) {
    column.addEventListener("dragover", function(event) {
        if (draggedTaskId === null) {
            return;
        }

        event.preventDefault();
        event.dataTransfer.dropEffect = "move";

        column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", function(event) {
        if (!column.contains(event.relatedTarget)) {
            column.classList.remove("drag-over");
        }
    });

    column.addEventListener("drop", function(event) {
        event.preventDefault();

        const id = Number(event.dataTransfer.getData("text/plain"));

        if (draggedTaskId === null || id !== draggedTaskId) {
            clearDragStyles();
            return;
        }

        const task = tasks.find(task => task.id === id);

        if (task) {
            task.status = column.dataset.status;
            saveTasks();
        }

        clearDragStyles();
        render();
    });
}

searchInput.addEventListener("input", function() {
    render();
});

async function importTasks() {
    importBtn.disabled = true;
    importBtn.textContent = "Importing...";
    importMessage.textContent = "Importing sample tasks...";
    importMessage.className = "";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        for (let item of data) {
            const newTask = {
                id: getNextId(),
                title: item.title,
                priority: "medium",
                status: item.completed ? "done" : "todo",
                dueDate: "Not set"
            };

            tasks.push(newTask);
        }

        saveTasks();
        render();

        importMessage.textContent = "Sample tasks imported successfully!";
        importMessage.className = "success";
    }
    catch (error) {
        importMessage.textContent =
            "Unable to import tasks. Please check your internet connection and try again.";

        importMessage.className = "error";
    }
    finally {
        importBtn.disabled = false;
        importBtn.textContent = "Import Sample Tasks";
    }
}

importBtn.addEventListener("click", importTasks);

render();