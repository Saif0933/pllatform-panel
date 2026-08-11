import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../apiClient';

// ─── Interfaces & Types ──────────────────────────────────────────────────────

export interface SubscriptionPlan {
  id: string;
  code: string;
  name: string;
  tagline?: string | null;
  icon?: string | null;
  iconBg?: string | null;
  price: number;
  billing: string;
  btnText: string;
  btnStyle?: string | null;
  checkColor?: string | null;
  popular: boolean;
  features: string[];
  maxEmployees: number;
  status: 'ACTIVE' | 'INACTIVE';
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface OrganizationSubscription {
  id: string;
  organizationId: string;
  planId: string;
  status: string;
  billingCycle: 'ANNUAL' | 'MONTHLY';
  pricePaid: number;
  startDate: string;
  endDate?: string | null;
  autoRenew: boolean;
  paymentStatus: string;
  plan?: SubscriptionPlan;
  createdAt?: string;
  updatedAt?: string;
}

export interface CurrentSubscriptionResponse {
  isSubscribed: boolean;
  subscriptionId?: string;
  organizationId?: string;
  currentPlan: SubscriptionPlan;
  status: string;
  billingCycle: string;
  pricePaid?: number;
  startDate?: string | null;
  endDate?: string | null;
  autoRenew?: boolean;
  paymentStatus?: string;
}

export interface FeatureComparisonRow {
  id: string;
  label: string;
  basic: string;
  pro: string;
  ent: string;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubscribePlanPayload {
  planId: string;
  billingCycle?: 'ANNUAL' | 'MONTHLY';
  organizationId?: string;
}

export type CreateSubscriptionPlanPayload = Omit<
  SubscriptionPlan,
  'id' | 'createdAt' | 'updatedAt'
>;

export type UpdateSubscriptionPlanPayload = Partial<CreateSubscriptionPlanPayload>;

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Fetch all available subscription plans
 * Route: GET /api/v1/subscriptions/plans
 */
export const useSubscriptionPlansQuery = () => {
  return useQuery<SubscriptionPlan[]>({
    queryKey: ['subscriptionPlans'],
    queryFn: async () => {
      const response = await apiClient.get('/subscriptions/plans');
      const data = response.data?.data;
      return Array.isArray(data) ? data : [];
    },
  });
};

/**
 * Fetch a single subscription plan by ID or code
 * Route: GET /api/v1/subscriptions/plans/:id
 */
export const useSubscriptionPlanQuery = (idOrCode: string | undefined) => {
  return useQuery<SubscriptionPlan>({
    queryKey: ['subscriptionPlan', idOrCode],
    queryFn: async () => {
      if (!idOrCode) throw new Error('Plan ID or Code is required');
      const response = await apiClient.get(`/subscriptions/plans/${idOrCode}`);
      return response.data?.data;
    },
    enabled: !!idOrCode,
  });
};

/**
 * Fetch current active subscription for an organization
 * Route: GET /api/v1/subscriptions/current
 */
export const useCurrentSubscriptionQuery = (organizationId?: string) => {
  return useQuery<CurrentSubscriptionResponse>({
    queryKey: ['currentSubscription', organizationId],
    queryFn: async () => {
      const response = await apiClient.get('/subscriptions/current', {
        params: organizationId ? { organizationId } : undefined,
      });
      return response.data?.data;
    },
  });
};

/**
 * Fetch feature comparison matrix table
 * Route: GET /api/v1/subscriptions/compare
 */
export const useSubscriptionComparisonsQuery = () => {
  return useQuery<FeatureComparisonRow[]>({
    queryKey: ['subscriptionComparisons'],
    queryFn: async () => {
      const response = await apiClient.get('/subscriptions/compare');
      const data = response.data?.data;
      return Array.isArray(data) ? data : [];
    },
  });
};

// ─── Mutation Hooks ──────────────────────────────────────────────────────────

/**
 * Subscribe or upgrade organization plan
 * Route: POST /api/v1/subscriptions/subscribe
 */
export const useSubscribePlanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<OrganizationSubscription, Error, SubscribePlanPayload>({
    mutationFn: async (payload) => {
      const response = await apiClient.post('/subscriptions/subscribe', payload);
      return response.data?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentSubscription'] });
      queryClient.invalidateQueries({ queryKey: ['subscriptionPlans'] });
    },
  });
};

/**
 * Create a new subscription plan (Admin)
 * Route: POST /api/v1/subscriptions/plans
 */
export const useCreateSubscriptionPlanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<SubscriptionPlan, Error, CreateSubscriptionPlanPayload>({
    mutationFn: async (payload) => {
      const response = await apiClient.post('/subscriptions/plans', payload);
      return response.data?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionPlans'] });
    },
  });
};

/**
 * Update an existing subscription plan by ID (Admin)
 * Route: PATCH /api/v1/subscriptions/plans/:id
 */
export const useUpdateSubscriptionPlanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SubscriptionPlan,
    Error,
    { id: string; data: UpdateSubscriptionPlanPayload }
  >({
    mutationFn: async ({ id, data }) => {
      const response = await apiClient.patch(`/subscriptions/plans/${id}`, data);
      return response.data?.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionPlans'] });
      queryClient.invalidateQueries({ queryKey: ['subscriptionPlan', variables.id] });
    },
  });
};

/**
 * Delete a subscription plan by ID (Admin)
 * Route: DELETE /api/v1/subscriptions/plans/:id
 */
export const useDeleteSubscriptionPlanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<{ success: boolean; message: string }, Error, string>({
    mutationFn: async (id) => {
      const response = await apiClient.delete(`/subscriptions/plans/${id}`);
      return response.data?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionPlans'] });
    },
  });
};
