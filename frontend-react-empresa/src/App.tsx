import { useEffect, useState } from 'react';

interface Proyecto {
  id: number;
  nombre: string;
  tecnologias: string[];
  esOpenSource?: boolean;
}

interface Desarrollador {
  id: number;
  nombre: string;
  rol: 'Frontend' | 'Backend' | 'Fullstack';
  experiencia: number;
  proyectos: Proyecto[];
  empresaDeseada?: {
    nombre: string;
    remoto: boolean;
    salarioMinimo: number;
  };
}

function App() {
  const [desarrolladores, setDesarrolladores] = useState<Desarrollador[]>([]);

  useEffect(() => {
    fetch('http://localhost:3002/desarrolladores')
      .then((res) => res.json())
      .then((data) => setDesarrolladores(data));
  }, []);

  return (
    <main style={{ padding: '2rem' }}>
      <h1>👨‍💻 Gestor de Perfiles</h1>
      {desarrolladores.map((dev) => (
        <article key={dev.id}>
          <h3>{dev.nombre}</h3>
          <p>Rol: {dev.rol}</p>
          <p>Experiencia: {dev.experiencia} años</p>
        </article>
      ))}
    </main>
  );
}

export default App;