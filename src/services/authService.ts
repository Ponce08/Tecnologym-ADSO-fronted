import api from './api';
import type { LoginData, LoginResponse, RegisterData } from '../types';

export const authService = {
  login: async (data: LoginData): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', data);

    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post('/auth/register', data);

    return response.data;
  },
};
