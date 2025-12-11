'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { usePacientes } from '@/context/PacientesContext';
import { generarHashVerificacion } from '@/components/carnet/QRGenerator';
import { formatDate } from '@/lib/utils';
import { TIPOS_CARNET_CONFIG } from '@/types';

function VerificarContent() {
  const searchParams = useSearchParams();
  const { getPacienteById } = usePacientes();

  const id = searchParams.get('id');
  const hash = searchParams.get('hash');

  const paciente = id ? getPacienteById(id) : null;

  // Verificar si el carnet existe y el hash es válido
  const isValid = paciente && paciente.estado === 'completado' && paciente.fechaEmisionCarnet;

  // Generar hash esperado si existe el paciente con fechaEmisionCarnet
  const expectedHash = paciente && paciente.fechaEmisionCarnet ? generarHashVerificacion(
    paciente.id,
    paciente.cedula,
    paciente.fechaEmisionCarnet.toISOString().split('T')[0]
  ) : null;

  const hashMatch = hash === expectedHash;

  // Verificar si el carnet está vencido usando las fechas guardadas
  const fechaEmision = paciente?.fechaEmisionCarnet || new Date();
  const fechaVencimiento = paciente?.fechaVencimientoCarnet || new Date();
  const isExpired = new Date() > fechaVencimiento;

  const tipoConfig = paciente ? TIPOS_CARNET_CONFIG[paciente.tipoCarnet] : null;

  if (!id || !hash) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Código QR Inválido
          </h1>
          <p className="text-gray-600">
            El código QR escaneado no contiene información válida.
          </p>
        </div>
      </div>
    );
  }

  if (!isValid || !hashMatch) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Carnet No Válido
          </h1>
          <p className="text-gray-600 mb-4">
            {!paciente ? 'El carnet no existe en el sistema.' : 'El código de verificación no coincide. Este carnet podría ser falsificado.'}
          </p>
          <p className="text-sm text-gray-500">
            Hash de verificación: {hash}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg p-3">
            <Image
              src="/logo.png"
              alt="Logo MINSA"
              width={80}
              height={80}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Verificación de Carnet</h1>
          <p className="text-gray-600 mt-1">Carnet de Manipulador de Alimentos</p>
        </div>

        {/* Estado de validez */}
        <div className={`rounded-lg p-4 mb-6 ${isExpired ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isExpired ? 'bg-red-100' : 'bg-green-100'}`}>
              {isExpired ? (
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div>
              <p className={`font-bold ${isExpired ? 'text-red-900' : 'text-green-900'}`}>
                {isExpired ? 'CARNET VENCIDO' : 'CARNET VÁLIDO'}
              </p>
              <p className={`text-sm ${isExpired ? 'text-red-700' : 'text-green-700'}`}>
                {isExpired ? 'Este carnet ha expirado y no es válido' : 'Este carnet está vigente y es auténtico'}
              </p>
            </div>
          </div>
        </div>

        {/* Carnet Display */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden border-2 border-gray-200">
          {/* Header del carnet */}
          <div className="bg-blue-800 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-1">
                <Image
                  src="/logo.png"
                  alt="Logo MINSA"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs opacity-80">REPÚBLICA DE PANAMÁ</p>
                <p className="font-bold text-sm">MINISTERIO DE SALUD</p>
                <p className="text-xs opacity-80">MINSA</p>
              </div>
            </div>
          </div>

          {/* Título */}
          <div className="bg-blue-700 text-white text-center py-2">
            <h2 className="font-bold text-sm tracking-wide">CARNET DE MANIPULADOR DE ALIMENTOS</h2>
          </div>

          {/* Contenido */}
          <div className="p-6">
            <div className="flex gap-6 mb-6">
              {/* Foto */}
              <div className="flex-shrink-0">
                {paciente.foto ? (
                  <img
                    src={paciente.foto}
                    alt="Foto del titular"
                    className="w-32 h-40 object-cover rounded border-2 border-gray-300"
                  />
                ) : (
                  <div className="w-32 h-40 bg-gray-100 rounded border-2 border-gray-300 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Datos */}
              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Nombre</p>
                  <p className="font-bold text-lg text-gray-900">{paciente.nombre}</p>
                  <p className="font-bold text-lg text-gray-900">{paciente.apellidos}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Cédula</p>
                  <p className="font-semibold text-gray-900">{paciente.cedula}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Tipo de Carnet</p>
                  <p className={`font-semibold ${tipoConfig?.color}`}>{tipoConfig?.label}</p>
                </div>
              </div>
            </div>

            {/* Fechas */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Fecha de Emisión</p>
                <p className="font-semibold text-gray-900">{formatDate(fechaEmision)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Fecha de Vencimiento</p>
                <p className={`font-semibold ${isExpired ? 'text-red-600' : 'text-gray-900'}`}>
                  {formatDate(fechaVencimiento)}
                </p>
              </div>
            </div>

            {/* Hash de verificación */}
            <div className="mt-4 p-3 bg-gray-50 rounded border border-gray-200">
              <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Código de Verificación</p>
              <p className="font-mono text-sm text-gray-900">{hash}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-4">
            Este carnet fue emitido por el Ministerio de Salud de Panamá (MINSA)
          </p>
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerificarPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando carnet...</p>
        </div>
      </div>
    }>
      <VerificarContent />
    </Suspense>
  );
}
