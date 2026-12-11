let button = document.getElementById("themeButton");

button.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.textContent = "Turn OFF Dark Mode";
    } else {
        button.textContent = "Turn ON Dark Mode";
    }

});