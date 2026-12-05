// src/types.ts
export interface Proyecto {
    id: number;
    nombre: string;
    tecnologias: string[];
}

export interface Desarrollador {
    id: number;
    nombre: string;
    rol: 'Frontend' | 'Backend' | 'Fullstack';
    experiencia: number;
    proyectos: Proyecto[];
}