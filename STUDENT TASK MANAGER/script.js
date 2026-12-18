const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskButton = document.getElementById("task-button");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completeCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");
const sortButton = document.getElementById("sort-btn");

const allTaskButton = document.getElementById("all-tasks-btn");
const completedButton = document.getElementById("completed-btn");
const pendingButton = document.getElementById("pending-btn");

let tasks = JSON.parse(localStorage.getItem("studyflowTasks")) || [];


const priorityOrder = {
    high: 1,
    medium: 2,
    low: 3
};

let sortBy = "priority";
let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("studyflowTasks", JSON.stringify(tasks));
}

taskButton.addEventListener('click', addTaskList);

function addTaskList() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("please enter a task.");
        return;
    }

    const dueDate = taskDate.value;
    const priority = taskPriority.value;


    const newTask = {
        id: Date.now(),
        title: taskText,
        dueDate: dueDate,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
}


function renderTasks() {

    taskList.innerHTML = "";

    let tasksToShow;

    if (sortBy === "priority") {

        tasksToShow = [...tasks].sort(function (firstTask, secondTask) {

            return priorityOrder[firstTask.priority] - priorityOrder[secondTask.priority];

        });
    } else {
        tasksToShow = [...tasks].sort(function (firstTask, secondTask) {
            return secondTask.id - firstTask.id;
        });
    }



    tasksToShow.forEach(function (task) {

        const taskCard = document.createElement("div");

        taskCard.classList.add("taskCard");

        taskCard.innerHTML = `
        <p>
        <input type="checkbox" data-id="${task.id}" class="task-check" ${task.completed ? "checked" : ""} > 
        Tittle: ${task.title}
        </p>
        <p> DueDate: ${task.dueDate || "No due Date"}</p>
        <p>Priority: ${task.priority}</p>
        <button class="delete-btn"  data-id="${task.id}"> Delete </button>
        `;

        taskList.appendChild(taskCard);
    });

    updateTaskCount();
}


function updateTaskCount() {

    const allTask = document.querySelectorAll(".taskCard");
    const completedTasks = document.querySelectorAll(".taskCard.completed-task");

    totalCount.textContent = allTask.length;
    completeCount.textContent = completedTasks.length;
    pendingCount.textContent = allTask.length - completedTasks.length;
}


function filterTask(filter) {
    currentFilter = filter;
    renderTasks();
}

allTaskButton.addEventListener("click", function () {
    filterTask("all");
});

completedButton.addEventListener("click", function () {
    filterTask("completed");
});

pendingButton.addEventListener("click", function () {
    filterTask("pending");
});
sortButton.addEventListener("click", function () {
    if (sortBy === "priority") {
        sortBy = "newest";
        sortButton.textContent = "sort: Newest";
    } else {
        sortBy = "priority";
        sortButton.textContent = "sort: Priority";
    }

    renderTasks();
});

renderTasks();

console.log(tasks);


taskList.addEventListener("click", function (event) {
    console.log(event.target);

    if (event.target.classList.contains("delete-btn")) {
        console.log("delete button is clicked");

        const taskId = Number(event.target.dataset.id);
        console.log(taskId);

        tasks = tasks.filter(function (oneTask) {
            return oneTask.id !== taskId;
        });

        saveTasks();
        renderTasks();
    }
});


taskList.addEventListener("change", function (event) {
    console.log(event.target);

    if (event.target.classList.contains("task-check")) {
        const taskChecked = Number(event.target.dataset.id);
        console.log(taskChecked);

        const selectedTask = tasks.find(function (oneTask) {
            return oneTask.id === taskChecked;
        });

        if (selectedTask) {
            selectedTask.completed = event.target.checked;
            saveTasks();
            renderTasks();
        }
    }
});

