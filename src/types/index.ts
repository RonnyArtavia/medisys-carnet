// Types centralizados para la aplicación

// Tipo genérico para respuestas de API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Tipo para paginación
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Tipo base para entidades con ID
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Ejemplo de entidad Usuario (para futuro uso con DB)
export interface User extends BaseEntity {
  email: string;
  name: string;
  role: 'admin' | 'user';
}

// Estado de formularios
export interface FormState {
  isLoading: boolean;
  isSubmitting: boolean;
  errors: Record<string, string>;
}

// ============================================
// TIPOS PARA SISTEMA DE CARNET DE MANIPULADOR
// ============================================

// Estados del proceso de trámite
export type EstadoPaciente =
  | 'en_proceso'
  | 'pendiente'
  | 'cancelado'
  | 'finalizado'
  | 'aprobado'
  | 'completado';

// Configuración de estados con metadata
export const ESTADOS_CONFIG: Record<EstadoPaciente, {
  label: string;
  color: string;
  bgColor: string;
  descripcion: string;
}> = {
  en_proceso: {
    label: 'En Proceso',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    descripcion: 'El trámite está siendo procesado'
  },
  pendiente: {
    label: 'Pendiente',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    descripcion: 'Esperando documentación o validación'
  },
  cancelado: {
    label: 'Cancelado',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    descripcion: 'El trámite fue cancelado'
  },
  finalizado: {
    label: 'Finalizado',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
    descripcion: 'Listo para aprobación médica'
  },
  aprobado: {
    label: 'Aprobado por Médico',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-100',
    descripcion: 'Aprobado, pendiente de impresión'
  },
  completado: {
    label: 'Trámite Completado',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    descripcion: 'Carnet impreso y entregado'
  }
};

// Tipo de carnet
export type TipoCarnet = 'blanco' | 'verde';

// Configuración de tipos de carnet
export const TIPOS_CARNET_CONFIG: Record<TipoCarnet, {
  label: string;
  color: string;
  bgColor: string;
  validezAnios: number;
}> = {
  blanco: {
    label: 'Carnet Blanco',
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
    validezAnios: 2
  },
  verde: {
    label: 'Carnet Verde',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    validezAnios: 2
  }
};

// Roles del sistema
export type RolUsuario = 'asistente' | 'medico';

// Usuario del sistema MINSA
export interface UsuarioSistema {
  id: string;
  email: string;
  nombre: string;
  rol: RolUsuario;
  activo: boolean;
}

// Registro de cambio de estado (auditoría)
export interface HistorialCambio {
  id: string;
  fecha: Date;
  usuarioId: string;
  usuarioNombre: string;
  estadoAnterior: EstadoPaciente | null;
  estadoNuevo: EstadoPaciente;
  observacion?: string;
}

// Paciente del sistema
export interface Paciente {
  id: string;
  cedula: string;
  nombre: string;
  apellidos: string;
  telefono?: string;
  direccion?: string;
  email?: string;
  tipoCarnet: TipoCarnet;
  foto?: string; // Base64 de la imagen
  estado: EstadoPaciente;
  fechaIngreso: Date;
  fechaActualizacion: Date;
  fechaEmisionCarnet?: Date; // Fecha en que se emitió el carnet (cuando se completa)
  fechaVencimientoCarnet?: Date; // Fecha de vencimiento del carnet
  historial: HistorialCambio[];
  observaciones?: string;
}

// Datos para crear un nuevo paciente
export interface NuevoPacienteData {
  cedula: string;
  nombre: string;
  apellidos: string;
  telefono?: string;
  direccion?: string;
  email?: string;
  tipoCarnet: TipoCarnet;
  foto?: string;
}

// Datos para generar el carnet
export interface CarnetData {
  pacienteId: string;
  nombre: string;
  apellidos: string;
  cedula: string;
  tipoCarnet: TipoCarnet;
  foto?: string;
  fechaEmision: Date;
  fechaVencimiento: Date;
}

// Datos que contendrá el código QR
export interface QRData {
  verificacion: string;
  id: string;
  cedula: string;
  nombre: string;
  tipo: TipoCarnet;
  emision: string;
  vencimiento: string;
  hash: string;
}

// Filtros para la lista de pacientes
export interface FiltrosPaciente {
  estado?: EstadoPaciente | 'todos';
  busqueda?: string;
  tipoCarnet?: TipoCarnet | 'todos';
}

// Estado del contexto de autenticación
export interface AuthState {
  usuario: UsuarioSistema | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Estado del contexto de pacientes
export interface PacientesState {
  pacientes: Paciente[];
  filtros: FiltrosPaciente;
  isLoading: boolean;
}
