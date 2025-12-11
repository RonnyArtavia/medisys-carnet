'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { AuthState, UsuarioSistema, RolUsuario } from '@/types';
import { getUsuarioPorRol } from '@/data/mockUsuarios';

interface AuthContextType extends AuthState {
  login: (rol: RolUsuario) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'medisys-auth';

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    usuario: null,
    isAuthenticated: false,
    isLoading: true
  });

  // Cargar sesión desde localStorage al iniciar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const { usuario } = JSON.parse(stored);
        setState({
          usuario,
          isAuthenticated: true,
          isLoading: false
        });
      } else {
        setState(prev => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Error loading auth state:', error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (rol: RolUsuario): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: true }));

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));

    const usuario = getUsuarioPorRol(rol);

    if (usuario) {
      const newState = {
        usuario,
        isAuthenticated: true,
        isLoading: false
      };
      setState(newState);
      // Guardar en localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ usuario }));
      return true;
    }

    setState(prev => ({ ...prev, isLoading: false }));
    return false;
  }, []);

  const logout = useCallback(() => {
    setState({
      usuario: null,
      isAuthenticated: false,
      isLoading: false
    });
    // Limpiar localStorage
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}
