import { apiGet, apiPost } from '@/lib/http';

export type Gateway = {
  id: string;
  name: string;
  provider: 'stripe' | 'flutterwave' | 'paystack' | string;
  active: boolean;
};

// List item shape from GET /payments/
export type Payment = {
  id: number | string;
  status: 'waiting' | 'confirmed' | 'created' | 'requires_action' | 'authorized' | 'captured' | 'refunded' | 'failed' | string;
  variant?: string; // e.g., 'stripe'
  currency: string;
  total?: string; // e.g., "10.99" or "0.00"
  description?: string;
  order_id?: string | number | null;
  created?: string;
  modified?: string;
  metadata?: Record<string, any>;
};

// Create response shape from POST create
export type CreatePaymentResponse = {
  payment_id: number | string;
  status: 'confirmed' | string;
  intent_id?: string;
  client_secret?: string;
  amount: number; // 10.99
  currency: string;
};

export type PaymentLog = {
  id: number | string;
  payment_id: number | string;
  level: 'info' | 'warning' | 'error' | string;
  message: string;
  timestamp: string;
  raw?: any;
};

export async function getGateways(): Promise<Gateway[]> {
  return apiGet('/payments/gateways/');
}

export type PaymentFilters = { variant?: string; currency?: string };

export async function listPayments(filters?: PaymentFilters): Promise<Payment[]> {
  let path = '/payments/';
  if (filters && (filters.variant || filters.currency)) {
    const qs = new URLSearchParams();
    if (filters.variant) qs.set('variant', filters.variant);
    if (filters.currency) qs.set('currency', filters.currency);
    path += `?${qs.toString()}`;
  }
  return apiGet(path);
}

export async function createPayment(body: Record<string, any>): Promise<CreatePaymentResponse> {
  return apiPost('/payments/create_payment/', body);
}

export async function capturePayment(id: number | string): Promise<Payment> {
  return apiPost(`/payments/${id}/capture_payment/`, {});
}

export async function refundPayment(id: number | string): Promise<Payment> {
  return apiPost(`/payments/${id}/refund_payment/`, {});
}

export async function getPaymentLogs(id: number | string): Promise<PaymentLog[]> {
  return apiGet(`/payments/${id}/logs/`);
}

export async function getPaymentSuccess(id: number | string): Promise<Payment> {
  return apiGet(`/payments/${id}/success/`);
}

export async function getPaymentFailure(id: number | string): Promise<{ id: string | number; status: string; reason?: string }> {
  return apiGet(`/payments/${id}/failure/`);
}
