import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { getPlans, getStatus, getMyLimits, type Plan, type SubscriptionStatus, type Limits } from '@/api/subscriptions';

export const subsKeys = {
  all: ['subs'] as const,
  plans: () => [...subsKeys.all, 'plans'] as const,
  status: () => [...subsKeys.all, 'status'] as const,
  limits: () => [...subsKeys.all, 'limits'] as const,
};

export function usePlans(options?: UseQueryOptions<Plan[]>) {
  return useQuery({ queryKey: subsKeys.plans(), queryFn: getPlans, staleTime: 60_000, ...options });
}

export function useSubscriptionStatus(options?: UseQueryOptions<SubscriptionStatus[]>) {
  return useQuery({ queryKey: subsKeys.status(), queryFn: getStatus, ...options });
}

export function useMyLimits(options?: UseQueryOptions<Limits>) {
  return useQuery({ queryKey: subsKeys.limits(), queryFn: getMyLimits, staleTime: 30_000, ...options });
}
