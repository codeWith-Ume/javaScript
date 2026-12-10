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

