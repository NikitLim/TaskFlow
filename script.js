const tasks = [
    {
        id: 1,
        title: "Изучить TypeScript",
        priority: "high",
        deadline: "2026-12-25",
        status: "todo"
    },
    {
        id: 2,
        title: "Изучить React",
        priority: "medium",
        deadline: "2026-12-30",
        status: "in-progress"
    },
    {
        id: 3,
        title: "Изучить Redux",
        priority: "low",
        deadline: "2026-12-31",
        status: "done"
    },
    {
        id: 4,
        title: "Изучить Node.js",
        priority: "medium",
        deadline: "2026-12-28",
        status: "todo"
    }
];

const todo = [];
const inProgress = [];
const done = [];

function renderTasks() {
    const containerTaskTodo = document.getElementById("todo-card-container");
    const containerTaskInProgress = document.getElementById("in-progress-card-container");
    const containerTaskDone = document.getElementById("done-card-container");

    tasks.forEach(task => {
        let mainContainer;
        if (task.status === "todo") {
            mainContainer = containerTaskTodo;
            todo.push(task);
            const counterTodo = document.querySelector(".todo-text p");
            counterTodo.textContent = todo.length;
        }
        if (task.status === "in-progress") {
            mainContainer = containerTaskInProgress;
            inProgress.push(task);
            const counterInProgress = document.querySelector(".in-progress-text p");
            counterInProgress.textContent = inProgress.length;
        }
        if (task.status === "done") {
            mainContainer = containerTaskDone;
            done.push(task);
            const counterDone = document.querySelector(".done-text p");
            counterDone.textContent = done.length;
        }

        const progressText = document.getElementById("progress-text");
        progressText.textContent = `${done.length} из ${todo.length + inProgress.length + done.length}`;
        const progressBarFill = document.querySelector(".progress-bar-fill");
        const totalTasks = todo.length + inProgress.length + done.length;
        const progressPercentage = totalTasks > 0 ? (done.length / totalTasks) * 100 : 0;
        progressBarFill.style.width = `${progressPercentage}%`;
        addTask(mainContainer, task.title, task.priority, task.deadline, task.status);
        
    });
}

function addTask(mainContainer,title, priority, deadline, status) {
    const taskElement = document.createElement("div");
    taskElement.classList.add("task-card");
    mainContainer.append(taskElement);
    const img = document.createElement("img");
    img.src = "assets/grip.svg";
    img.alt = "grip";
    img.classList.add("grip-icon");
    taskElement.appendChild(img);
    const taskContent = document.createElement("div");
    taskElement.appendChild(taskContent);
    const taskTitle = document.createElement("h3");
    taskTitle.textContent = title;
    taskContent.appendChild(taskTitle);
    const taskDetails = document.createElement("div");
    taskDetails.classList.add("priority");
    taskContent.appendChild(taskDetails);
    const imgPriority = document.createElement("img");
    const priorityText = document.createElement("p");
    if (priority === "high") {
        imgPriority.src = "assets/flag-high.svg";
        imgPriority.alt = "high";
        priorityText.textContent = "Высокий";
    }
    if (priority === "medium") {
        imgPriority.src = "assets/flag-medium.svg";
        imgPriority.alt = "medium";
        priorityText.textContent = "Средний";
    }
    if (priority === "low") {
        imgPriority.src = "assets/flag-low.svg";
        imgPriority.alt = "low";
        priorityText.textContent = "Низкий";
    }
    taskDetails.appendChild(imgPriority);
    taskDetails.appendChild(priorityText);
    taskContent.appendChild(taskDetails);
    const taskActions = document.createElement("div");
    taskActions.classList.add("task-footer");
    taskElement.appendChild(taskActions);
    const imgCalendar = document.createElement("img");
    imgCalendar.src = "assets/calendar.svg";
    imgCalendar.alt = "calendar";
    taskActions.appendChild(imgCalendar);
    const deadlineText = document.createElement("p");
    deadlineText.textContent = deadline;
    taskActions.appendChild(deadlineText);
}

renderTasks();