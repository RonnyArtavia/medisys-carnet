'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { PacienteCard, FiltrosPanel } from '@/components/pacientes';
import { Button } from '@/components/ui';
import { EstadoPaciente } from '@/types';

function PacientesListContent() {
  const searchParams = useSearchParams();
  const { usuario } = useAuth();
  const { filtros, setFiltros, getPacientesFiltrados, importarPacientes } = usePacientes();
  const [importando, setImportando] = useState(false);
  const [mensajeImportacion, setMensajeImportacion] = useState('');

  const pacientesFiltrados = getPacientesFiltrados();

  // Aplicar filtro de URL si existe
  useEffect(() => {
    const estadoUrl = searchParams.get('estado');
    if (estadoUrl && estadoUrl !== filtros.estado) {
      setFiltros({ estado: estadoUrl as EstadoPaciente | 'todos' });
    }
  }, [searchParams, setFiltros, filtros.estado]);

  const handleImportar = async () => {
    if (!usuario) return;

    setImportando(true);
    setMensajeImportacion('');

    // Simular delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const cantidad = importarPacientes(usuario.id, usuario.nombre);
    setMensajeImportacion(`Se importaron ${cantidad} pacientes exitosamente`);
    setImportando(false);

    // Limpiar mensaje después de 3 segundos
    setTimeout(() => setMensajeImportacion(''), 3000);
  };

  return (
    <DashboardLayout allowedRoles={['asistente']}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pacientes</h1>
          <p className="text-gray-600 mt-1">
            Gestión de trámites de carnet de manipulador
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleImportar}
            isLoading={importando}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Importar
          </Button>
          <Link href="/asistente/pacientes/nuevo">
            <Button>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nuevo Paciente
            </Button>
          </Link>
        </div>
      </div>

      {/* Mensaje de importación */}
      {mensajeImportacion && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
          {mensajeImportacion}
        </div>
      )}

      {/* Filtros */}
      <div className="mb-6">
        <FiltrosPanel
          filtros={filtros}
          onFiltrosChange={setFiltros}
        />
      </div>

      {/* Resultados */}
      <div className="mb-4 text-sm text-gray-600">
        {pacientesFiltrados.length} paciente{pacientesFiltrados.length !== 1 ? 's' : ''} encontrado{pacientesFiltrados.length !== 1 ? 's' : ''}
      </div>

      {/* Lista de pacientes */}
      {pacientesFiltrados.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No se encontraron pacientes
          </h3>
          <p className="text-gray-500 mb-4">
            {filtros.busqueda || filtros.estado !== 'todos'
              ? 'Intente con otros filtros de búsqueda'
              : 'Comience registrando un nuevo paciente'}
          </p>
          {!filtros.busqueda && filtros.estado === 'todos' && (
            <Link href="/asistente/pacientes/nuevo">
              <Button>Registrar Paciente</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pacientesFiltrados.map((paciente) => (
            <PacienteCard
              key={paciente.id}
              paciente={paciente}
              baseUrl="/asistente/paciente-detalle"
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default function PacientesListPage() {
  return (
    <Suspense fallback={
      <DashboardLayout allowedRoles={['asistente']}>
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </DashboardLayout>
    }>
      <PacientesListContent />
    </Suspense>
  );
}
