import { UsuarioSistema } from '@/types';

// Usuarios simulados del sistema
export const mockUsuarios: UsuarioSistema[] = [
  {
    id: 'USR-001',
    email: 'asistente@minsa.gob.pa',
    nombre: 'María González',
    rol: 'asistente',
    activo: true
  },
  {
    id: 'USR-002',
    email: 'medico@minsa.gob.pa',
    nombre: 'Dr. Carlos Rodríguez',
    rol: 'medico',
    activo: true
  }
];

// Función para obtener usuario por rol (para login simulado)
export const getUsuarioPorRol = (rol: 'asistente' | 'medico'): UsuarioSistema | undefined => {
  return mockUsuarios.find(u => u.rol === rol && u.activo);
};

// Función para obtener usuario por email
export const getUsuarioPorEmail = (email: string): UsuarioSistema | undefined => {
  return mockUsuarios.find(u => u.email === email && u.activo);
};
