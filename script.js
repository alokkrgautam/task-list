// constants declared for input button and task list area
const taskInput = document.querySelector("#newtask input");
const taskSection = document.querySelector('.tasks');

// listener for the Enter key. Used to add a new task.
taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        createTask();
    }
});

// the onclick event for the 'Add' button
document.querySelector('#push').onclick = function () {
    createTask();
}

// the function that creates a task
function createTask() {
    if (taskInput.value.trim() === "") {
        alert("The task field is blank. Enter a task name and try again.");
        return;
    }

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const label = document.createElement("label");
    label.id = "taskname";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => updateTask(checkbox));

    const p = document.createElement("p");
    p.textContent = taskInput.value;

    label.appendChild(checkbox);
    label.appendChild(p);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => taskDiv.remove());

    taskDiv.appendChild(label);
    taskDiv.appendChild(delBtn);

    taskSection.appendChild(taskDiv);

    taskInput.value = ""; // clear input
}

// function to update task completion (strikethrough style)
function updateTask(task) {
    let taskItem = task.parentElement.lastElementChild;
    if (task.checked) {
        taskItem.classList.add("checked");
    } else {
        taskItem.classList.remove("checked");
    }
}