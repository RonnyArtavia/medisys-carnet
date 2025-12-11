'use client';

import Link from 'next/link';
import { Paciente, TIPOS_CARNET_CONFIG } from '@/types';
import EstadoBadge from './EstadoBadge';
import { formatDate } from '@/lib/utils';

interface PacienteCardProps {
  paciente: Paciente;
  baseUrl: string;
  showActions?: boolean;
}

export default function PacienteCard({
  paciente,
  baseUrl,
  showActions = true
}: PacienteCardProps) {
  const tipoConfig = TIPOS_CARNET_CONFIG[paciente.tipoCarnet];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        {/* Foto o avatar */}
        <div className="flex-shrink-0">
          {paciente.foto ? (
            <img
              src={paciente.foto}
              alt={`Foto de ${paciente.nombre}`}
              className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center border-2 border-gray-200">
              <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
        </div>

        {/* Info principal */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900 truncate">
                {paciente.nombre} {paciente.apellidos}
              </h3>
              <p className="text-sm text-gray-500">{paciente.cedula}</p>
            </div>
            <EstadoBadge estado={paciente.estado} size="sm" />
          </div>

          {/* Tipo de carnet */}
          <div className="mt-2 flex items-center gap-2">
            <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded ${tipoConfig.bgColor} ${tipoConfig.color}`}>
              {tipoConfig.label}
            </span>
            <span className="text-xs text-gray-400">
              {formatDate(paciente.fechaActualizacion)}
            </span>
          </div>

          {/* Observaciones si existen */}
          {paciente.observaciones && (
            <p className="mt-2 text-xs text-gray-500 line-clamp-1">
              {paciente.observaciones}
            </p>
          )}
        </div>
      </div>

      {/* Acciones */}
      {showActions && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
          <Link
            href={`${baseUrl}?id=${paciente.id}`}
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Ver detalle
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
