/** @author Gonuguntala Jaikar Ramu */

export interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  message: string;
}

export interface Employee {
  id?: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  active: boolean;
}
