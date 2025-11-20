/*
Ejercicio: Crea un sistema de gestión de tareas (todo list) usando closures para mantener el estado privado. 
Implementa funciones para agregar tareas, marcar como completadas, filtrar por estado, y obtener estadísticas. 
Usa arrow functions donde sea apropiado y parámetros avanzados.
*/

const GestorTareas = () => {
    // 1. Estado privado
    let tareas = [];
    let cont = 0;

    // Función para agregar una tarea
    return {

        agregarTarea: (descripcion) => {
            const tarea = {
                id: ++cont,
                descripcion,
                completada: false
            };
            tareas.push(tarea);
            return tarea;
        },

        // Función para marcar una tarea como completada
        marcarCompletada: (id) => {
            const tarea = tareas.find(t => t.id === id);
            if (tarea) {
                tarea.completada = true;
                return true;
            }
            return false;
        },

        // Función para filtrar tareas por estado
        filtrarTareas: (completada = null) => {
            if (completada === null) {
                return tareas;
            }
            return tareas.filter(t => t.completada === completada);
        },

        // Función para obtener estadísticas
        obtenerEstadisticas: () => {
            const total = tareas.length;
            const completadas = tareas.filter(t => t.completada).length;
            const pendientes = total - completadas;
            return {
                total,
                completadas,
                pendientes
            };
        },

        mostrarTareas: () => {
            console.log('\n--- Lista de Tareas ---');
            if (tareas.length === 0) {
                console.log('No hay tareas disponibles.');
                return;
            }
            tareas.forEach(tarea => {
                const estado = tarea.completada ? 'Completada' : 'Pendiente';
                console.log(`ID: ${tarea.id} | Descripción: ${tarea.descripcion} | Estado: ${estado}`);
            });
        }

        // Fin del return

    };
}

// Ejemplo de uso
const gestor = GestorTareas();  
gestor.agregarTarea("Comprar leche");
gestor.agregarTarea("Estudiar JavaScript");
gestor.agregarTarea("Hacer ejercicio");
gestor.agregarTarea("Dejar de comer comida chatarra xd");

gestor.mostrarTareas();

//Marcar tareas como completada
gestor.marcarCompletada(1);
gestor.marcarCompletada(3);

gestor.mostrarTareas();

//Estadísticas  

const estadisticas = gestor.obtenerEstadisticas();
console.log('--- Estadísticas ---');
console.log(`Total de Tareas: ${estadisticas.total}`);
console.log(`Completadas: ${estadisticas.completadas}`);
console.log(`Pendientes: ${estadisticas.pendientes}`);
console.log('--------------------\n');


//Tareas completadas
const tareasCompletadas = gestor.filtrarTareas(true);
console.log("\n Tareas completadas \n",tareasCompletadas);

//Tareas pendientes
const tareasPendientes = gestor.filtrarTareas(false);
console.log("\n Tareas pendientes \n",tareasPendientes);

