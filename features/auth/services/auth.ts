import { apiService } from "@/lib/axios/apiService";
import { API_ENDPOINTS } from "@/lib/endPoints";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  user: AuthUser;
}

export function login(data: LoginRequest) {
  return apiService.postRequest<AuthResponse, LoginRequest>(
    API_ENDPOINTS.auth.login,
    data
  );
}

export function register(data: RegisterRequest) {
  return apiService.postRequest<AuthResponse, RegisterRequest>(
    API_ENDPOINTS.auth.register,
    data
  );
}