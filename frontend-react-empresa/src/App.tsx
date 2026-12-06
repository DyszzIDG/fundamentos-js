import { useEffect, useState } from 'react';
import type { Desarrollador } from './types';
import PerfilCard from './PerfilCard';
import PerfilForm from './PerfilForm';

function App() {
  const [desarrolladores, setDesarrolladores] = useState<Desarrollador[]>([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/desarrolladores')
      .then((res) => res.json())
      .then((data) => setDesarrolladores(data));
  }, []);

  const agregarDesarrollador = (dev: Desarrollador) => {
    setDesarrolladores([...desarrolladores, dev]);
  };

  const eliminarCandidato = async (id: number) => {
    const respuesta = await fetch(`http://localhost:4000/desarrolladores/${id}`, {
      method: 'DELETE',
    });

    if (respuesta.ok) {
      setDesarrolladores(desarrolladores.filter((dev) => dev.id !== id));
    } else {
      alert('Error al eliminar');
    }
  };

  // Filtro en tiempo real
  const desarrolladoresFiltrados = desarrolladores.filter(
    (dev) =>
      dev.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      dev.rol.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Encabezado */}
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-indigo-600 tracking-tight">
            Panel de Candidatos
          </h1>
          <p className="text-slate-600">
            Gestión y seguimiento de desarrolladores en tiempo real
          </p>
        </header>

        {/* Formulario */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Añadir Candidato
          </h2>
          <PerfilForm agregarDesarrollador={agregarDesarrollador} />
        </div>

        {/* Barra de búsqueda */}
        <div className="space-y-2">
          <input
            type="text"
            placeholder="🔍 Buscar por nombre o rol (ej. React, Frontend)..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
          <p className="text-sm text-slate-500">
            Mostrando {desarrolladoresFiltrados.length} de {desarrolladores.length} candidatos
          </p>
        </div>

        {/* Grid de Candidatos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {desarrolladoresFiltrados.map((dev) => (
            <PerfilCard
              key={dev.id}
              id={dev.id}
              nombre={dev.nombre}
              rol={dev.rol}
              experiencia={dev.experiencia}
              proyectos={dev.proyectos}
              onDelete={eliminarCandidato}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;