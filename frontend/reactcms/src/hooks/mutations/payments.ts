import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPayment, capturePayment, refundPayment } from '@/api/payments';
import { paymentsKeys } from '@/hooks/queries/payments';
import { useToast } from '@/hooks/use-toast';

export function useCreatePayment() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: createPayment,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: paymentsKeys.list() });
      toast.success({ title: 'Payment created' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Failed to create payment';
      toast.error({ title: 'Error', description: msg });
    },
  });
}

export function useCapturePayment() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: (id: string | number) => capturePayment(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: paymentsKeys.list() });
      qc.invalidateQueries({ queryKey: paymentsKeys.logs(id) });
      toast.success({ title: 'Payment captured' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Failed to capture payment';
      toast.error({ title: 'Error', description: msg });
    },
  });
}

export function useRefundPayment() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: (id: string | number) => refundPayment(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: paymentsKeys.list() });
      qc.invalidateQueries({ queryKey: paymentsKeys.logs(id) });
      toast.success({ title: 'Payment refunded' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Failed to refund payment';
      toast.error({ title: 'Error', description: msg });
    },
  });
}
