import { useEffect, useState } from 'react';
import { CreditCard, Receipt } from 'lucide-react';
import { paymentsAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
const UserPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    paymentsAPI.getMy().then(r => setPayments(r.data.payments || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);
  const statusBadge = (s) => ({ paid: 'badge-active', pending: 'badge-pending', failed: 'badge-inactive' }[s] || 'badge-expired');
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">Payment History</h1>
        <p className="text-gray-500 text-sm mt-0.5">All your membership payment transactions</p>
      </div>
      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="card h-16 animate-pulse bg-dark-700" />)}</div>
      ) : payments.length === 0 ? (
        <EmptyState icon={CreditCard} title="No payments yet"
          description="Your payment history will appear here once you subscribe to a plan."
          className="py-20" />
      ) : (
        <div className="card overflow-hidden p-0">
          <table className="table">
            <thead>
              <tr>
                <th>Receipt</th><th>Plan</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p._id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-lime-400" />
                      <span className="font-mono text-xs">{p.receiptNumber || '—'}</span>
                    </div>
                  </td>
                  <td className="font-medium">{p.planId?.name || '—'}</td>
                  <td className="font-heading font-700 text-lime-400">₹{p.amount?.toLocaleString()}</td>
                  <td className="capitalize">{p.method}</td>
                  <td><span className={`badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                  <td>{new Date(p.date || p.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default UserPayments;
