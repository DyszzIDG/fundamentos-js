import { useState } from 'react';
import type { Desarrollador } from './types'; // ajusta la ruta si está en otra carpeta

interface Props {
    agregarDesarrollador: (dev: Desarrollador) => void;
}

export default function PerfilForm({ agregarDesarrollador }: Props) {
    // 1. ESTADO: cada input tiene su propio estado (formulario controlado)
    const [nombre, setNombre] = useState('');
    const [rol, setRol] = useState<'Frontend' | 'Backend' | 'Fullstack'>('Frontend');
    const [experiencia, setExperiencia] = useState(0);

    // 2. SUBMIT: se ejecuta al presionar el botón
    const manejarSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // ⚠️ CLAVE: evita que el navegador recargue la página

        const nuevoDev = {
            nombre,
            rol,
            experiencia,
            proyectos: [] // los proyectos se agregan después
        };

        try {
            // 3. POST: enviamos datos a la API
            const respuesta = await fetch('http://localhost:4000/desarrolladores', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }, // le decimos que enviamos JSON
                body: JSON.stringify(nuevoDev) // convertimos el objeto a texto JSON
            });

            const devCreado: Desarrollador = await respuesta.json();

            // 4. Actualizamos la lista en pantalla (¡SIN recargar!)
            agregarDesarrollador(devCreado);

            // 5. Limpiamos el formulario
            setNombre('');
            setExperiencia(0);

        } catch (error) {
            console.error('❌ Error al crear el desarrollador:', error);
        }
    };

    return (
        <form onSubmit={manejarSubmit} style={{
            display: 'flex', flexDirection: 'column', gap: '10px',
            border: '1px solid #ccc', borderRadius: '8px',
            padding: '1rem', marginBottom: '1.5rem'
        }}>
            <h2>➕ Nuevo Desarrollador</h2>

            <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)} // React sincroniza el input
                required
            />

            <select value={rol} onChange={(e) => setRol(e.target.value as typeof rol)}>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Fullstack">Fullstack</option>
            </select>

            <input
                type="number"
                placeholder="Años de experiencia"
                value={experiencia}
                onChange={(e) => setExperiencia(Number(e.target.value))}
                required
            />

            <button type="submit">Guardar</button>
        </form>
    );
}