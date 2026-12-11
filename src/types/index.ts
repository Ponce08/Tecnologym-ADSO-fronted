export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: {
    id: string;
    name: 'Admin' | 'Cliente';
    description: string;
  };
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  result: {
    user: User;
    token: string;
  };
}
