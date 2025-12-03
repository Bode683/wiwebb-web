import { apiGet, apiPost } from '@/lib/http';

export type Plan = {
  id: number;
  name: string;
  description?: string;
  default?: boolean;
  available?: boolean;
  requires_payment?: boolean;
  requires_invoice?: boolean;
  auto_renew?: boolean;
  created?: string;
  daily_time_minutes?: number | null;
  daily_data_mb?: number | null;
  stripe_product_id?: string;
  metadata?: Record<string, any>;
  pricings?: Array<{
    id: number;
    amount: string;
    currency: string;
    interval: 'day' | 'week' | 'month' | 'year' | string;
    trial_period_days: number;
    active: boolean;
    stripe_price_id?: string;
    created?: string;
  }>;
  // Legacy field for backward compatibility
  prices?: Array<{
    id: string | number;
    currency: string;
    unit_amount: number;
    interval: 'day' | 'week' | 'month' | 'year' | string;
    active: boolean;
  }>;
};

export type SubscriptionStatus = {
  id: string;
  plan_id: number;
  plan_name: string;
  status: 'active' | 'trialing' | 'past_due' | 'canceled' | 'incomplete' | string;
  current_period_end?: string;
  cancel_at_period_end?: boolean;
  metadata?: Record<string, any>;
};

export type Limits = {
  [key: string]: number | string | boolean | null;
};

export async function getPlans(): Promise<Plan[]> {
  return apiGet('/subscriptions/plans/');
}

export async function subscribe(plan_id: number): Promise<SubscriptionStatus> {
  return apiPost('/subscriptions/subscribe/', { plan_id });
}

export async function cancel(subscription_id: string): Promise<SubscriptionStatus> {
  return apiPost('/subscriptions/cancel/', { subscription_id });
}

export async function getStatus(): Promise<SubscriptionStatus[]> {
  return apiGet('/subscriptions/status/');
}

export async function getMyLimits(): Promise<Limits> {
  return apiGet('/subscriptions/me/limits/');
}
