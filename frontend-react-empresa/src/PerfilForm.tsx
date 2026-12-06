import { useState } from 'react';
import type { Desarrollador } from './types';

interface Props {
  agregarDesarrollador: (dev: Desarrollador) => void;
}

export default function PerfilForm({ agregarDesarrollador }: Props) {
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState<'Frontend' | 'Backend' | 'Fullstack'>('Frontend');
  const [experiencia, setExperiencia] = useState(0);

  const manejarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nuevoDev = { nombre, rol, experiencia };

    try {
      const respuesta = await fetch('http://localhost:4000/desarrolladores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoDev),
      });

      const devCreado: Desarrollador = await respuesta.json();
      agregarDesarrollador(devCreado);

      setNombre('');
      setExperiencia(0);
    } catch (error) {
      console.error('Error al crear:', error);
    }
  };

  return (
    <form onSubmit={manejarSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="px-3.5 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition"
        />

        <select
          value={rol}
          onChange={(e) => setRol(e.target.value as typeof rol)}
          className="px-3.5 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white transition"
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Fullstack">Fullstack</option>
        </select>

        <input
          type="number"
          placeholder="Años de experiencia"
          value={experiencia || ''}
          onChange={(e) => setExperiencia(Number(e.target.value))}
          required
          min="0"
          className="px-3.5 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-sm transition"
      >
        Guardar Candidato
      </button>
    </form>
  );
}