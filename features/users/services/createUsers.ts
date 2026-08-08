import { apiService } from "@/lib/axios/apiService";
import { API_ENDPOINTS } from "@/lib/endPoints";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export function fetchUsers() {
  return apiService.getRequest<User[]>(
    API_ENDPOINTS.users.list
  );
}

export function createUser(data: CreateUserRequest) {
  return apiService.postRequest(
    API_ENDPOINTS.users.create,
    data
  );
}