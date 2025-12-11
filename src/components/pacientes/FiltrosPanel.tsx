'use client';

import { EstadoPaciente, ESTADOS_CONFIG, TipoCarnet, TIPOS_CARNET_CONFIG, FiltrosPaciente } from '@/types';

interface FiltrosPanelProps {
  filtros: FiltrosPaciente;
  onFiltrosChange: (filtros: FiltrosPaciente) => void;
  mostrarFiltroCarnet?: boolean;
}

export default function FiltrosPanel({
  filtros,
  onFiltrosChange,
  mostrarFiltroCarnet = true
}: FiltrosPanelProps) {
  const estados: (EstadoPaciente | 'todos')[] = [
    'todos',
    'en_proceso',
    'pendiente',
    'finalizado',
    'aprobado',
    'completado',
    'cancelado'
  ];

  const tiposCarnet: (TipoCarnet | 'todos')[] = ['todos', 'blanco', 'verde'];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Búsqueda */}
        <div className="flex-1">
          <label htmlFor="busqueda" className="block text-sm font-medium text-gray-700 mb-1">
            Buscar
          </label>
          <div className="relative">
            <input
              type="text"
              id="busqueda"
              placeholder="Nombre o cédula..."
              value={filtros.busqueda || ''}
              onChange={(e) => onFiltrosChange({ ...filtros, busqueda: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filtro por estado */}
        <div className="sm:w-48">
          <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-1">
            Estado
          </label>
          <select
            id="estado"
            value={filtros.estado || 'todos'}
            onChange={(e) => onFiltrosChange({ ...filtros, estado: e.target.value as EstadoPaciente | 'todos' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {estados.map((estado) => (
              <option key={estado} value={estado}>
                {estado === 'todos' ? 'Todos los estados' : ESTADOS_CONFIG[estado].label}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por tipo de carnet */}
        {mostrarFiltroCarnet && (
          <div className="sm:w-40">
            <label htmlFor="tipoCarnet" className="block text-sm font-medium text-gray-700 mb-1">
              Tipo Carnet
            </label>
            <select
              id="tipoCarnet"
              value={filtros.tipoCarnet || 'todos'}
              onChange={(e) => onFiltrosChange({ ...filtros, tipoCarnet: e.target.value as TipoCarnet | 'todos' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {tiposCarnet.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo === 'todos' ? 'Todos' : TIPOS_CARNET_CONFIG[tipo].label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Botón limpiar */}
        <div className="sm:self-end">
          <button
            onClick={() => onFiltrosChange({ estado: 'todos', busqueda: '', tipoCarnet: 'todos' })}
            className="w-full sm:w-auto px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>
  );
}
