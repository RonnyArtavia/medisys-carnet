'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { usePacientes } from '@/context/PacientesContext';
import { useAuth } from '@/context/AuthContext';
import { PacienteForm } from '@/components/pacientes';
import { NuevoPacienteData } from '@/types';

export default function NuevoPacientePage() {
  const router = useRouter();
  const { usuario } = useAuth();
  const { crearPaciente } = usePacientes();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: NuevoPacienteData) => {
    if (!usuario) return;

    setIsLoading(true);

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));

    const nuevoPaciente = crearPaciente(data, usuario.id, usuario.nombre);

    setIsLoading(false);

    // Redirigir al detalle del paciente
    router.push(`/asistente/pacientes/${nuevoPaciente.id}`);
  };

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
          <li className="text-gray-900 font-medium">Nuevo</li>
        </ol>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Registrar Nuevo Paciente</h1>
        <p className="text-gray-600 mt-1">
          Complete el formulario para iniciar un nuevo trámite de carnet
        </p>
      </div>

      {/* Form */}
      <PacienteForm onSubmit={handleSubmit} isLoading={isLoading} />
    </DashboardLayout>
  );
}
