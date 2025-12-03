import { useMutation, useQueryClient } from '@tanstack/react-query';
import { subscribe, cancel } from '@/api/subscriptions';
import { subsKeys } from '@/hooks/queries/subscriptions';
import { useToast } from '@/hooks/use-toast';

export function useSubscribe() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: (plan_id: number) => subscribe(plan_id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: subsKeys.status() });
      qc.invalidateQueries({ queryKey: subsKeys.limits() });
      toast.success({ title: 'Subscribed successfully' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Failed to subscribe';
      toast.error({ title: 'Error', description: msg });
    },
  });
}

export function useCancelSubscription() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: (subscription_id: string) => cancel(subscription_id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: subsKeys.status() });
      qc.invalidateQueries({ queryKey: subsKeys.limits() });
      toast.success({ title: 'Subscription canceled' });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Failed to cancel subscription';
      toast.error({ title: 'Error', description: msg });
    },
  });
}
