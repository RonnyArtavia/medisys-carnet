'use client';

import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { PacienteCard } from '@/components/pacientes';
import { ESTADOS_CONFIG } from '@/types';

export default function MedicoPendientes() {
  const { usuario } = useAuth();
  const { pacientes, getConteosPorEstado } = usePacientes();
  const conteos = getConteosPorEstado();

  // Solo pacientes finalizados (pendientes de aprobación médica)
  const pacientesFinalizados = pacientes.filter(p => p.estado === 'finalizado');

  return (
    <DashboardLayout allowedRoles={['medico']}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Pacientes Pendientes de Aprobación
        </h1>
        <p className="text-gray-600 mt-1">
          Revisa y aprueba los carnets que han sido finalizados por el asistente
        </p>
      </div>

      {/* Stats Card */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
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

      {/* Pacientes pendientes de aprobación */}
      <div className="bg-white rounded-lg border border-gray-200">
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
            <div className="text-center py-12 text-gray-500">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-lg font-medium mb-2">No hay pacientes pendientes de aprobación</p>
              <p className="text-sm">Los carnets finalizados por el asistente aparecerán aquí</p>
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
    </DashboardLayout>
  );
}
