import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

export interface OrganizationAddress {
  id?: string;
  country: string;
  state: string;
  city: string;
  district: string;
  area: string;
  street: string;
  buildingName: string;
  floor?: string;
  landmark?: string;
  pincode: string;
  latitude?: string;
  longitude?: string;
}

export interface Organization {
  id: string;
  name: string;
  legalName?: string;
  code?: string;
  logoUrl?: string;
  type?: 'PRIVATE' | 'PUBLIC' | 'LLP' | 'PARTNERSHIP';
  industry?: string;
  businessCategory?: string;
  description?: string;
  website?: string;
  email?: string;
  mobileNumber?: string;
  landlineNumber?: string;
  foundedDate?: string;
  pan?: string;
  tan?: string;
  gst?: string;
  cin?: string;
  msme?: string;
  iec?: string;
  registrationNumber?: string;
  status: 'ACTIVE' | 'INACTIVE';
  address?: OrganizationAddress;
  createdAt: string;
  updatedAt: string;
}

export type CreateOrganizationDTO = Omit<Organization, 'id' | 'createdAt' | 'updatedAt' | 'address'> & {
  address?: Omit<OrganizationAddress, 'id'>;
};

export type UpdateOrganizationDTO = Partial<CreateOrganizationDTO>;

interface ListResponse {
  organizations: Organization[];
  total: number;
  pages: number;
}

interface DetailResponse {
  organization: Organization;
}

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Fetch a paginated list of organizations
 */
export const useOrganizationsQuery = (page: number = 1, limit: number = 20) => {
  return useQuery<ListResponse>({
    queryKey: ['organizations', { page, limit }],
    queryFn: async () => {
      const response = await apiClient.get('/organizations', {
        params: { page, limit },
      });
      return response.data.data; // Assumes response envelop: { status: 'success', message: '...', data: { ... } }
    },
  });
};

/**
 * Fetch a single organization by ID
 */
export const useOrganizationQuery = (id: string | undefined) => {
  return useQuery<DetailResponse>({
    queryKey: ['organization', id],
    queryFn: async () => {
      if (!id) throw new Error('Organization ID is required');
      const response = await apiClient.get(`/organizations/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

// ─── Mutation Hooks ──────────────────────────────────────────────────────────

/**
 * Create a new organization
 */
export const useCreateOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<DetailResponse, Error, CreateOrganizationDTO>({
    mutationFn: async (newOrg) => {
      const response = await apiClient.post('/organizations', newOrg);
      return response.data.data;
    },
    onSuccess: () => {
      // Invalidate list queries to trigger a refetch
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
    },
  });
};

/**
 * Update an existing organization
 */
export const useUpdateOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<DetailResponse, Error, { id: string; data: UpdateOrganizationDTO }>({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.patch(`/organizations/${id}`, data);
      return response.data.data;
    },
    onSuccess: (data, variables) => {
      // Invalidate list and specific details queries
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['organization', variables.id] });
    },
  });
};

/**
 * Delete an organization
 */
export const useDeleteOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await apiClient.delete(`/organizations/${id}`);
    },
    onSuccess: () => {
      // Invalidate list queries
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
    },
  });
};
