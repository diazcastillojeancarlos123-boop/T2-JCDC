document.addEventListener("DOMContentLoaded", () => {

    const btnAgregar = document.getElementById("add-task-btn");
    const pendingList = document.getElementById("pending-tasks");
    const completedList = document.getElementById("completed-tasks");
    const pendingCount = document.getElementById("pending-count");
    const completedCount = document.getElementById("completed-count");

    function updateCounts() {
        pendingCount.textContent = pendingList.children.length;
        completedCount.textContent = completedList.children.length;
    }

    function createTask(description, priority) {
        const div = document.createElement("div");
        div.classList.add("task-item");

        div.innerHTML = `
            ${description} – <strong>Prioridad: ${priority}</strong>
        `;

        div.addEventListener("click", () => {
            if (div.classList.contains("completed")) {
                div.classList.remove("completed");
                pendingList.appendChild(div);
            } else {
                div.classList.add("completed");
                completedList.appendChild(div);
            }
            updateCounts();
        });

        return div;
    }

    btnAgregar.addEventListener("click", () => {

        // 1. Primer prompt: descripción
        const descripcion = prompt("Descripción:");
        if (descripcion === null) return;
        if (descripcion.trim() === "") {
            alert("La descripción no puede estar vacía.");
            return;
        }

        // 2. Segundo prompt: prioridad
        const prioridad = prompt("Prioridad (Alta, Media, Baja):");
        if (prioridad === null) return;

        const prioridadClean = prioridad.trim().toLowerCase();

        if (!["alta", "media", "baja"].includes(prioridadClean)) {
            alert("Prioridad inválida. Usa: Alta, Media o Baja.");
            return;
        }

        const prioridadFinal = prioridadClean.charAt(0).toUpperCase() + prioridadClean.slice(1);

        const tarea = createTask(descripcion, prioridadFinal);
        pendingList.appendChild(tarea);
        updateCounts();
    });

    updateCounts();
});
