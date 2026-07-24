import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

// ─── Interfaces & Types ──────────────────────────────────────────────────────

export interface PlatformLoginInput {
  email: string;
  password?: string;
}

export interface PlatformAdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface PlatformLoginResponseData {
  token: string;
  admin: PlatformAdminUser;
}

// ─── Hooks ───────────────────────────────────────────────────────────────────

/**
 * Platform Admin Login Mutation Hook
 * Route: POST /api/v1/platform/login
 */
export const usePlatformLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<PlatformLoginResponseData, Error, PlatformLoginInput>({
    mutationFn: async (credentials: PlatformLoginInput) => {
      const response = await apiClient.post('/platform/login', credentials);
      // Backend response: { success: true, message: "...", data: { token, admin } }
      return response.data.data;
    },
    onSuccess: (data) => {
      if (data?.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('hrms_logged_in', 'true');
      }
      queryClient.invalidateQueries({ queryKey: ['platformMe'] });
    },
  });
};

/**
 * Fetch Current Platform Admin Profile Hook
 * Route: GET /api/v1/platform/me
 */
export const usePlatformMeQuery = (enabled: boolean = true) => {
  return useQuery<PlatformAdminUser>({
    queryKey: ['platformMe'],
    queryFn: async () => {
      const response = await apiClient.get('/platform/me');
      return response.data.data.admin;
    },
    enabled: enabled && !!localStorage.getItem('token'),
  });
};

/**
 * Platform Logout Helper
 */
export const usePlatformLogout = () => {
  const queryClient = useQueryClient();

  return () => {
    localStorage.removeItem('token');
    localStorage.removeItem('hrms_logged_in');
    queryClient.clear();
  };
};
