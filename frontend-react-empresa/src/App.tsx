import { useEffect, useState } from 'react';
import type { Desarrollador } from './types';
import PerfilCard from './PerfilCard';      // ajusta ruta si hace falta
import PerfilForm from './PerfilForm';      // ajusta ruta si hace falta

function App() {
    const [desarrolladores, setDesarrolladores] = useState<Desarrollador[]>([]);

    useEffect(() => {
        fetch('http://localhost:4000/desarrolladores')
            .then((res) => res.json())
            .then((data) => setDesarrolladores(data));
    }, []);

    // ⭐ LA MAGIA: mira el spread operator (...) — es INMUTABILIDAD en acción
    const agregarDesarrollador = (dev: Desarrollador) => {
        setDesarrolladores([...desarrolladores, dev]);
    };

    return (
        <main style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <h1>👨‍💻 Gestor de Perfiles</h1>

            {/* El estado vive en App, pero el hijo lo actualiza vía prop */}
            <PerfilForm agregarDesarrollador={agregarDesarrollador} />

            {desarrolladores.map((dev) => (
                <PerfilCard
                    key={dev.id}
                    nombre={dev.nombre}
                    rol={dev.rol}
                    experiencia={dev.experiencia}
                    proyectos={dev.proyectos}
                />
            ))}
        </main>
    );
}

export default App;