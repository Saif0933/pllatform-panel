import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

// ─── Interfaces & Types ──────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string | null;
  status: 'Active' | 'Inactive' | 'Suspended';
  lastLoginAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdminInput {
  name: string;
  email: string;
  password: string;
  role?: 'SUPER_ADMIN' | 'PLATFORM_ADMIN' | 'ADMIN';
  avatar?: string;
  status?: 'Active' | 'Inactive' | 'Suspended';
}

export interface LoginAdminInput {
  email: string;
  password: string;
}

export interface AdminAuthResponseData {
  admin: AdminUser;
  token: string;
}

export interface BaseApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ─── Hooks ───────────────────────────────────────────────────────────────────

/**
 * Hook to Create / Register a new Platform Admin User
 * Route: POST /api/v1/admin/auth/create
 */
export const useCreateAdminMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<AdminAuthResponseData, Error, CreateAdminInput>({
    mutationFn: async (payload: CreateAdminInput) => {
      const response = await apiClient.post<BaseApiResponse<AdminAuthResponseData>>(
        '/admin/auth/create',
        payload
      );
      return response.data.data;
    },
    onSuccess: (data) => {
      if (data?.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('hrms_logged_in', 'true');
      }
      queryClient.invalidateQueries({ queryKey: ['adminMe'] });
      queryClient.invalidateQueries({ queryKey: ['allAdmins'] });
    },
  });
};

/**
 * Hook to Login Platform Admin User via Email & Password
 * Route: POST /api/v1/admin/auth/login
 */
export const useLoginAdminMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<AdminAuthResponseData, Error, LoginAdminInput>({
    mutationFn: async (credentials: LoginAdminInput) => {
      const response = await apiClient.post<BaseApiResponse<AdminAuthResponseData>>(
        '/admin/auth/login',
        credentials
      );
      return response.data.data;
    },
    onSuccess: (data) => {
      if (data?.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('hrms_logged_in', 'true');
      }
      queryClient.invalidateQueries({ queryKey: ['adminMe'] });
      queryClient.invalidateQueries({ queryKey: ['allAdmins'] });
    },
  });
};

/**
 * Hook to Fetch Current Logged-in Admin User Profile
 * Route: GET /api/v1/admin/auth/me
 */
export const useAdminMeQuery = (enabled: boolean = true) => {
  return useQuery<AdminUser>({
    queryKey: ['adminMe'],
    queryFn: async () => {
      const response = await apiClient.get<BaseApiResponse<{ admin: AdminUser }>>(
        '/admin/auth/me'
      );
      return response.data.data.admin;
    },
    enabled: enabled && !!localStorage.getItem('token'),
  });
};

/**
 * Hook to Fetch List of All Platform Admin Users
 * Route: GET /api/v1/admin/auth/all
 */
export const useAllAdminsQuery = (enabled: boolean = true) => {
  return useQuery<AdminUser[]>({
    queryKey: ['allAdmins'],
    queryFn: async () => {
      const response = await apiClient.get<BaseApiResponse<AdminUser[]>>(
        '/admin/auth/all'
      );
      return response.data.data;
    },
    enabled: enabled && !!localStorage.getItem('token'),
  });
};

/**
 * Custom Admin Logout Helper Hook
 */
export const useAdminLogout = () => {
  const queryClient = useQueryClient();

  return () => {
    localStorage.removeItem('token');
    localStorage.removeItem('hrms_logged_in');
    queryClient.clear();
  };
};
