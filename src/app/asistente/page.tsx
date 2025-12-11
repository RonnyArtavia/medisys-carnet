'use client';

import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { ESTADOS_CONFIG, EstadoPaciente } from '@/types';
import { PacienteCard } from '@/components/pacientes';

export default function AsistenteDashboard() {
  const { usuario } = useAuth();
  const { getPacientesFiltrados, getConteosPorEstado } = usePacientes();
  const conteos = getConteosPorEstado();
  const pacientesRecientes = getPacientesFiltrados().slice(0, 5);

  const estadosDestacados: EstadoPaciente[] = ['en_proceso', 'pendiente', 'finalizado'];

  return (
    <DashboardLayout allowedRoles={['asistente']}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Bienvenido, {usuario?.nombre}
        </h1>
        <p className="text-gray-600 mt-1">
          Panel de gestión de trámites de carnet de manipulador de alimentos
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {(Object.keys(ESTADOS_CONFIG) as EstadoPaciente[]).map((estado) => {
          const config = ESTADOS_CONFIG[estado];
          return (
            <Link
              key={estado}
              href={`/asistente/pacientes?estado=${estado}`}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className={`text-2xl font-bold ${config.color}`}>
                {conteos[estado]}
              </div>
              <div className="text-sm text-gray-600 mt-1">{config.label}</div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Link
          href="/asistente/pacientes/nuevo"
          className="bg-blue-600 text-white rounded-lg p-6 hover:bg-blue-700 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Nuevo Paciente</h3>
              <p className="text-blue-100 text-sm">Registrar nuevo trámite</p>
            </div>
          </div>
        </Link>

        <Link
          href="/asistente/pacientes"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900">Ver Pacientes</h3>
              <p className="text-gray-500 text-sm">Lista completa de trámites</p>
            </div>
          </div>
        </Link>

        <Link
          href="/asistente/pacientes?estado=finalizado"
          className="bg-purple-50 border border-purple-200 rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900">Finalizados</h3>
              <p className="text-gray-500 text-sm">{conteos.finalizado} listos para médico</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Pacientes Recientes</h2>
          <Link
            href="/asistente/pacientes"
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Ver todos
          </Link>
        </div>
        <div className="p-4">
          {pacientesRecientes.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No hay pacientes registrados
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pacientesRecientes.map((paciente) => (
                <PacienteCard
                  key={paciente.id}
                  paciente={paciente}
                  baseUrl="/asistente/paciente-detalle"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
