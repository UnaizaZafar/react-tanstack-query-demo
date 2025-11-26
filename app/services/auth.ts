import api from "@/app/lib/axios";

const API_BASE_URL = `auth`;
export interface LoginPayload {
  email: string;
  password: string;
}
export interface User {
  id: string | number; // API may return string or number
  email: string;
  name?: string;
  phone?: string;
  role: string;
  isVerified?: boolean; // Optional, may not be in all responses
  createdAt?: string; // Optional, may not be in all responses
  updatedAt?: string; // Optional, may not be in all responses
}
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  user: User;
  token: string; // API returns 'token' not 'accessToken'
  accessToken?: string; // Optional for backward compatibility
  refreshToken?: string; // Optional, may not be present in all responses
}

const AUTH = {
  async login(payload: LoginPayload) {
    const res = await api.post<ApiResponse<AuthResponse>>(
      `${API_BASE_URL}/login`,
      payload
    );
    return res.data;
  },
};
export default AUTH;
