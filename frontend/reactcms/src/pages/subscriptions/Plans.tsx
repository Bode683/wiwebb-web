import { usePlans, useSubscriptionStatus } from '@/hooks/queries/subscriptions';
import { useSubscribe, useCancelSubscription } from '@/hooks/mutations/subscriptions';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Check, Star, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function Plans() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalState, setModalState] = useState<
    { status: 'idle' | 'loading' | 'success' | 'error'; title: string; description?: string }
  >({ status: 'idle', title: '' });
  const { data: plans, isLoading, error } = usePlans();
  const { data: status } = useSubscriptionStatus();
  const subscribe = useSubscribe();
  const cancel = useCancelSubscription();
  const { toast } = useToast();

  const activePlanId = status?.find(s => s.status === 'active')?.plan_id;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Select the perfect plan for your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-4" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-6" />
              <div className="h-8 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-6" />
              <div className="space-y-2">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h1>
          <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{String((error as any)?.message || error)}</p>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (pricing: any) => {
    const amount = parseFloat(pricing.amount);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: pricing.currency,
    }).format(amount);
  };

  const handleSubscribe = (planId: number) => {
    setModalOpen(true);
    setModalState({ status: 'loading', title: 'Subscribing...', description: 'Please wait while we activate your subscription.' });
    subscribe.mutate(planId, {
      onSuccess: () => {
        setModalState({ status: 'success', title: 'Subscription successful', description: 'Your plan has been activated.' });
      },
      onError: (err: any) => {
        const message = err?.message || 'Something went wrong while subscribing.';
        setModalState({ status: 'error', title: 'Subscription failed', description: String(message) });
      },
    });
  };

  const getPlanFeatures = (plan: any) => {
    const features = [];
    
    if (plan.daily_time_minutes) {
      features.push(`${plan.daily_time_minutes} minutes daily`);
    } else {
      features.push('Unlimited time');
    }
    
    if (plan.daily_data_mb) {
      features.push(`${plan.daily_data_mb}MB daily data`);
    } else {
      features.push('Unlimited data');
    }
    
    if (plan.auto_renew) {
      features.push('Auto-renewal');
    }
    
    if (plan.requires_payment) {
      features.push('Payment required');
    }
    
    if (plan.requires_invoice) {
      features.push('Invoice provided');
    }
    
    return features;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Select the perfect plan for your needs</p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans?.map((plan) => {
          const isActive = activePlanId === plan.id;
          const isPopular = plan.default;
          const activePricing = plan.pricings?.find(p => p.active);
          const features = getPlanFeatures(plan);

          return (
            <div
              key={plan.id}
              className={`relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border-2 transition-all duration-200 hover:shadow-md ${
                isPopular
                  ? 'border-green-500 dark:border-green-400'
                  : isActive
                  ? 'border-blue-500 dark:border-blue-400'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {/* Popular badge */}
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                    <Star className="w-3 h-3" />
                    Popular
                  </span>
                </div>
              )}

              {/* Active badge */}
              {isActive && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    Active
                  </span>
                </div>
              )}

              <div className="p-6">
                {/* Plan name and description */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                  {plan.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
                  )}
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  {activePricing ? (
                    <div>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">
                          {formatPrice(activePricing)}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                          /{activePricing.interval}
                        </span>
                      </div>
                      {activePricing.trial_period_days > 0 && (
                        <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                          {activePricing.trial_period_days} day free trial
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="text-lg font-medium text-gray-900 dark:text-white">Custom pricing</div>
                  )}
                </div>

                {/* Features */}
                <div className="mb-6">
                  <ul className="space-y-2">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action button */}
                <div className="mt-auto">
                  {!plan.available ? (
                    <Button disabled className="w-full">
                      Not Available
                    </Button>
                  ) : isActive ? (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        const subId = (status || []).find(s => s.plan_id === plan.id)?.id as string | undefined;
                        if (!subId) {
                          toast({ title: 'No subscription id found', variant: 'destructive' });
                          return;
                        }
                        cancel.mutate(subId);
                      }}
                      disabled={cancel.isPending}
                    >
                      {cancel.isPending ? 'Cancelling...' : 'Cancel Subscription'}
                    </Button>
                  ) : (
                    <Button
                      className={`w-full ${
                        isPopular
                          ? 'bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700'
                          : ''
                      }`}
                      onClick={() => handleSubscribe(Number(plan.id))}
                      disabled={subscribe.isPending}
                    >
                      {subscribe.isPending ? 'Subscribing...' : 'Get Started'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {plans && plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No plans available at the moment.</p>
        </div>
      )}

      {/* Subscription Status Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            if (modalState.status !== 'loading') setModalOpen(false);
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="relative mx-4 w-full max-w-md rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-800 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              {modalState.status === 'loading' && (
                <div className="mb-3 rounded-full bg-blue-50 dark:bg-blue-900/30 p-3">
                  <Loader2 className="h-8 w-8 text-blue-600 dark:text-blue-400 animate-spin" />
                </div>
              )}
              {modalState.status === 'success' && (
                <div className="mb-3 rounded-full bg-green-50 dark:bg-green-900/30 p-3">
                  <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              )}
              {modalState.status === 'error' && (
                <div className="mb-3 rounded-full bg-red-50 dark:bg-red-900/30 p-3">
                  <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
              )}

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{modalState.title}</h3>
              {modalState.description && (
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{modalState.description}</p>
              )}

              <div className="mt-5 flex gap-3">
                <Button
                  variant={modalState.status === 'error' ? 'destructive' : 'secondary'}
                  onClick={() => setModalOpen(false)}
                  disabled={modalState.status === 'loading'}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
