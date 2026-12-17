let tasks = [
    {
        id: 1,
        title: "Design Login Page",
        priority: "high",
        status: "todo",
        dueDate: "Dec 12, 2026"
    },
    {
        id: 2,
        title: "Create Wireframes",
        priority: "medium",
        status: "todo",
        dueDate: "Dec 14, 2026"
    },
    {
        id: 3,
        title: "Develop Homepage",
        priority: "high",
        status: "doing",
        dueDate: "Dec 15, 2026"
    },
    {
        id: 4,
        title: "Design Dashboard",
        priority: "low",
        status: "doing",
        dueDate: "Dec 17, 2026"
    },
    {
        id: 5,
        title: "Setup Project Repository",
        priority: "low",
        status: "done",
        dueDate: "Dec 08, 2026"
    },
    {
        id: 6,
        title: "Install Development Tools",
        priority: "medium",
        status: "done",
        dueDate: "Dec 09, 2026"
    }
];
const statuses = ["todo", "doing", "done"];
const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const priorityInput = document.getElementById("priority");
const board = document.getElementById("board");
function render() {
    for (let status of statuses) {
        const column = document.getElementById(status);
        column.innerHTML = "";
        const columnTasks = tasks.filter(task => task.status === status);
        document.getElementById(status + "-count").textContent =
            "(" + columnTasks.length + ")";
        for (let task of columnTasks) {
            const card = document.createElement("div");
            card.className = "task-card";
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
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo",
        dueDate: "Not set"
    };

    tasks.push(newTask);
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

    if (button.classList.contains("move-left")) {
        if (index > 0) {
            task.status = statuses[index - 1];
        }
    }
    else if (button.classList.contains("move-right")) {
        if (index < statuses.length - 1) {
            task.status = statuses[index + 1];
        }
    }
    else if (button.classList.contains("delete-btn")) {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks = tasks.filter(task => task.id !== id);
        }
    }
    render();
});
render();