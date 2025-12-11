'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { PacientesProvider } from '@/context/PacientesContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <PacientesProvider>
        {children}
      </PacientesProvider>
    </AuthProvider>
  );
}
