import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Users } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { membersAPI, plansAPI } from '../../services/api';
import DataTable from '../../components/ui/DataTable';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import toast from 'react-hot-toast';
const MemberForm = ({ member, plans, onClose, onSaved }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: member ? {
      name: member.name, email: member.email, phone: member.phone || '',
      gender: member.gender || '', membershipPlan: member.membershipPlan?._id || '',
      membershipExpiry: member.membershipExpiry ? new Date(member.membershipExpiry).toISOString().split('T')[0] : '',
      isActive: member.isActive,
    } : { isActive: true },
  });
  const onSubmit = async (data) => {
    try {
      if (member) {
        await membersAPI.update(member._id, data);
        toast.success('Member updated!');
      } else {
        await membersAPI.create(data);
        toast.success('Member created!');
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="input-label">Full Name *</label>
          <input {...register('name', { required: 'Required' })} className={`input ${errors.name ? 'input-error' : ''}`} />
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="input-label">Email *</label>
          <input {...register('email', { required: 'Required' })} type="email" className={`input ${errors.email ? 'input-error' : ''}`} disabled={!!member} />
        </div>
        <div>
          <label className="input-label">Phone</label>
          <input {...register('phone')} type="tel" className="input" />
        </div>
        <div>
          <label className="input-label">Gender</label>
          <select {...register('gender')} className="input">
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        {!member && (
          <div>
            <label className="input-label">Password</label>
            <input {...register('password')} type="password" placeholder="Default: default123" className="input" />
          </div>
        )}
        <div>
          <label className="input-label">Membership Plan</label>
          <select {...register('membershipPlan')} className="input">
            <option value="">No plan</option>
            {plans.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>)}
          </select>
        </div>
        <div>
          <label className="input-label">Membership Expiry</label>
          <input {...register('membershipExpiry')} type="date" className="input" />
        </div>
        <div>
          <label className="input-label">Status</label>
          <select {...register('isActive')} className="input">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
          {isSubmitting ? 'Saving...' : member ? 'Update Member' : 'Add Member'}
        </button>
      </div>
    </form>
  );
};
const Members = () => {
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [editMember, setEditMember] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const limit = 10;
  const fetchMembers = useCallback(() => {
    setLoading(true);
    membersAPI.getAll({ page, limit, search: search || undefined, status: status || undefined })
      .then(r => { setMembers(r.data.members || []); setTotal(r.data.pagination?.total || 0); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, search, status]);
  useEffect(() => { fetchMembers(); }, [fetchMembers]);
  useEffect(() => { plansAPI.getAll({ active: 'true' }).then(r => setPlans(r.data.plans || [])).catch(() => {}); }, []);
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await membersAPI.delete(deleteId);
      toast.success('Member deleted');
      setDeleteId(null);
      fetchMembers();
    } catch { toast.error('Failed to delete'); }
    finally { setDeleting(false); }
  };
  const handleExport = async () => {
    try {
      const res = await membersAPI.export();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a'); a.href = url; a.download = 'members.csv'; a.click();
      URL.revokeObjectURL(url);
      toast.success('CSV exported!');
    } catch { toast.error('Export failed'); }
  };
  const columns = [
    {
      key: 'name', label: 'Member', sortable: true,
      render: (v, row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-lime-gradient flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-dark-900">{v?.[0]?.toUpperCase()}</span>
          </div>
          <div>
            <p className="font-semibold text-white text-sm">{v}</p>
            <p className="text-xs text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'phone', label: 'Phone', render: v => v || '—' },
    { key: 'membershipPlan', label: 'Plan', render: v => v?.name ? <span className="badge badge-pending">{v.name}</span> : <span className="text-gray-600 text-xs">No Plan</span> },
    {
      key: 'membershipExpiry', label: 'Expires',
      render: v => {
        if (!v) return <span className="text-gray-600 text-xs">—</span>;
        const d = new Date(v);
        const expired = d < new Date();
        return <span className={expired ? 'text-red-400 text-xs' : 'text-gray-400 text-xs'}>{d.toLocaleDateString()}</span>;
      },
    },
    { key: 'isActive', label: 'Status', render: v => <span className={`badge ${v ? 'badge-active' : 'badge-inactive'}`}>{v ? 'Active' : 'Inactive'}</span> },
    {
      key: '_id', label: '', render: (_, row) => (
        <div className="flex gap-1">
          <button onClick={() => { setEditMember(row); setShowForm(true); }} className="btn-icon w-7 h-7">
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setDeleteId(row._id)} className="btn-danger px-1.5 py-1">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-900 text-2xl text-white">Members</h1>
          <p className="text-gray-500 text-sm mt-0.5">{total} total member{total !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => { setEditMember(null); setShowForm(true); }} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Add Member
        </button>
      </div>
      <DataTable
        columns={columns} data={members} loading={loading}
        searchable onSearch={(v) => { setSearch(v); setPage(1); }} searchValue={search}
        totalItems={total} page={page} limit={limit} onPageChange={setPage}
        onExport={handleExport}
        emptyTitle="No members yet" emptyDescription="Add your first member to get started."
        emptyAction={() => { setEditMember(null); setShowForm(true); }} emptyActionLabel="Add Member"
        filters={
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }} className="input py-2 text-sm max-w-[140px]">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        }
      />
      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditMember(null); }}
        title={editMember ? 'Edit Member' : 'Add New Member'} size="lg">
        <MemberForm member={editMember} plans={plans} onClose={() => { setShowForm(false); setEditMember(null); }} onSaved={fetchMembers} />
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Member" message="This will permanently delete the member and all their data. Are you sure?" />
    </div>
  );
};
export default Members;
