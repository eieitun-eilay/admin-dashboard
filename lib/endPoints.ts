export const API_ENDPOINTS = {
  users: {
    list: "/api/users",
    create: "/api/users",
    detail: (id: string) => `/api/users/${id}`,
  },
    auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
  },
};