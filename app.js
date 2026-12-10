let tasks = [
    { title: "Learn JS", completed: false },
    { title: "Practise CSS", completed: true },
    { title: "Learn Python", completed: false }
];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addTask");

tasks.forEach((task) => {
    const newList = document.createElement("li");
    newList.textContent = `${task.title} - ${task.completed ? "Completed" : "Pending"}`;
    taskList.appendChild(newList);
});
addButton.addEventListener("click", function() {
    console.log(taskInput.value);
});