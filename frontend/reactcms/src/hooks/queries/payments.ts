import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { getGateways, listPayments, getPaymentLogs, getPaymentSuccess, getPaymentFailure, type Gateway, type Payment, type PaymentLog, type PaymentFilters } from '@/api/payments';

export const paymentsKeys = {
  all: ['payments'] as const,
  gateways: () => [...paymentsKeys.all, 'gateways'] as const,
  list: () => [...paymentsKeys.all, 'list'] as const,
  logs: (id: string | number) => [...paymentsKeys.all, id, 'logs'] as const,
  success: (id: string | number) => [...paymentsKeys.all, id, 'success'] as const,
  failure: (id: string | number) => [...paymentsKeys.all, id, 'failure'] as const,
};

type Opts<T> = Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>;

export function useGateways(options?: Opts<Gateway[]>) {
  return useQuery({ queryKey: paymentsKeys.gateways(), queryFn: getGateways, staleTime: 60_000, ...options });
}

export function usePayments(filters?: PaymentFilters, options?: Opts<Payment[]>) {
  return useQuery({
    queryKey: [...paymentsKeys.list(), filters?.variant || '', filters?.currency || ''],
    queryFn: () => listPayments(filters),
    staleTime: 10_000,
    ...options,
  });
}

export function usePaymentLogs(id: string | number, options?: Opts<PaymentLog[]>) {
  return useQuery({ queryKey: paymentsKeys.logs(id), queryFn: () => getPaymentLogs(id), enabled: !!id, ...options });
}

export function usePaymentSuccess(id: string | number, options?: Opts<Payment>) {
  return useQuery({ queryKey: paymentsKeys.success(id), queryFn: () => getPaymentSuccess(id), enabled: !!id, ...options });
}

export function usePaymentFailure(id: string | number, options?: Opts<{ id: string | number; status: string; reason?: string }>) {
  return useQuery({ queryKey: paymentsKeys.failure(id), queryFn: () => getPaymentFailure(id), enabled: !!id, ...options });
}
