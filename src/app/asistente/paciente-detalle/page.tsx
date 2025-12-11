'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { EstadoBadge, HistorialCambios } from '@/components/pacientes';
import { Button } from '@/components/ui';
import { EstadoPaciente, ESTADOS_CONFIG, TIPOS_CARNET_CONFIG } from '@/types';
import { formatDate } from '@/lib/utils';

function PacienteDetalleContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { usuario } = useAuth();
  const { getPacienteById, actualizarEstado, actualizarObservaciones, actualizarPaciente } = usePacientes();

  const id = searchParams.get('id');
  const paciente = id ? getPacienteById(id) : null;

  const [observacion, setObservacion] = useState('');
  const [observacionesPaciente, setObservacionesPaciente] = useState(paciente?.observaciones || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    nombre: paciente?.nombre || '',
    apellidos: paciente?.apellidos || '',
    cedula: paciente?.cedula || '',
    telefono: paciente?.telefono || '',
    email: paciente?.email || '',
    direccion: paciente?.direccion || '',
    foto: paciente?.foto || ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (paciente) {
      setObservacionesPaciente(paciente.observaciones || '');
      setEditedData({
        nombre: paciente.nombre,
        apellidos: paciente.apellidos,
        cedula: paciente.cedula,
        telefono: paciente.telefono || '',
        email: paciente.email || '',
        direccion: paciente.direccion || '',
        foto: paciente.foto || ''
      });
    }
  }, [paciente]);

  if (!id || !paciente) {
    return (
      <DashboardLayout allowedRoles={['asistente']}>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Paciente no encontrado
          </h2>
          <p className="text-gray-600 mb-4">
            El paciente que busca no existe o fue eliminado.
          </p>
          <Link href="/asistente/pacientes">
            <Button>Volver a la lista</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const tipoConfig = TIPOS_CARNET_CONFIG[paciente.tipoCarnet];

  const handleCambiarEstado = async (nuevoEstado: EstadoPaciente) => {
    if (!usuario) return;

    setIsUpdating(true);

    // Simular delay
    await new Promise(resolve => setTimeout(resolve, 300));

    actualizarEstado(
      paciente.id,
      nuevoEstado,
      usuario.id,
      usuario.nombre,
      observacion || undefined
    );

    setObservacion('');
    setIsUpdating(false);
  };

  const handleGuardarObservaciones = async () => {
    setIsUpdating(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    actualizarObservaciones(paciente.id, observacionesPaciente);
    setIsUpdating(false);
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditedData(prev => ({ ...prev, foto: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = () => {
    if (!paciente || !usuario) return;

    actualizarPaciente(paciente.id, editedData);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedData({
      nombre: paciente?.nombre || '',
      apellidos: paciente?.apellidos || '',
      cedula: paciente?.cedula || '',
      telefono: paciente?.telefono || '',
      email: paciente?.email || '',
      direccion: paciente?.direccion || '',
      foto: paciente?.foto || ''
    });
    setIsEditing(false);
  };

  // Determinar qué estados puede cambiar el asistente
  const estadosPermitidos: EstadoPaciente[] = ['en_proceso', 'pendiente', 'cancelado', 'finalizado'];
  const puedeEditar = paciente.estado !== 'completado';

  return (
    <DashboardLayout allowedRoles={['asistente']}>
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/asistente" className="text-gray-500 hover:text-gray-700">
              Dashboard
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link href="/asistente/pacientes" className="text-gray-500 hover:text-gray-700">
              Pacientes
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-900 font-medium">{paciente.cedula}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Info del paciente */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Información del Paciente</h2>
              {puedeEditar && !isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Editar
                </Button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Foto */}
              <div className="flex-shrink-0 mx-auto sm:mx-0">
                {(isEditing ? editedData.foto : paciente.foto) ? (
                  <div className="relative">
                    <img
                      src={isEditing ? editedData.foto : paciente.foto}
                      alt={`Foto de ${paciente.nombre}`}
                      className="w-32 h-32 rounded-xl object-cover border-2 border-gray-200"
                    />
                    {isEditing && (
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute inset-0 bg-black bg-opacity-50 rounded-xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                      >
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </button>
                    )}
                  </div>
                ) : (
                  <div
                    className={`w-32 h-32 rounded-xl bg-gray-100 flex items-center justify-center border-2 border-gray-200 ${isEditing ? 'cursor-pointer hover:bg-gray-200' : ''}`}
                    onClick={isEditing ? () => fileInputRef.current?.click() : undefined}
                  >
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFotoChange}
                  className="hidden"
                />
              </div>

              {/* Datos */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Nombre</label>
                            <input
                              type="text"
                              value={editedData.nombre}
                              onChange={(e) => setEditedData(prev => ({ ...prev, nombre: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Apellidos</label>
                            <input
                              type="text"
                              value={editedData.apellidos}
                              onChange={(e) => setEditedData(prev => ({ ...prev, apellidos: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Cédula</label>
                          <input
                            type="text"
                            value={editedData.cedula}
                            onChange={(e) => setEditedData(prev => ({ ...prev, cedula: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                          {paciente.nombre} {paciente.apellidos}
                        </h1>
                        <p className="text-gray-600">{paciente.cedula}</p>
                      </div>
                    )}
                  </div>
                  <EstadoBadge estado={paciente.estado} size="lg" />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Teléfono:</span>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editedData.telefono}
                        onChange={(e) => setEditedData(prev => ({ ...prev, telefono: e.target.value }))}
                        className="w-full mt-1 px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    ) : (
                      <p className="font-medium">{paciente.telefono || 'No registrado'}</p>
                    )}
                  </div>
                  <div>
                    <span className="text-gray-500">Email:</span>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editedData.email}
                        onChange={(e) => setEditedData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full mt-1 px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    ) : (
                      <p className="font-medium">{paciente.email || 'No registrado'}</p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Dirección:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.direccion}
                        onChange={(e) => setEditedData(prev => ({ ...prev, direccion: e.target.value }))}
                        className="w-full mt-1 px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    ) : (
                      <p className="font-medium">{paciente.direccion || 'No registrada'}</p>
                    )}
                  </div>
                  <div>
                    <span className="text-gray-500">Tipo de Carnet:</span>
                    <p className={`font-medium ${tipoConfig.color}`}>{tipoConfig.label}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Fecha de Ingreso:</span>
                    <p className="font-medium">{formatDate(paciente.fechaIngreso)}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Última Actualización:</span>
                    <p className="font-medium">{formatDate(paciente.fechaActualizacion)}</p>
                  </div>
                </div>

                {isEditing && (
                  <div className="mt-4 flex gap-2">
                    <Button onClick={handleSaveEdit} className="flex-1">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Guardar Cambios
                    </Button>
                    <Button variant="outline" onClick={handleCancelEdit}>
                      Cancelar
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Observaciones */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Observaciones del Paciente</h2>
            <textarea
              value={observacionesPaciente}
              onChange={(e) => setObservacionesPaciente(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Agregue observaciones sobre el paciente..."
            />
            <div className="mt-3 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={handleGuardarObservaciones}
                isLoading={isUpdating}
              >
                Guardar Observaciones
              </Button>
            </div>
          </div>

          {/* Historial */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Historial de Cambios</h2>
            <HistorialCambios historial={paciente.historial} />
          </div>
        </div>

        {/* Columna lateral - Acciones */}
        <div className="space-y-6">
          {/* Cambiar estado */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Cambiar Estado</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observación del cambio (opcional)
              </label>
              <textarea
                value={observacion}
                onChange={(e) => setObservacion(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Motivo del cambio..."
              />
            </div>

            <div className="space-y-2">
              {estadosPermitidos.map((estado) => {
                const config = ESTADOS_CONFIG[estado];
                const isActual = paciente.estado === estado;

                return (
                  <button
                    key={estado}
                    onClick={() => handleCambiarEstado(estado)}
                    disabled={isActual || isUpdating}
                    className={`w-full p-3 rounded-lg border text-left transition-all ${
                      isActual
                        ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${isActual ? 'text-gray-400' : config.color}`}>
                        {config.label}
                      </span>
                      {isActual && (
                        <span className="text-xs text-gray-400">Actual</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{config.descripcion}</p>
                  </button>
                );
              })}
            </div>

            {/* Botón destacado para Finalizar */}
            {paciente.estado !== 'finalizado' && paciente.estado !== 'aprobado' && paciente.estado !== 'completado' && paciente.estado !== 'cancelado' && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Button
                  className="w-full"
                  onClick={() => handleCambiarEstado('finalizado')}
                  isLoading={isUpdating}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Marcar como Finalizado
                </Button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Enviar al médico para aprobación
                </p>
              </div>
            )}
          </div>

          {/* Acciones rápidas */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Acciones</h2>
            <div className="space-y-2">
              <Link href="/asistente/pacientes" className="block">
                <Button variant="outline" className="w-full">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Volver a la lista
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function PacienteDetallePage() {
  return (
    <Suspense fallback={
      <DashboardLayout allowedRoles={['asistente']}>
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </DashboardLayout>
    }>
      <PacienteDetalleContent />
    </Suspense>
  );
}
