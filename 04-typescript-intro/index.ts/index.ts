// 1. Tipos Básicos (TypeScript infiere el tipo o se lo decimos explícitamente)
let nombreDev: string = "Tu Nombre";
let anosExperiencia: number = 1;
let buscaTrabajo: boolean = true;

// 2. Interfaces (La estructura de un Objeto en TS) - ¡Esto te lo van a pedir SIEMPRE!
interface Proyecto {
    id: number;
    nombre: string;
    tecnologias: string[]; // Array de strings
    esOpenSource?: boolean; // El signo '?' significa que es OPCIONAL
}

interface Desarrollador {
    id: number;
    nombre: string;
    rol: 'Frontend' | 'Backend' | 'Fullstack'; // Literal types (solo permite estos 3 valores)
    proyectos: Proyecto[];
    empresaDeseada?: Empresa;
}

interface Empresa {
    nombre: string;
    remoto: boolean;
    salarioMinimo: number;
}

// 3. Uso de la Interface
const devJunior: Desarrollador = {
    id: 1,
    nombre: nombreDev,
    rol: 'Fullstack', // Si pones 'Diseñador', TS te dará un ERROR en rojo de inmediato
    proyectos: [
        {
            id: 101,
            nombre: 'Card Perfil HTML/CSS',
            tecnologias: ['HTML', 'CSS', 'Flexbox']
        }
    ],
    empresaDeseada: {
        nombre: 'Platzi',
        remoto: true,
        salarioMinimo: 5000
    }
};

// 4. Funciones Tipadas (Definimos tipos de entrada y tipo de retorno)
function agregarProyecto(dev: Desarrollador, nuevoProyecto: Proyecto): Desarrollador {
    return {
        ...dev,
        proyectos: [...dev.proyectos, nuevoProyecto]
    };
}

// Probando la función
const nuevoProy: Proyecto = {
    id: 102,
    nombre: 'Consumo API Asíncrono',
    tecnologias: ['JS', 'Async/Await', 'Fetch'],
    esOpenSource: true
};

const devActualizado = agregarProyecto(devJunior, nuevoProy);

console.log("--- PERFIL EN TYPESCRIPT ---");
console.log(JSON.stringify(devActualizado, null, 2));