import { estudiantes } from "./students.js";
import { calcularPromedio } from "./grandes.js";

function obtenerEstado(promedio){
    if (promedio >=3) {
        return "aprovado";
    } else {
        return "reprovado"
    }
}

for (let i = 0; i < estudiantes.length; i++) {
    const promedio = calcularPromedio(estudiantes[i].notas);
    const estado = obtenerEstado(promedio);
    console.log(`${estudiantes[i].nombre} ${promedio.toFixed(1)} ${estado}`)
}
