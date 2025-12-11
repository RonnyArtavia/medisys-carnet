'use client';

import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { PacienteCard } from '@/components/pacientes';
import { ESTADOS_CONFIG } from '@/types';

export default function MedicoDashboard() {
  const { usuario } = useAuth();
  const { pacientes, getConteosPorEstado } = usePacientes();
  const conteos = getConteosPorEstado();

  // Solo pacientes finalizados (pendientes de aprobación médica)
  const pacientesFinalizados = pacientes.filter(p => p.estado === 'finalizado');
  // Pacientes aprobados (pendientes de impresión)
  const pacientesAprobados = pacientes.filter(p => p.estado === 'aprobado');

  return (
    <DashboardLayout allowedRoles={['medico']}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Bienvenido, {usuario?.nombre}
        </h1>
        <p className="text-gray-600 mt-1">
          Panel de aprobación y emisión de carnets
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-700">{conteos.finalizado}</p>
              <p className="text-sm text-purple-600">Pendientes de Aprobación</p>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-700">{conteos.aprobado}</p>
              <p className="text-sm text-emerald-600">Aprobados (sin imprimir)</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-700">{conteos.completado}</p>
              <p className="text-sm text-green-600">Carnets Emitidos</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-700">
                {conteos.en_proceso + conteos.pendiente}
              </p>
              <p className="text-sm text-gray-600">En Trámite</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pacientes pendientes de aprobación */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${ESTADOS_CONFIG.finalizado.bgColor}`}></div>
            <h2 className="font-semibold text-gray-900">Pendientes de Aprobación</h2>
            <span className="bg-purple-100 text-purple-700 text-xs font-medium px-2 py-0.5 rounded-full">
              {pacientesFinalizados.length}
            </span>
          </div>
        </div>
        <div className="p-4">
          {pacientesFinalizados.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>No hay pacientes pendientes de aprobación</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pacientesFinalizados.map((paciente) => (
                <PacienteCard
                  key={paciente.id}
                  paciente={paciente}
                  baseUrl="/medico/paciente-detalle"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pacientes aprobados pendientes de impresión */}
      {pacientesAprobados.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${ESTADOS_CONFIG.aprobado.bgColor}`}></div>
              <h2 className="font-semibold text-gray-900">Aprobados - Pendientes de Impresión</h2>
              <span className="bg-emerald-100 text-emerald-700 text-xs font-medium px-2 py-0.5 rounded-full">
                {pacientesAprobados.length}
              </span>
            </div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pacientesAprobados.map((paciente) => (
                <PacienteCard
                  key={paciente.id}
                  paciente={paciente}
                  baseUrl="/medico/paciente-detalle"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
