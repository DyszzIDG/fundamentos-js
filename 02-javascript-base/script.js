// 1. DATA: Array de objetos (Lo que recibirías de una Base de Datos)
const candidatos = [
    { id: 1, nombre: 'Ana', stack: 'React', experiencia: 3, disponible: true },
    { id: 2, nombre: 'Carlos', stack: 'Angular', experiencia: 1, disponible: false },
    { id: 3, nombre: 'Lucía', stack: 'React', experiencia: 5, disponible: true },
    { id: 4, nombre: 'Diego', stack: 'Node.js', experiencia: 2, disponible: true },
    { id: 5, nombre: 'Elena', stack: 'React', experiencia: 4, disponible: false },
];

console.log("--- ⚡️ PROCESANDO CANDIDATOS ---");

// 2. FILTER: Filtrar solo candidatos disponibles que sepan 'React'
// Sintaxis moderna: Arrow function + Destructuring directo ({ stack, disponible })
const candidatosReact = candidatos.filter(candidato => {
    return candidato.stack === 'React' && candidato.disponible === true;
});

console.log('1. Candidatos React Disponibles:', candidatosReact);

// 3. MAP: Transformar la lista para obtener solo un array con los nombres formateados
const listaNombres = candidatosReact.map(({ nombre, experiencia }) => {
    // Template Literals (usando comillas invertidas ` `)
    return `Desarrollador: ${nombre} (${experiencia} años de exp.)`;
});

console.log('2. Lista formateada para RRHH:', listaNombres);

// 4. REDUCE: Calcular el total de años de experiencia combinada de los candidatos contratables
const experienciaTotal = candidatosReact.reduce((total, candidato) => {
    return total + candidato.experiencia;
}, 0);

console.log(`3. Experiencia total acumulada: ${experienciaTotal} años.`);

/*agrega 2 nuevas funciones escritas por ti:

Reto A (filter): Crea una constante seniorDevs que filtre a los candidatos que tengan 3 o más años de experiencia, sin importar el stack. Imprímelo con console.log.
 


Reto B (find): Investiga en Google/MDN cómo funciona .find(). Usa .find() para buscar únicamente al candidato que tenga el id: 4 e imprime su nombre usando Template Literals (`El candidato 4 es: ${...}`).*/
const seniorDevs = candidatos.filter(candidato => candidato.experiencia >= 3);
console.log('4. Candidatos Senior:', seniorDevs);
//reto B
const candidatoCuatro = candidatos.find(candidato => candidato.id === 4);

// 3. Imprimimos usando Template Literals accesando a su propiedad .nombre
console.log(`5. El candidato 4 es: ${candidatoCuatro.nombre}`);
