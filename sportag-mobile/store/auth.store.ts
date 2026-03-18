import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '../lib/api';

interface User {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  checkSession: () => Promise<void>;
  register: (full_name: string, email: string, password: string, role: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,

  // --- LOGIN ---
  signIn: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { access_token, user } = response.data;

      // 1. Guardamos Token Y Usuario en el celular
      await SecureStore.setItemAsync('token', access_token);
      await SecureStore.setItemAsync('user', JSON.stringify(user)); // <--- NUEVO: Guardamos el usuario

      // 2. Configuración en memoria
      api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
      set({ token: access_token, user });
    } catch (error) {
      console.log('Error en Login:', error);
      throw error;
    }
  },

  // --- REGISTRO ---
  register: async (full_name, email, password, role) => {
    try {
      await api.post('/auth/register', {
        full_name,
        email,
        password,
        role
      });
    } catch (error) {
      console.log('Error en Registro:', error);
      throw error;
    }
  },

  // --- CERRAR SESIÓN ---
  signOut: async () => {
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('user'); // <--- NUEVO: Borramos el usuario también
    api.defaults.headers.common['Authorization'] = '';
    set({ token: null, user: null });
  },

  // --- VERIFICAR SESIÓN (Al abrir la app) ---
  checkSession: async () => {
    try {
      const token = await SecureStore.getItemAsync('token');
      const userString = await SecureStore.getItemAsync('user'); // <--- NUEVO: Recuperamos usuario

      if (token && userString) {
        const user = JSON.parse(userString);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        set({ token, user, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },
}));
