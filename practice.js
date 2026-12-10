let tasks = [
    { title: "Learn JS", completed: false },
    { title: "Practise CSS", completed: true },
    { title: "Learn Python", completed: false }
];

//accessing the title
tasks.forEach((task) => {
    console.log(task.title)
});

//filtering the completed task
const completedTask = tasks.filter((task) => {
    return task.completed === true;
});

//adding new
tasks.push( {
    title:"Learn React", completed: false
});
console.log(tasks);

//pending task
const IncompletedTask = tasks.filter((task) => {
    return task.completed === false
});
console.log(IncompletedTask);