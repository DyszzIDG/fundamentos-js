import type { Proyecto } from './types';

interface Props {
  id: number;
  nombre: string;
  rol: string;
  experiencia: number;
  proyectos?: Proyecto[];
  onDelete: (id: number) => void;
}

export default function PerfilCard({ id, nombre, rol, experiencia, proyectos, onDelete }: Props) {
  return (
    <article className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{nombre}</h3>
            <span className="inline-block mt-1 px-3 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200">
              {rol}
            </span>
          </div>
          <span className="text-sm text-slate-500 font-medium bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
            {experiencia} {experiencia === 1 ? 'año' : 'años'} exp.
          </span>
        </div>

        {/* Chips de Proyectos */}
        <div className="pt-2">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Proyectos
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {(proyectos || []).length > 0 ? (
              proyectos?.map((p) => (
                <span
                  key={p.id}
                  className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md"
                >
                  {p.nombre}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Sin proyectos</span>
            )}
          </div>
        </div>
      </div>

      {/* Botón Eliminar */}
      <button
        onClick={() => onDelete(id)}
        className="mt-6 w-full py-2 px-4 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-600 hover:text-white transition"
      >
        Eliminar
      </button>
    </article>
  );
}