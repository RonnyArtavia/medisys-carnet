'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { RolUsuario } from '@/types';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: RolUsuario[];
  redirectTo?: string;
}

export default function RoleGuard({
  children,
  allowedRoles,
  redirectTo = '/login'
}: RoleGuardProps) {
  const router = useRouter();
  const { usuario, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(redirectTo);
      } else if (usuario && !allowedRoles.includes(usuario.rol)) {
        // Redirigir al dashboard correspondiente si el rol no coincide
        const dashboardPath = usuario.rol === 'medico' ? '/medico' : '/asistente';
        router.push(dashboardPath);
      }
    }
  }, [isAuthenticated, isLoading, usuario, allowedRoles, router, redirectTo]);

  // Mostrar loading mientras se verifica
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando acceso...</p>
        </div>
      </div>
    );
  }

  // No mostrar contenido si no está autenticado o no tiene el rol correcto
  if (!isAuthenticated || !usuario || !allowedRoles.includes(usuario.rol)) {
    return null;
  }

  return <>{children}</>;
}
