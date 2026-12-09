let idCounter = 5;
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

function renderTasks(tasksToRender = tasks) {
    const containerTaskTodo = document.getElementById("todo-card-container");
    const containerTaskInProgress = document.getElementById("in-progress-card-container");
    const containerTaskDone = document.getElementById("done-card-container");

    containerTaskTodo.textContent = "";
    containerTaskInProgress.textContent = "";
    containerTaskDone.textContent = "";
    todo.length = 0;
    inProgress.length = 0;
    done.length = 0;

    tasksToRender.forEach(task => {
        let mainContainer;
        if (task.status === "todo") {
            mainContainer = containerTaskTodo;
            todo.push(task);
        }
        if (task.status === "in-progress") {
            mainContainer = containerTaskInProgress;
            inProgress.push(task);
        }
        if (task.status === "done") {
            mainContainer = containerTaskDone;
            done.push(task);
        }

        addTask(mainContainer, task.title, task.priority, task.deadline, task.status);
    });

    document.querySelector(".todo-text p").textContent = todo.length;
    document.querySelector(".in-progress-text p").textContent = inProgress.length;
    document.querySelector(".done-text p").textContent = done.length;

    progressBarFill();
}

function progressBarFill() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.status === "done").length;

    const progressPercentage = totalTasks > 0
        ? (completedTasks / totalTasks) * 100
        : 0;

    document.querySelector(".progress-bar-fill").style.width = `${progressPercentage}%`;
    document.getElementById("progress-text").textContent =
        `${completedTasks} из ${totalTasks}`;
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
    taskDetails.dataset.priority = priority;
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

    const taskActions = document.createElement("div");
    taskActions.classList.add("task-footer");
    taskElement.appendChild(taskActions);

    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu-div");
    taskActions.appendChild(menuDiv);

    const menuButton = document.createElement("button");
    menuButton.classList.add("menu-button");

    const menuIcon = document.createElement("img");
    menuIcon.src = "assets/menu.svg";
    menuIcon.alt = "menu";
    menuButton.appendChild(menuIcon);
    menuDiv.appendChild(menuButton);

    const dropdownMenu = document.createElement("div");
    dropdownMenu.classList.add("dropdown-menu");
    menuDiv.appendChild(dropdownMenu);

    const editButton = document.createElement("button");
    editButton.textContent = "Редактировать";
    dropdownMenu.appendChild(editButton);
    editButton.classList.add("edit-button");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";
    dropdownMenu.appendChild(deleteButton);
    dropdownMenu.hidden = true;
    deleteButton.classList.add("edit-button");

    const calendarDiv = document.createElement("div");
    calendarDiv.classList.add("calendar-div");
    menuDiv.appendChild(calendarDiv);

    const imgCalendar = document.createElement("img");
    imgCalendar.src = "assets/calendar.svg";
    imgCalendar.alt = "calendar";
    calendarDiv.appendChild(imgCalendar);

    const deadlineText = document.createElement("p");
    deadlineText.textContent = deadline;
    calendarDiv.appendChild(deadlineText);

    menuButton.addEventListener("click", () => {
        dropdownMenu.hidden = !dropdownMenu.hidden;
    });
}
const modalOverlay = document.querySelector(".modal-overlay");
const modalCloseButton = document.getElementById("modal-close-button");
modalCloseButton.addEventListener("click", () => {
    modalOverlay.style.display = "none";
});

const addTaskButton = document.getElementById("add-task-button");
addTaskButton.addEventListener("click", () => {
    modalOverlay.style.display = "flex";
});

const submitButton = document.getElementById("submit-button");
submitButton.addEventListener("click", () => {
    if(document.getElementById("task-title").value.trim() === "" || document.getElementById("task-deadline").value.trim() === "") {
        alert("Пожалуйста, заполните все поля формы.");
        return;
    }
    modalOverlay.style.display = "none";
});

const newTaskForm = document.getElementById("new-task-form");
newTaskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addNewTask(
        newTaskForm.elements["title"].value, 
        newTaskForm.elements["priority"].value, 
        newTaskForm.elements["deadline"].value
    );
});

function addNewTask(title, priority, deadline) {
    const newTask = {
        id: idCounter++,
        title: title,
        priority: priority,
        deadline: deadline,
        status: "todo"
    };
    tasks.push(newTask);
    renderSearchResults();
}

const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", renderSearchResults);

function renderSearchResults() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filteredTasks = tasks.filter((task) => {
        return task.title.toLowerCase().includes(searchTerm);
    });
    renderTasks(filteredTasks);
}

function menuButtonClickHandler(event) {

}


renderTasks();
