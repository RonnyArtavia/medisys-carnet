'use client';

import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import RoleGuard from './RoleGuard';
import { RolUsuario } from '@/types';

interface DashboardLayoutProps {
  children: ReactNode;
  allowedRoles: RolUsuario[];
}

export default function DashboardLayout({ children, allowedRoles }: DashboardLayoutProps) {
  return (
    <RoleGuard allowedRoles={allowedRoles}>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}
