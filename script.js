function loadTasks() {

    const listaTareas = document.getElementById("listaTareas");

    listaTareas.innerHTML = "";

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(task) {

        if (typeof task === "string") {
            task = {
                text: task,
                completed: false
            };
        }

        crearElementoTarea(task);

    });
}

function crearElementoTarea(task) {

    const listaTareas = document.getElementById("listaTareas");

    const li = document.createElement("li");
    li.classList.add("tarea");

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");

    span.textContent = task.text;

    if (task.completed) {
        span.classList.add("completada");
    }

    checkbox.addEventListener("change", function() {

        span.classList.toggle("completada", checkbox.checked);

        updateLocalStorage();

    });

    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btnEliminar");

    btnEliminar.addEventListener("click", function() {

        li.remove();

        updateLocalStorage();

    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnEliminar);

    listaTareas.appendChild(li);

}

function addTask() {

    const inputTarea = document.getElementById("inputTarea");

    const tarea = inputTarea.value.trim();

    if (tarea === "") {

        alert("Debes escribir una tarea");

        return;
    }

    const nuevaTarea = {
        text: tarea,
        completed: false
    };

    crearElementoTarea(nuevaTarea);

    updateLocalStorage();

    inputTarea.value = "";

    inputTarea.focus();

}

function updateLocalStorage() {

    const listaTareas = document.getElementById("listaTareas");

    const tasks = Array.from(listaTareas.querySelectorAll("li"))
        .map(function(li) {

            return {
                text: li.querySelector("span").textContent,
                completed: li.querySelector("input").checked
            };

        });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

const btnAgregar = document.getElementById("btnAgregar");

btnAgregar.addEventListener("click", addTask);

const inputTarea = document.getElementById("inputTarea");

inputTarea.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

document.addEventListener("DOMContentLoaded", loadTasks);