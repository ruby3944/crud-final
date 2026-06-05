function agregarTarea() {
    let tarea = document.getElementById("tarea").value;

    if (tarea == "") {
        alert("Escribe una tarea");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${tarea}</span>
        <button onclick="editarTarea(this)">Editar</button>
        <button onclick="eliminarTarea(this)">Eliminar</button>
    `;

    document.getElementById("lista").appendChild(li);

    document.getElementById("tarea").value = "";
}

function eliminarTarea(boton) {
    boton.parentElement.remove();
}

function editarTarea(boton) {
    let nuevaTarea = prompt(
        "Editar tarea:",
        boton.parentElement.querySelector("span").textContent
    );

    if (nuevaTarea != null && nuevaTarea != "") {
        boton.parentElement.querySelector("span").textContent = nuevaTarea;
    }
}