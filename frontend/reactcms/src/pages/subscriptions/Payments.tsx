import { useState } from 'react';
import { useGateways, usePayments, usePaymentLogs } from '@/hooks/queries/payments';
import { useCreatePayment, useCapturePayment, useRefundPayment } from '@/hooks/mutations/payments';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CreditCard, Filter, Plus, Eye, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function Payments() {
  const { data: gateways } = useGateways();
  const [filterVariant, setFilterVariant] = useState<string>('');
  const [filterCurrency, setFilterCurrency] = useState<string>('');
  const { data: payments, isLoading, error } = usePayments(
    { variant: filterVariant || undefined, currency: filterCurrency || undefined }
  );
  const createPayment = useCreatePayment();
  const capture = useCapturePayment();
  const refund = useRefundPayment();

  const [amount, setAmount] = useState<string>('10.99');
  const [currency, setCurrency] = useState<string>('USD');
  const [gateway, setGateway] = useState<string | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const logsQuery = usePaymentLogs(selectedId as any, { enabled: !!selectedId });

  const gatewayLabel = (variant?: string) => {
    if (!variant) return '';
    const g = gateways?.find(x => x.provider === variant || x.id === variant);
    return g ? `${g.name} (${variant})` : variant;
  };

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gateway) return;
    createPayment.mutate(
      { amount, currency, gateway },
      {
        onSuccess: (p: any) => {
          const redirectUrl = p?.checkout_url || p?.url || p?.authorization_url;
          if (redirectUrl && typeof window !== 'undefined') {
            window.location.href = redirectUrl as string;
            return;
          }
          // Some providers need client_secret handling client-side; leave on page if not provided
        },
      }
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'succeeded':
      case 'captured':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
      case 'canceled':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'waiting':
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium";
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'succeeded':
      case 'captured':
        return `${baseClasses} bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200`;
      case 'failed':
      case 'canceled':
        return `${baseClasses} bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200`;
      case 'waiting':
      case 'pending':
        return `${baseClasses} bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200`;
      default:
        return `${baseClasses} bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payments</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your payment transactions</p>
        </div>
      </div>

      {/* Create Payment Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Create New Payment</h2>
          </div>
        </div>
        <div className="p-6">
          <form onSubmit={onCreate} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount</label>
              <Input 
                type="number" 
                step="0.01" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                min={0}
                placeholder="10.99"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
              <Input 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value.toUpperCase())} 
                placeholder="USD"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Gateway</label>
              <select 
                className="w-full h-10 px-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                value={gateway} 
                onChange={(e) => setGateway(e.target.value)}
              >
                <option value="" disabled>Select gateway</option>
                {gateways?.filter(g => g.active).map(g => (
                  <option key={g.id} value={g.provider}>{g.name} ({g.provider})</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button 
                type="submit" 
                disabled={!gateway || createPayment.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                {createPayment.isPending ? 'Creating...' : 'Create Payment'}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Payments List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Payment History</h2>
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-gray-500" />
              <div className="flex gap-2">
                <select 
                  className="h-9 px-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white" 
                  value={filterVariant} 
                  onChange={(e) => setFilterVariant(e.target.value)}
                >
                  <option value="">All Gateways</option>
                  {gateways?.map(g => (
                    <option key={g.id} value={g.provider}>{g.name}</option>
                  ))}
                </select>
                <Input 
                  className="h-9 w-24" 
                  value={filterCurrency} 
                  onChange={(e) => setFilterCurrency(e.target.value.toUpperCase())} 
                  placeholder="USD" 
                />
              </div>
            </div>
          </div>
        </div>
        <div className="p-6">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded w-1/4" />
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 animate-pulse rounded w-1/2" />
                  </div>
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 animate-pulse rounded w-16" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-red-600 dark:text-red-400">{String((error as any)?.message || error)}</p>
              </div>
            </div>
          ) : payments && payments.length > 0 ? (
            <div className="space-y-3">
              {payments.map((p) => {
                const canCapture = ['authorized', 'requires_capture'].includes(String(p.status));
                const canRefund = ['captured', 'succeeded', 'paid', 'confirmed'].includes(String(p.status));
                return (
                  <div key={String(p.id)} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(p.status)}
                          <span className="font-medium text-gray-900 dark:text-white">#{p.id}</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={getStatusBadge(p.status)}>
                              {p.status}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {gatewayLabel(p.variant)}
                            </span>
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {p.created ? new Date(p.created).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            }) : 'No date'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {p.total ? `${p.currency} ${p.total}` : 'N/A'}
                          </div>
                          {p.description && (
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {p.description}
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => setSelectedId(p.id)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          {canCapture && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              disabled={capture.isPending} 
                              onClick={() => capture.mutate(p.id)}
                              className="text-green-600 border-green-600 hover:bg-green-50"
                            >
                              {capture.isPending ? 'Capturing...' : 'Capture'}
                            </Button>
                          )}
                          {canRefund && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              disabled={refund.isPending} 
                              onClick={() => refund.mutate(p.id)}
                              className="text-red-600 border-red-600 hover:bg-red-50"
                            >
                              {refund.isPending ? 'Refunding...' : 'Refund'}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No payments found</h3>
              <p className="text-gray-600 dark:text-gray-400">Create your first payment to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Logs panel */}
      {selectedId && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Payment Logs #{selectedId}</h2>
              <Button variant="ghost" onClick={() => setSelectedId(null)} className="text-gray-500 hover:text-gray-700">
                ✕
              </Button>
            </div>
          </div>
          <div className="p-6">
            {logsQuery.isLoading ? (
              <div className="space-y-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex space-x-3">
                    <div className="w-2 h-2 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-full mt-2" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 animate-pulse rounded w-1/4" />
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : logsQuery.error ? (
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-red-600 dark:text-red-400">{String((logsQuery.error as any)?.message || logsQuery.error)}</p>
              </div>
            ) : logsQuery.data && logsQuery.data.length > 0 ? (
              <div className="space-y-4">
                {logsQuery.data.map((log) => {
                  const levelColors = {
                    info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200',
                    warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200',
                    error: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                  };
                  return (
                    <div key={String(log.id)} className="flex space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className={`px-2 py-1 rounded text-xs font-medium ${levelColors[log.level as keyof typeof levelColors] || 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200'}`}>
                        {log.level.toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                          {new Date(log.timestamp).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-900 dark:text-white">{log.message}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 dark:text-gray-400">No logs available for this payment.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
