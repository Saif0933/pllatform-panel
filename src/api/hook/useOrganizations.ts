import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

export interface OrganizationAddress {
  id?: string;
  country?: string;
  state?: string;
  city?: string;
  district?: string;
  area?: string;
  street?: string;
  buildingName?: string;
  floor?: string;
  landmark?: string;
  pincode?: string;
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
  password?: string;
  companyType?: 'PRIVATE' | 'PUBLIC' | 'LLP' | 'PARTNERSHIP';
  address?: Omit<OrganizationAddress, 'id'>;
  country?: string;
  state?: string;
  city?: string;
  district?: string;
  area?: string;
  street?: string;
  buildingName?: string;
  floor?: string;
  landmark?: string;
  pincode?: string;
  postalCode?: string;
  latitude?: string;
  longitude?: string;
};

export type UpdateOrganizationDTO = Partial<CreateOrganizationDTO>;

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ListResponse {
  organizations: Organization[];
  pagination?: PaginationInfo;
}

export interface DetailResponse {
  organization: Organization;
}

export interface MemberResponse {
  organization: Organization;
  members: any[];
}

export interface AddMemberDTO {
  userId: string;
  roleId?: string;
}

export interface UpdateMembershipDTO {
  roleId?: string;
  status?: 'ACTIVE' | 'PENDING' | 'SUSPENDED';
}

// ─── Organization Query Hooks ────────────────────────────────────────────────

/**
 * Fetch a paginated list of organizations
 * Route: GET /api/v1/organizations
 */
export const useOrganizationsQuery = (page: number = 1, limit: number = 20) => {
  return useQuery<ListResponse>({
    queryKey: ['organizations', { page, limit }],
    queryFn: async () => {
      const response = await apiClient.get('/organizations', {
        params: { page, limit },
      });
      const resData = response.data?.data;
      if (!resData) {
        return { organizations: [], pagination: { page, limit, total: 0, totalPages: 0 } };
      }
      if (Array.isArray(resData)) {
        return {
          organizations: resData,
          pagination: { page, limit, total: resData.length, totalPages: 1 },
        };
      }
      return {
        organizations: Array.isArray(resData.organizations) ? resData.organizations : [],
        pagination: resData.pagination || { page, limit, total: 0, totalPages: 0 },
      };
    },
  });
};

/**
 * Fetch current user's organizations
 * Route: GET /api/v1/organizations/me
 */
export const useMyOrganizationsQuery = () => {
  return useQuery<Organization[]>({
    queryKey: ['myOrganizations'],
    queryFn: async () => {
      const response = await apiClient.get('/organizations/me');
      const resData = response.data?.data;
      return Array.isArray(resData?.organizations)
        ? resData.organizations
        : Array.isArray(resData)
        ? resData
        : [];
    },
  });
};

/**
 * Fetch a single organization by ID
 * Route: GET /api/v1/organizations/:id
 */
export const useOrganizationQuery = (id: string | undefined) => {
  return useQuery<DetailResponse | null>({
    queryKey: ['organization', id],
    queryFn: async () => {
      if (!id) return null;
      const response = await apiClient.get(`/organizations/${id}`);
      const resData = response.data?.data;
      if (!resData) return null;
      if (resData.organization) {
        return { organization: resData.organization };
      }
      return { organization: resData as Organization };
    },
    enabled: !!id,
  });
};

// ─── Organization Mutation Hooks ─────────────────────────────────────────────

/**
 * Create a new organization
 * Route: POST /api/v1/organizations
 */
export const useCreateOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<DetailResponse, Error, CreateOrganizationDTO>({
    mutationFn: async (newOrg) => {
      const response = await apiClient.post('/organizations', newOrg);
      const resData = response.data?.data;
      if (resData?.organization) {
        return { organization: resData.organization };
      }
      return { organization: resData as Organization };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['myOrganizations'] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });
};

/**
 * Update an existing organization
 * Route: PATCH /api/v1/organizations/:id
 */
export const useUpdateOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<DetailResponse, Error, { id: string; data: UpdateOrganizationDTO }>({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.patch(`/organizations/${id}`, data);
      const resData = response.data?.data;
      if (resData?.organization) {
        return { organization: resData.organization };
      }
      return { organization: resData as Organization };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['myOrganizations'] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['organization', variables.id] });
    },
  });
};

/**
 * Delete an organization
 * Route: DELETE /api/v1/organizations/:id
 */
export const useDeleteOrganizationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await apiClient.delete(`/organizations/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['myOrganizations'] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });
};

// ─── Membership Hooks ────────────────────────────────────────────────────────

/**
 * Fetch all members of an organization
 * Route: GET /api/v1/organizations/:orgId/members
 */
export const useOrganizationMembersQuery = (orgId: string | undefined, statusFilter?: string) => {
  return useQuery<MemberResponse | null>({
    queryKey: ['orgMembers', orgId, statusFilter],
    queryFn: async () => {
      if (!orgId) return null;
      const response = await apiClient.get(`/organizations/${orgId}/members`, {
        params: statusFilter ? { status: statusFilter } : undefined,
      });
      return response.data?.data || null;
    },
    enabled: !!orgId,
  });
};

/**
 * Fetch single member's membership details
 * Route: GET /api/v1/organizations/:orgId/members/:userId
 */
export const useOrganizationMembershipQuery = (orgId: string | undefined, userId: string | undefined) => {
  return useQuery<any>({
    queryKey: ['orgMembership', orgId, userId],
    queryFn: async () => {
      if (!orgId || !userId) return null;
      const response = await apiClient.get(`/organizations/${orgId}/members/${userId}`);
      return response.data?.data?.membership || response.data?.data;
    },
    enabled: !!orgId && !!userId,
  });
};

/**
 * Add a member to an organization
 * Route: POST /api/v1/organizations/:orgId/members
 */
export const useAddOrganizationMemberMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<any, Error, { orgId: string; data: AddMemberDTO }>({
    mutationFn: async ({ orgId, data }) => {
      const response = await apiClient.post(`/organizations/${orgId}/members`, data);
      return response.data?.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orgMembers', variables.orgId] });
    },
  });
};

/**
 * Update member's role or status in organization
 * Route: PATCH /api/v1/organizations/:orgId/members/:userId
 */
export const useUpdateOrganizationMembershipMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<any, Error, { orgId: string; userId: string; data: UpdateMembershipDTO }>({
    mutationFn: async ({ orgId, userId, data }) => {
      const response = await apiClient.patch(`/organizations/${orgId}/members/${userId}`, data);
      return response.data?.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orgMembers', variables.orgId] });
      queryClient.invalidateQueries({ queryKey: ['orgMembership', variables.orgId, variables.userId] });
    },
  });
};

/**
 * Remove a member from an organization
 * Route: DELETE /api/v1/organizations/:orgId/members/:userId
 */
export const useRemoveOrganizationMemberMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { orgId: string; userId: string }>({
    mutationFn: async ({ orgId, userId }) => {
      await apiClient.delete(`/organizations/${orgId}/members/${userId}`);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orgMembers', variables.orgId] });
    },
  });
};
