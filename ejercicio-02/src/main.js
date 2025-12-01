import Task from "./models/Task.js";
const tarea = new Task("Estudiar JavaScript");
console.log(tarea);
tarea.marcarCompletada();
console.log(tarea);