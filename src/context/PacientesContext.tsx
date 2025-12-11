'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import {
  Paciente,
  PacientesState,
  FiltrosPaciente,
  EstadoPaciente,
  NuevoPacienteData,
  HistorialCambio
} from '@/types';
import { mockPacientes, mockPacientesImportacion, crearNuevoPaciente, contarPorEstado } from '@/data/mockPacientes';

interface PacientesContextType extends PacientesState {
  // Getters
  getPacienteById: (id: string) => Paciente | undefined;
  getPacientesFiltrados: () => Paciente[];
  getConteosPorEstado: () => Record<EstadoPaciente, number>;

  // Setters
  setFiltros: (filtros: FiltrosPaciente) => void;

  // Acciones
  crearPaciente: (datos: NuevoPacienteData, usuarioId: string, usuarioNombre: string) => Paciente;
  actualizarPaciente: (pacienteId: string, datos: Partial<Paciente>) => boolean;
  actualizarEstado: (
    pacienteId: string,
    nuevoEstado: EstadoPaciente,
    usuarioId: string,
    usuarioNombre: string,
    observacion?: string
  ) => boolean;
  actualizarObservaciones: (pacienteId: string, observaciones: string) => boolean;
  importarPacientes: (usuarioId: string, usuarioNombre: string) => number;
}

const PacientesContext = createContext<PacientesContextType | undefined>(undefined);

interface PacientesProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'medisys-pacientes';

// Función para deserializar fechas
function deserializePacientes(pacientes: any[]): Paciente[] {
  return pacientes.map(p => ({
    ...p,
    fechaIngreso: new Date(p.fechaIngreso),
    fechaActualizacion: new Date(p.fechaActualizacion),
    fechaEmisionCarnet: p.fechaEmisionCarnet ? new Date(p.fechaEmisionCarnet) : undefined,
    fechaVencimientoCarnet: p.fechaVencimientoCarnet ? new Date(p.fechaVencimientoCarnet) : undefined,
    historial: p.historial.map((h: any) => ({
      ...h,
      fecha: new Date(h.fecha)
    }))
  }));
}

export function PacientesProvider({ children }: PacientesProviderProps) {
  const [state, setState] = useState<PacientesState>({
    pacientes: [...mockPacientes],
    filtros: { estado: 'todos', busqueda: '', tipoCarnet: 'todos' },
    isLoading: true
  });

  // Cargar pacientes desde localStorage al iniciar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const pacientes = deserializePacientes(JSON.parse(stored));
        setState(prev => ({ ...prev, pacientes, isLoading: false }));
      } else {
        setState(prev => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Error loading pacientes:', error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  // Guardar pacientes en localStorage cuando cambien
  useEffect(() => {
    if (!state.isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.pacientes));
      } catch (error) {
        console.error('Error saving pacientes:', error);
      }
    }
  }, [state.pacientes, state.isLoading]);

  // Obtener paciente por ID
  const getPacienteById = useCallback((id: string): Paciente | undefined => {
    return state.pacientes.find(p => p.id === id);
  }, [state.pacientes]);

  // Obtener pacientes filtrados
  const getPacientesFiltrados = useCallback((): Paciente[] => {
    let resultado = [...state.pacientes];

    // Filtrar por estado
    if (state.filtros.estado && state.filtros.estado !== 'todos') {
      resultado = resultado.filter(p => p.estado === state.filtros.estado);
    }

    // Filtrar por tipo de carnet
    if (state.filtros.tipoCarnet && state.filtros.tipoCarnet !== 'todos') {
      resultado = resultado.filter(p => p.tipoCarnet === state.filtros.tipoCarnet);
    }

    // Filtrar por búsqueda (nombre o cédula)
    if (state.filtros.busqueda && state.filtros.busqueda.trim() !== '') {
      const busqueda = state.filtros.busqueda.toLowerCase().trim();
      resultado = resultado.filter(p =>
        p.nombre.toLowerCase().includes(busqueda) ||
        p.apellidos.toLowerCase().includes(busqueda) ||
        p.cedula.toLowerCase().includes(busqueda) ||
        `${p.nombre} ${p.apellidos}`.toLowerCase().includes(busqueda)
      );
    }

    // Ordenar por fecha de actualización (más recientes primero)
    resultado.sort((a, b) =>
      new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime()
    );

    return resultado;
  }, [state.pacientes, state.filtros]);

  // Obtener conteos por estado
  const getConteosPorEstado = useCallback((): Record<EstadoPaciente, number> => {
    return contarPorEstado(state.pacientes);
  }, [state.pacientes]);

  // Actualizar filtros
  const setFiltros = useCallback((filtros: FiltrosPaciente) => {
    setState(prev => ({
      ...prev,
      filtros: { ...prev.filtros, ...filtros }
    }));
  }, []);

  // Crear nuevo paciente
  const crearPaciente = useCallback((
    datos: NuevoPacienteData,
    usuarioId: string,
    usuarioNombre: string
  ): Paciente => {
    const nuevoPaciente = crearNuevoPaciente(
      {
        cedula: datos.cedula,
        nombre: datos.nombre,
        apellidos: datos.apellidos,
        telefono: datos.telefono,
        direccion: datos.direccion,
        email: datos.email,
        tipoCarnet: datos.tipoCarnet,
        foto: datos.foto
      },
      usuarioId,
      usuarioNombre
    );

    setState(prev => ({
      ...prev,
      pacientes: [nuevoPaciente, ...prev.pacientes]
    }));

    return nuevoPaciente;
  }, []);

  // Actualizar estado de paciente
  const actualizarEstado = useCallback((
    pacienteId: string,
    nuevoEstado: EstadoPaciente,
    usuarioId: string,
    usuarioNombre: string,
    observacion?: string
  ): boolean => {
    const paciente = state.pacientes.find(p => p.id === pacienteId);
    if (!paciente) return false;

    const ahora = new Date();
    const nuevoHistorial: HistorialCambio = {
      id: `HIST-${pacienteId}-${Date.now().toString(36)}`,
      fecha: ahora,
      usuarioId,
      usuarioNombre,
      estadoAnterior: paciente.estado,
      estadoNuevo: nuevoEstado,
      observacion
    };

    setState(prev => ({
      ...prev,
      pacientes: prev.pacientes.map(p =>
        p.id === pacienteId
          ? {
              ...p,
              estado: nuevoEstado,
              fechaActualizacion: ahora,
              historial: [...p.historial, nuevoHistorial]
            }
          : p
      )
    }));

    return true;
  }, [state.pacientes]);

  // Actualizar datos del paciente
  const actualizarPaciente = useCallback((
    pacienteId: string,
    datos: Partial<Paciente>
  ): boolean => {
    const paciente = state.pacientes.find(p => p.id === pacienteId);
    if (!paciente) return false;

    setState(prev => ({
      ...prev,
      pacientes: prev.pacientes.map(p =>
        p.id === pacienteId
          ? { ...p, ...datos, fechaActualizacion: new Date() }
          : p
      )
    }));

    return true;
  }, [state.pacientes]);

  // Actualizar observaciones
  const actualizarObservaciones = useCallback((
    pacienteId: string,
    observaciones: string
  ): boolean => {
    const paciente = state.pacientes.find(p => p.id === pacienteId);
    if (!paciente) return false;

    setState(prev => ({
      ...prev,
      pacientes: prev.pacientes.map(p =>
        p.id === pacienteId
          ? { ...p, observaciones, fechaActualizacion: new Date() }
          : p
      )
    }));

    return true;
  }, [state.pacientes]);

  // Importar pacientes (simulado)
  const importarPacientes = useCallback((
    usuarioId: string,
    usuarioNombre: string
  ): number => {
    const ahora = new Date();

    const pacientesImportados: Paciente[] = mockPacientesImportacion.map((datos, index) => {
      const id = `PAC-IMP-${Date.now().toString(36)}-${index}`;
      return {
        ...datos,
        id,
        fechaIngreso: ahora,
        fechaActualizacion: ahora,
        historial: [
          {
            id: `HIST-${id}-1`,
            fecha: ahora,
            usuarioId,
            usuarioNombre,
            estadoAnterior: null,
            estadoNuevo: 'en_proceso' as EstadoPaciente,
            observacion: 'Paciente importado desde lista externa'
          }
        ]
      };
    });

    setState(prev => ({
      ...prev,
      pacientes: [...pacientesImportados, ...prev.pacientes]
    }));

    return pacientesImportados.length;
  }, []);

  return (
    <PacientesContext.Provider
      value={{
        ...state,
        getPacienteById,
        getPacientesFiltrados,
        getConteosPorEstado,
        setFiltros,
        crearPaciente,
        actualizarPaciente,
        actualizarEstado,
        actualizarObservaciones,
        importarPacientes
      }}
    >
      {children}
    </PacientesContext.Provider>
  );
}

export function usePacientes(): PacientesContextType {
  const context = useContext(PacientesContext);
  if (context === undefined) {
    throw new Error('usePacientes debe ser usado dentro de un PacientesProvider');
  }
  return context;
}
