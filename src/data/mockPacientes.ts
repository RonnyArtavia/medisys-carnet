import { Paciente, EstadoPaciente, TipoCarnet, HistorialCambio } from '@/types';

// Función auxiliar para generar ID único
const generarId = (): string => {
  return `PAC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
};

// Función auxiliar para crear historial inicial
const crearHistorialInicial = (estado: EstadoPaciente, fecha: Date): HistorialCambio[] => {
  return [
    {
      id: `HIST-${Date.now().toString(36)}`,
      fecha,
      usuarioId: 'USR-001',
      usuarioNombre: 'María González',
      estadoAnterior: null,
      estadoNuevo: estado,
      observacion: 'Paciente registrado en el sistema'
    }
  ];
};

// Pacientes de ejemplo con diferentes estados
export const mockPacientes: Paciente[] = [
  {
    id: 'PAC-001',
    cedula: '8-888-1234',
    nombre: 'Juan',
    apellidos: 'Pérez Martínez',
    telefono: '6789-1234',
    direccion: 'Calle 50, Ciudad de Panamá',
    email: 'juan.perez@email.com',
    tipoCarnet: 'verde',
    estado: 'en_proceso',
    fechaIngreso: new Date('2025-12-01'),
    fechaActualizacion: new Date('2025-12-01'),
    historial: crearHistorialInicial('en_proceso', new Date('2025-12-01')),
    observaciones: 'Documentos completos'
  },
  {
    id: 'PAC-002',
    cedula: '8-765-4321',
    nombre: 'Ana',
    apellidos: 'García López',
    telefono: '6234-5678',
    direccion: 'Vía España, Bella Vista',
    email: 'ana.garcia@email.com',
    tipoCarnet: 'blanco',
    estado: 'pendiente',
    fechaIngreso: new Date('2025-12-02'),
    fechaActualizacion: new Date('2025-12-05'),
    historial: [
      {
        id: 'HIST-002-1',
        fecha: new Date('2025-12-02'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Paciente registrado'
      },
      {
        id: 'HIST-002-2',
        fecha: new Date('2025-12-05'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'pendiente',
        observacion: 'Esperando resultado de laboratorio'
      }
    ],
    observaciones: 'Pendiente resultado de laboratorio'
  },
  {
    id: 'PAC-003',
    cedula: '4-123-7890',
    nombre: 'Roberto',
    apellidos: 'Sánchez Morales',
    telefono: '6555-1212',
    direccion: 'San Miguelito, Panamá',
    email: 'roberto.sanchez@email.com',
    tipoCarnet: 'verde',
    estado: 'finalizado',
    fechaIngreso: new Date('2025-11-25'),
    fechaActualizacion: new Date('2025-12-08'),
    historial: [
      {
        id: 'HIST-003-1',
        fecha: new Date('2025-11-25'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Paciente registrado'
      },
      {
        id: 'HIST-003-2',
        fecha: new Date('2025-12-01'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'pendiente',
        observacion: 'En revisión de documentos'
      },
      {
        id: 'HIST-003-3',
        fecha: new Date('2025-12-08'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'pendiente',
        estadoNuevo: 'finalizado',
        observacion: 'Documentos completos, listo para aprobación médica'
      }
    ],
    observaciones: 'Listo para revisión médica'
  },
  {
    id: 'PAC-004',
    cedula: '9-456-2345',
    nombre: 'Carmen',
    apellidos: 'Rodríguez Vega',
    telefono: '6777-8899',
    direccion: 'Costa del Este, Panamá',
    email: 'carmen.rodriguez@email.com',
    tipoCarnet: 'blanco',
    estado: 'finalizado',
    fechaIngreso: new Date('2025-11-20'),
    fechaActualizacion: new Date('2025-12-07'),
    historial: [
      {
        id: 'HIST-004-1',
        fecha: new Date('2025-11-20'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Registro inicial'
      },
      {
        id: 'HIST-004-2',
        fecha: new Date('2025-12-07'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'finalizado',
        observacion: 'Proceso completado, enviado a médico'
      }
    ]
  },
  {
    id: 'PAC-005',
    cedula: '8-234-5678',
    nombre: 'Luis',
    apellidos: 'Mendoza Castro',
    telefono: '6111-2233',
    direccion: 'Chorrera, Panamá Oeste',
    email: 'luis.mendoza@email.com',
    tipoCarnet: 'verde',
    estado: 'aprobado',
    fechaIngreso: new Date('2025-11-15'),
    fechaActualizacion: new Date('2025-12-09'),
    historial: [
      {
        id: 'HIST-005-1',
        fecha: new Date('2025-11-15'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Paciente registrado'
      },
      {
        id: 'HIST-005-2',
        fecha: new Date('2025-12-01'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'finalizado',
        observacion: 'Listo para aprobación'
      },
      {
        id: 'HIST-005-3',
        fecha: new Date('2025-12-09'),
        usuarioId: 'USR-002',
        usuarioNombre: 'Dr. Carlos Rodríguez',
        estadoAnterior: 'finalizado',
        estadoNuevo: 'aprobado',
        observacion: 'Aprobado para emisión de carnet'
      }
    ],
    observaciones: 'Aprobado, pendiente impresión de carnet'
  },
  {
    id: 'PAC-006',
    cedula: '6-789-0123',
    nombre: 'Sofía',
    apellidos: 'Torres Ruiz',
    telefono: '6444-5566',
    direccion: 'El Dorado, Panamá',
    email: 'sofia.torres@email.com',
    tipoCarnet: 'blanco',
    estado: 'completado',
    fechaIngreso: new Date('2025-11-01'),
    fechaActualizacion: new Date('2025-12-05'),
    historial: [
      {
        id: 'HIST-006-1',
        fecha: new Date('2025-11-01'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Registro inicial'
      },
      {
        id: 'HIST-006-2',
        fecha: new Date('2025-11-20'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'finalizado',
        observacion: 'Proceso completado'
      },
      {
        id: 'HIST-006-3',
        fecha: new Date('2025-12-01'),
        usuarioId: 'USR-002',
        usuarioNombre: 'Dr. Carlos Rodríguez',
        estadoAnterior: 'finalizado',
        estadoNuevo: 'aprobado',
        observacion: 'Aprobado'
      },
      {
        id: 'HIST-006-4',
        fecha: new Date('2025-12-05'),
        usuarioId: 'USR-002',
        usuarioNombre: 'Dr. Carlos Rodríguez',
        estadoAnterior: 'aprobado',
        estadoNuevo: 'completado',
        observacion: 'Carnet impreso y entregado'
      }
    ],
    observaciones: 'Trámite completado exitosamente'
  },
  {
    id: 'PAC-007',
    cedula: '8-321-6547',
    nombre: 'Miguel',
    apellidos: 'Herrera Díaz',
    telefono: '6999-8877',
    direccion: 'Marbella, Panamá',
    email: 'miguel.herrera@email.com',
    tipoCarnet: 'verde',
    estado: 'cancelado',
    fechaIngreso: new Date('2025-11-10'),
    fechaActualizacion: new Date('2025-11-25'),
    historial: [
      {
        id: 'HIST-007-1',
        fecha: new Date('2025-11-10'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Registro inicial'
      },
      {
        id: 'HIST-007-2',
        fecha: new Date('2025-11-25'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'cancelado',
        observacion: 'Cancelado por solicitud del paciente'
      }
    ],
    observaciones: 'Paciente solicitó cancelación del trámite'
  },
  {
    id: 'PAC-008',
    cedula: '2-567-8901',
    nombre: 'Patricia',
    apellidos: 'Vargas Molina',
    telefono: '6222-3344',
    direccion: 'Albrook, Panamá',
    email: 'patricia.vargas@email.com',
    tipoCarnet: 'verde',
    estado: 'en_proceso',
    fechaIngreso: new Date('2025-12-10'),
    fechaActualizacion: new Date('2025-12-10'),
    historial: crearHistorialInicial('en_proceso', new Date('2025-12-10'))
  },
  {
    id: 'PAC-009',
    cedula: '8-890-1234',
    nombre: 'Fernando',
    apellidos: 'Castillo Núñez',
    telefono: '6333-4455',
    direccion: 'Paitilla, Panamá',
    email: 'fernando.castillo@email.com',
    tipoCarnet: 'blanco',
    estado: 'pendiente',
    fechaIngreso: new Date('2025-12-05'),
    fechaActualizacion: new Date('2025-12-09'),
    historial: [
      {
        id: 'HIST-009-1',
        fecha: new Date('2025-12-05'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Paciente registrado'
      },
      {
        id: 'HIST-009-2',
        fecha: new Date('2025-12-09'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'pendiente',
        observacion: 'Esperando curso de manipulación'
      }
    ],
    observaciones: 'Debe completar curso de manipulación de alimentos'
  },
  {
    id: 'PAC-010',
    cedula: '9-012-3456',
    nombre: 'Isabella',
    apellidos: 'Ramos Espinosa',
    telefono: '6666-7788',
    direccion: 'Obarrio, Panamá',
    email: 'isabella.ramos@email.com',
    tipoCarnet: 'verde',
    estado: 'finalizado',
    fechaIngreso: new Date('2025-11-28'),
    fechaActualizacion: new Date('2025-12-10'),
    historial: [
      {
        id: 'HIST-010-1',
        fecha: new Date('2025-11-28'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Registro inicial'
      },
      {
        id: 'HIST-010-2',
        fecha: new Date('2025-12-10'),
        usuarioId: 'USR-001',
        usuarioNombre: 'María González',
        estadoAnterior: 'en_proceso',
        estadoNuevo: 'finalizado',
        observacion: 'Documentación completa, enviado a médico'
      }
    ]
  }
];

// Pacientes adicionales para simular importación
export const mockPacientesImportacion: Omit<Paciente, 'id' | 'fechaIngreso' | 'fechaActualizacion' | 'historial'>[] = [
  {
    cedula: '3-456-7890',
    nombre: 'Ricardo',
    apellidos: 'Luna Bermúdez',
    telefono: '6123-4567',
    direccion: 'San Francisco, Panamá',
    email: 'ricardo.luna@email.com',
    tipoCarnet: 'verde',
    estado: 'en_proceso'
  },
  {
    cedula: '7-890-1234',
    nombre: 'Valentina',
    apellidos: 'Ortega Silva',
    telefono: '6987-6543',
    direccion: 'Coco del Mar, Panamá',
    email: 'valentina.ortega@email.com',
    tipoCarnet: 'blanco',
    estado: 'en_proceso'
  },
  {
    cedula: '5-234-5678',
    nombre: 'Diego',
    apellidos: 'Navarro Cruz',
    telefono: '6456-7890',
    direccion: 'Clayton, Panamá',
    email: 'diego.navarro@email.com',
    tipoCarnet: 'verde',
    estado: 'en_proceso'
  }
];

// Función para generar un nuevo paciente con ID y fechas
export const crearNuevoPaciente = (
  datos: Omit<Paciente, 'id' | 'fechaIngreso' | 'fechaActualizacion' | 'historial' | 'estado'>,
  usuarioId: string,
  usuarioNombre: string
): Paciente => {
  const ahora = new Date();
  const id = generarId();

  return {
    ...datos,
    id,
    estado: 'en_proceso',
    fechaIngreso: ahora,
    fechaActualizacion: ahora,
    historial: [
      {
        id: `HIST-${id}-1`,
        fecha: ahora,
        usuarioId,
        usuarioNombre,
        estadoAnterior: null,
        estadoNuevo: 'en_proceso',
        observacion: 'Paciente registrado en el sistema'
      }
    ]
  };
};

// Función para contar pacientes por estado
export const contarPorEstado = (pacientes: Paciente[]): Record<EstadoPaciente, number> => {
  const conteo: Record<EstadoPaciente, number> = {
    en_proceso: 0,
    pendiente: 0,
    cancelado: 0,
    finalizado: 0,
    aprobado: 0,
    completado: 0
  };

  pacientes.forEach(p => {
    conteo[p.estado]++;
  });

  return conteo;
};
