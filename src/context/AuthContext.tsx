'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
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

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    usuario: null,
    isAuthenticated: false,
    isLoading: false
  });

  const login = useCallback(async (rol: RolUsuario): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: true }));

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));

    const usuario = getUsuarioPorRol(rol);

    if (usuario) {
      setState({
        usuario,
        isAuthenticated: true,
        isLoading: false
      });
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
