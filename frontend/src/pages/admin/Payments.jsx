import { useEffect, useState, useCallback } from 'react';
import { Plus, CreditCard } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { paymentsAPI, membersAPI, plansAPI } from '../../services/api';
import DataTable from '../../components/ui/DataTable';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
const PaymentForm = ({ onClose, onSaved }) => {
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: { status: 'paid', method: 'cash' } });
  useEffect(() => {
    membersAPI.getAll({ limit: 100 }).then(r => setMembers(r.data.members || [])).catch(() => {});
    plansAPI.getAll({ active: 'true' }).then(r => setPlans(r.data.plans || [])).catch(() => {});
  }, []);
  const onSubmit = async (data) => {
    try {
      await paymentsAPI.create({ ...data, amount: Number(data.amount) });
      toast.success('Payment recorded!');
      onSaved(); onClose();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2"><label className="input-label">Member *</label>
          <select {...register('userId', { required: 'Required' })} className="input">
            <option value="">Select member</option>
            {members.map(m => <option key={m._id} value={m._id}>{m.name} ({m.email})</option>)}
          </select></div>
        <div><label className="input-label">Plan</label>
          <select {...register('planId')} className="input">
            <option value="">No plan (manual)</option>
            {plans.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>)}
          </select></div>
        <div><label className="input-label">Amount (₹) *</label>
          <input {...register('amount', { required: 'Required' })} type="number" min="0" placeholder="999" className="input" /></div>
        <div><label className="input-label">Method</label>
          <select {...register('method')} className="input">
            {['cash','card','upi','bank_transfer','online'].map(m => <option key={m} value={m}>{m.replace('_',' ').toUpperCase()}</option>)}
          </select></div>
        <div><label className="input-label">Status</label>
          <select {...register('status')} className="input">
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select></div>
        <div className="sm:col-span-2"><label className="input-label">Transaction ID</label>
          <input {...register('transactionId')} placeholder="Optional" className="input" /></div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">{isSubmitting ? 'Recording...' : 'Record Payment'}</button>
      </div>
    </form>
  );
};
const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const fetch = useCallback(() => {
    setLoading(true);
    paymentsAPI.getAll({ page, limit: 10, status: status || undefined })
      .then(r => { setPayments(r.data.payments || []); setTotal(r.data.pagination?.total || 0); })
      .catch(() => {}).finally(() => setLoading(false));
  }, [page, status]);
  useEffect(() => { fetch(); }, [fetch]);
  const handleExport = async () => {
    try {
      const res = await paymentsAPI.export();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a'); a.href = url; a.download = 'payments.csv'; a.click();
      toast.success('Exported!');
    } catch { toast.error('Export failed'); }
  };
  const statusBadge = s => ({ paid: 'badge-active', pending: 'badge-pending', failed: 'badge-inactive', refunded: 'badge-expired' })[s] || 'badge-expired';
  const columns = [
    { key: 'receiptNumber', label: 'Receipt', render: v => <span className="font-mono text-xs text-gray-400">{v || '—'}</span> },
    { key: 'userId', label: 'Member', render: v => <div><p className="font-medium text-white text-sm">{v?.name}</p><p className="text-xs text-gray-500">{v?.email}</p></div> },
    { key: 'planId', label: 'Plan', render: v => v?.name || <span className="text-gray-600 text-xs">Manual</span> },
    { key: 'amount', label: 'Amount', render: v => <span className="font-heading font-700 text-lime-400">₹{v?.toLocaleString()}</span> },
    { key: 'method', label: 'Method', render: v => <span className="text-xs uppercase font-semibold">{v?.replace('_',' ')}</span> },
    { key: 'status', label: 'Status', render: v => <span className={`badge ${statusBadge(v)}`}>{v}</span> },
    { key: 'date', label: 'Date', render: v => v ? new Date(v).toLocaleDateString() : '—' },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading font-900 text-2xl text-white">Payments</h1>
          <p className="text-gray-500 text-sm">{total} record{total !== 1 ? 's' : ''}</p></div>
        <button onClick={() => setShowForm(true)} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Record Payment
        </button>
      </div>
      <DataTable columns={columns} data={payments} loading={loading}
        searchable={false} totalItems={total} page={page} limit={10} onPageChange={setPage}
        onExport={handleExport}
        emptyTitle="No payments yet" emptyDescription="Payment records will appear once transactions are made."
        filters={
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }} className="input py-2 text-sm max-w-[140px]">
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        }
      />
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Record Payment" size="md">
        <PaymentForm onClose={() => setShowForm(false)} onSaved={fetch} />
      </Modal>
    </div>
  );
};
export default Payments;
