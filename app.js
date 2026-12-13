let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    { title: "Learn JS", completed: false },
    { title: "Practise CSS", completed: true },
    { title: "Learn Python", completed: false }
];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addTask");

tasks.forEach((task) => {
    const newList = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    newList.appendChild(checkbox);
    newList.appendChild(document.createTextNode(task.title));


    newList.textContent = `${task.title} - ${task.completed ? "Completed" : "Pending"}`;
    taskList.appendChild(newList);
});

addButton.addEventListener("click", function() {

    let newTask = {
        title: taskInput.value,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    const newList = document.createElement("li");
    newList.textContent = newTask.title;

    taskList.appendChild(newList);
    taskInput.value = "";
});

let themeButton = document.getElementById("themeButton");

let savedTheme = localStorage.getItem("theme");

if (savedTheme == "dark") {
    document.body.classList.add("dark");
}

themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

document.addEventListener("keydown", function(event) {
    alert(event.key);
});
