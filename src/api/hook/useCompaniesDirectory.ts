import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

export interface CompanyClient {
  id: string;
  name: string;
  industry: string;
  employeeCount: number;
  licenseTier: 'Enterprise' | 'Pro' | 'Starter';
  status: 'Active' | 'Onboarding' | 'Suspended';
  contactEmail: string;
  onboardedDate?: string;
  iconName?: string;
  iconColor?: string;
  iconBg?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateCompanyInput = Omit<CompanyClient, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateCompanyInput = Partial<CreateCompanyInput>;

export interface CompanyQueryParams {
  search?: string;
  status?: string;
}

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Fetch list of companies with optional search & status filters
 * Route: GET /api/v1/platform/companies
 */
export const useCompaniesQuery = (params?: CompanyQueryParams) => {
  return useQuery<CompanyClient[]>({
    queryKey: ['companies', params],
    queryFn: async () => {
      const response = await apiClient.get('/platform/companies', {
        params,
      });
      const data = response.data?.data;
      return Array.isArray(data) ? data : (data?.companies || []);
    },
  });
};

/**
 * Fetch a single client company by ID
 * Route: GET /api/v1/platform/companies/:id
 */
export const useCompanyQuery = (id: string | undefined) => {
  return useQuery<CompanyClient>({
    queryKey: ['company', id],
    queryFn: async () => {
      if (!id) throw new Error('Company ID is required');
      const response = await apiClient.get(`/platform/companies/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

// ─── Mutation Hooks ──────────────────────────────────────────────────────────

/**
 * Create a new client company
 * Route: POST /api/v1/platform/companies
 */
export const useCreateCompanyMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<CompanyClient, Error, CreateCompanyInput>({
    mutationFn: async (newCompany) => {
      const response = await apiClient.post('/platform/companies', newCompany);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });
};

/**
 * Update a client company by ID
 * Route: PATCH /api/v1/platform/companies/:id
 */
export const useUpdateCompanyMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<CompanyClient, Error, { id: string; data: UpdateCompanyInput }>({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.patch(`/platform/companies/${id}`, data);
      return response.data.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['company', variables.id] });
    },
  });
};

/**
 * Delete a client company by ID
 * Route: DELETE /api/v1/platform/companies/:id
 */
export const useDeleteCompanyMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<{ success: boolean; message: string }, Error, string>({
    mutationFn: async (id) => {
      const response = await apiClient.delete(`/platform/companies/${id}`);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });
};
