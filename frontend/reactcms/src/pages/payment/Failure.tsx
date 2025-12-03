import { useParams, Link } from 'react-router-dom';
import { usePaymentFailure } from '@/hooks/queries/payments';

export default function PaymentFailure() {
  const { id } = useParams();
  const pid = id as string;
  const { data, isLoading, error } = usePaymentFailure(pid);

  if (!pid) return <div className="p-6">Missing payment id</div>;
  if (isLoading) return <div className="p-6">Loading payment...</div>;
  if (error) return <div className="p-6 text-red-600">{String((error as any)?.message || error)}</div>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Payment Failed or Canceled</h1>
      <p>Payment <strong>{pid}</strong> status: <strong>{data?.status}</strong></p>
      {data?.reason && <p>Reason: {data.reason}</p>}
      <Link className="text-primary-600 underline" to="/subscriptions/payments">Back to payments</Link>
    </div>
  );
}
