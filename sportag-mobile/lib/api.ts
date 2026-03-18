
import axios from 'axios';

// ⚠️ IMPORTANTE: Reemplaza esta IP con la IPv4 de tu computadora
// No uses 'localhost' porque el celular no lo entenderá.
const API_URL = 'http://192.168.100.9:3000'; 

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para debugging (opcional, pero útil)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);