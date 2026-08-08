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
}

export interface UpdateUserRequest {
  name: string;
  email: string;
  role?: string;
}

export function fetchUsers() {
  return apiService.getRequest<User[]>(API_ENDPOINTS.users.list);
}

export function updateUser({
  id,
  data,
}: {
  id: string;
  data: UpdateUserRequest;
}) {
  return apiService.putRequest(API_ENDPOINTS.users.detail(id), data);
}

export function deleteUser(id: string) {
  return apiService.deleteRequest(API_ENDPOINTS.users.detail(id));
}
