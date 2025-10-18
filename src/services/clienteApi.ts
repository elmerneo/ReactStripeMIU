import axios from 'axios';

// Lee la URL de la API desde las variables de entorno de Vite
const API_BASE_URL = `${import.meta.env.VITE_API_URL}/customer`;

// Definimos la interfaz del Cliente
export interface Cliente {
  id?: number; // El ID es opcional al crear
  nombre: string;
  apellido: string;
  direccion: string;
  correo: string;
  telefono: string;
  ingreso?: string; // La API lo maneja
}

export const getClientes = async () => {
  return await axios.get(API_BASE_URL);
};

export const createCliente = async (cliente: Cliente) => {
  // La API espera la fecha de ingreso, la generamos
  const data = { ...cliente, ingreso: new Date().toISOString() };
  return await axios.post(`${API_BASE_URL}/create/`, data);
};

export const updateCliente = async (id: number, cliente: Cliente) => {
  return await axios.put(`${API_BASE_URL}/update/${id}`, cliente);
};

export const deleteCliente = async (id: number) => {
  return await axios.delete(`${API_BASE_URL}/delete/${id}`);
};