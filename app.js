let tasks = [
    { title: "Learn JS", completed: false },
    { title: "Practise CSS", completed: true },
    { title: "Learn Python", completed: false }
];

//accessing the title
tasks.forEach((task) => {
    console.log(task.title);
});

//filterring the completedTask
const completedTask = tasks.filter((task) => {
    return task.completed === true;
});

//adding new task
tasks.push((task) => {
    title: "Learn Philosophy", completed; false
});

//filtering the pendingTask
const pendingTask = tasks.filter((task) => {
    task.completed === false;
});

//Selecting ul element
const taskList = document.getElementById("taskList");

//loop through each element
tasks.forEach((task) => {
    //create an li element
    const newList = document.createElement("li");

    //add text content
    newList.textContent = task.title;

    //append
    taskList = appendChild(newList);
});