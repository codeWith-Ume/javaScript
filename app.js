let tasks = [
    { title: "Learn JS", completed: false },
    { title: "Practise CSS", completed: true },
    { title: "Learn Python", completed: false }
];

const taskList = document.getElementById("taskList");

tasks.forEach((task) => {
    const newList = document.createElement("li");
    newList.textContent = `${task.title} - ${task.completed ? "Completed" : "Pending"}`;
    taskList.appendChild(newList);
});