'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { RolUsuario } from '@/types';
import { Button } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [selectedRol, setSelectedRol] = useState<RolUsuario>('asistente');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    const success = await login(selectedRol);

    if (success) {
      // Redirigir según el rol usando window.location para forzar recarga
      const redirectPath = selectedRol === 'medico' ? '/medico' : '/asistente';
      window.location.href = redirectPath;
    } else {
      setError('Error al iniciar sesión. Intente nuevamente.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="w-full max-w-md">
        {/* Logo y título */}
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
          <h1 className="text-2xl font-bold text-gray-900">MINSA</h1>
          <p className="text-gray-600 mt-1">Sistema de Carnet de Manipulador de Alimentos</p>
        </div>

        {/* Card de login */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Iniciar Sesión
          </h2>

          {/* Selector de rol */}
          <div className="space-y-3 mb-6">
            <p className="text-sm font-medium text-gray-700">Seleccione su rol:</p>

            <button
              onClick={() => setSelectedRol('asistente')}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                selectedRol === 'asistente'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  selectedRol === 'asistente' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Asistente</p>
                  <p className="text-sm text-gray-500">Gestión de pacientes y trámites</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setSelectedRol('medico')}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                selectedRol === 'medico'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  selectedRol === 'medico' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Médico</p>
                  <p className="text-sm text-gray-500">Aprobación y emisión de carnets</p>
                </div>
              </div>
            </button>
          </div>

          {/* Email simulado */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Usuario
            </label>
            <input
              type="email"
              value={selectedRol === 'medico' ? 'medico@minsa.gob.pa' : 'asistente@minsa.gob.pa'}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
            />
            <p className="mt-1 text-xs text-gray-500">
              * Usuario asignado automáticamente (modo demo)
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Botón de login */}
          <Button
            onClick={handleLogin}
            isLoading={isLoading}
            className="w-full"
            size="lg"
          >
            Ingresar al Sistema
          </Button>

          {/* Nota de demo */}
          <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-700 text-center">
              <strong>Modo Prototipo:</strong> Autenticación simulada para demostración.
              Los datos se almacenan en memoria.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Ministerio de Salud de Panamá - MINSA
        </p>
      </div>
    </div>
  );
}
