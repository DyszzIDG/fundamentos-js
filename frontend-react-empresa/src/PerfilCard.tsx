import type { Desarrollador } from './types';

interface Proyecto {
  id: number;
  nombre: string;
  tecnologias: string[];
}

interface Props {
  nombre: string;
  rol: string;
  experiencia: number;
  proyectos: Proyecto[];
}

export default function PerfilCard({ nombre, rol, experiencia, proyectos }: Props) {
  return (
    <article style={{ 
      border: '1px solid #ccc', 
      padding: '1rem', 
      borderRadius: '8px', 
      marginBottom: '1rem' 
    }}>
      <h3>{nombre}</h3>
      <p><strong>Rol:</strong> {rol}</p>
      <p><strong>Experiencia:</strong> {experiencia} años</p>

      {/* MAP EXTERIOR: recorre los proyectos */}
      {proyectos.map((proyecto) => (
        <div key={proyecto.id} style={{ marginBottom: '1rem' }}>
          <h4>📁 {proyecto.nombre}</h4>

          {/* MAP INTERIOR: recorre las tecnologías de ESTE proyecto */}
          <ul style={{ display: 'flex', gap: '8px', listStyle: 'none', padding: 0 }}>
            {proyecto.tecnologias.map((tech) => (
              <li key={tech} style={{ 
                background: '#eef2ff', 
                color: '#6366f1', 
                padding: '4px 10px', 
                borderRadius: '20px', 
                fontSize: '0.8rem' 
              }}>
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}