'use client';

import { HistorialCambio, ESTADOS_CONFIG } from '@/types';
import { formatDate } from '@/lib/utils';

interface HistorialCambiosProps {
  historial: HistorialCambio[];
  maxItems?: number;
}

export default function HistorialCambios({
  historial,
  maxItems
}: HistorialCambiosProps) {
  // Ordenar por fecha más reciente primero
  const historialOrdenado = [...historial].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );

  const historialMostrar = maxItems
    ? historialOrdenado.slice(0, maxItems)
    : historialOrdenado;

  if (historial.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay historial de cambios
      </div>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {historialMostrar.map((cambio, idx) => {
          const esUltimo = idx === historialMostrar.length - 1;
          const configNuevo = ESTADOS_CONFIG[cambio.estadoNuevo];
          const configAnterior = cambio.estadoAnterior
            ? ESTADOS_CONFIG[cambio.estadoAnterior]
            : null;

          return (
            <li key={cambio.id}>
              <div className="relative pb-8">
                {/* Línea conectora */}
                {!esUltimo && (
                  <span
                    className="absolute left-4 top-8 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                )}

                <div className="relative flex items-start space-x-3">
                  {/* Icono del estado */}
                  <div
                    className={`relative flex h-8 w-8 items-center justify-center rounded-full ${configNuevo.bgColor} ring-8 ring-white`}
                  >
                    <svg
                      className={`h-4 w-4 ${configNuevo.color}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div>
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{cambio.usuarioNombre}</span>
                        {' cambió el estado '}
                        {configAnterior && (
                          <>
                            de{' '}
                            <span className={`font-medium ${configAnterior.color}`}>
                              {configAnterior.label}
                            </span>
                            {' '}
                          </>
                        )}
                        a{' '}
                        <span className={`font-medium ${configNuevo.color}`}>
                          {configNuevo.label}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {formatDate(cambio.fecha)}
                      </p>
                    </div>

                    {cambio.observacion && (
                      <p className="mt-2 text-sm text-gray-600 bg-gray-50 rounded p-2">
                        &quot;{cambio.observacion}&quot;
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {maxItems && historial.length > maxItems && (
        <p className="text-center text-sm text-gray-500 mt-4">
          +{historial.length - maxItems} cambios anteriores
        </p>
      )}
    </div>
  );
}
