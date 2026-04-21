import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { trainersAPI } from '../../services/api';
import DataTable from '../../components/ui/DataTable';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import toast from 'react-hot-toast';
const TrainerForm = ({ trainer, onClose, onSaved }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: trainer ? {
      name: trainer.name, email: trainer.email || '', phone: trainer.phone || '',
      specialization: trainer.specialization, experience: trainer.experience,
      bio: trainer.bio || '', schedule: trainer.schedule || '', salary: trainer.salary || '',
      rating: trainer.rating || 0, isActive: trainer.isActive,
    } : { isActive: true, experience: 0, rating: 0 },
  });
  const onSubmit = async (data) => {
    try {
      if (trainer) { await trainersAPI.update(trainer._id, data); toast.success('Trainer updated!'); }
      else { await trainersAPI.create(data); toast.success('Trainer added!'); }
      onSaved(); onClose();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className="input-label">Name *</label>
          <input {...register('name', { required: 'Required' })} className={`input ${errors.name ? 'input-error' : ''}`} /></div>
        <div><label className="input-label">Email</label>
          <input {...register('email')} type="email" className="input" /></div>
        <div><label className="input-label">Phone</label>
          <input {...register('phone')} type="tel" className="input" /></div>
        <div><label className="input-label">Specialization *</label>
          <input {...register('specialization', { required: 'Required' })} placeholder="e.g. Strength, Yoga" className={`input ${errors.specialization ? 'input-error' : ''}`} /></div>
        <div><label className="input-label">Experience (years)</label>
          <input {...register('experience')} type="number" min="0" className="input" /></div>
        <div><label className="input-label">Rating (0-5)</label>
          <input {...register('rating')} type="number" min="0" max="5" step="0.1" className="input" /></div>
        <div><label className="input-label">Schedule</label>
          <input {...register('schedule')} placeholder="Mon-Fri 6AM-6PM" className="input" /></div>
        <div><label className="input-label">Salary</label>
          <input {...register('salary')} type="number" className="input" /></div>
        <div><label className="input-label">Status</label>
          <select {...register('isActive')} className="input">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
      </div>
      <div><label className="input-label">Bio</label>
        <textarea {...register('bio')} rows={3} className="input resize-none" placeholder="Brief trainer bio..." /></div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">{isSubmitting ? 'Saving...' : trainer ? 'Update' : 'Add Trainer'}</button>
      </div>
    </form>
  );
};
const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [editTrainer, setEditTrainer] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const fetch = useCallback(() => {
    setLoading(true);
    trainersAPI.getAll({ page, limit: 10, search: search || undefined })
      .then(r => { setTrainers(r.data.trainers || []); setTotal(r.data.pagination?.total || 0); })
      .catch(() => {}).finally(() => setLoading(false));
  }, [page, search]);
  useEffect(() => { fetch(); }, [fetch]);
  const handleDelete = async () => {
    setDeleting(true);
    try { await trainersAPI.delete(deleteId); toast.success('Trainer deleted'); setDeleteId(null); fetch(); }
    catch { toast.error('Failed'); } finally { setDeleting(false); }
  };
  const handleExport = async () => {
    try {
      const res = await trainersAPI.export();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a'); a.href = url; a.download = 'trainers.csv'; a.click();
      toast.success('CSV exported!');
    } catch { toast.error('Export failed'); }
  };
  const columns = [
    {
      key: 'name', label: 'Trainer', sortable: true,
      render: (v, row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-coral-400 to-coral-500 flex items-center justify-center">
            <span className="text-xs font-bold text-white">{v?.[0]?.toUpperCase()}</span>
          </div>
          <div><p className="font-semibold text-white text-sm">{v}</p>
            <p className="text-xs text-gray-500">{row.email || '—'}</p></div>
        </div>
      ),
    },
    { key: 'specialization', label: 'Specialization', render: v => <span className="badge badge-pending">{v}</span> },
    { key: 'experience', label: 'Experience', render: v => `${v}yrs` },
    { key: 'rating', label: 'Rating', render: v => v > 0 ? <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />{v}</span> : '—' },
    { key: 'schedule', label: 'Schedule', render: v => v || '—' },
    { key: 'isActive', label: 'Status', render: v => <span className={`badge ${v ? 'badge-active' : 'badge-inactive'}`}>{v ? 'Active' : 'Inactive'}</span> },
    { key: '_id', label: '', render: (_, row) => (
        <div className="flex gap-1">
          <button onClick={() => { setEditTrainer(row); setShowForm(true); }} className="btn-icon w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></button>
          <button onClick={() => setDeleteId(row._id)} className="btn-danger px-1.5 py-1"><Trash2 className="w-3.5 h-3.5" /></button>
        </div>
      )},
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading font-900 text-2xl text-white">Trainers</h1>
          <p className="text-gray-500 text-sm">{total} trainer{total !== 1 ? 's' : ''}</p></div>
        <button onClick={() => { setEditTrainer(null); setShowForm(true); }} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Add Trainer
        </button>
      </div>
      <DataTable columns={columns} data={trainers} loading={loading}
        searchable onSearch={v => { setSearch(v); setPage(1); }} searchValue={search}
        totalItems={total} page={page} limit={10} onPageChange={setPage}
        onExport={handleExport}
        emptyTitle="No trainers yet" emptyDescription="Add expert trainers to your gym."
        emptyAction={() => { setEditTrainer(null); setShowForm(true); }} emptyActionLabel="Add Trainer" />
      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditTrainer(null); }}
        title={editTrainer ? 'Edit Trainer' : 'Add Trainer'} size="lg">
        <TrainerForm trainer={editTrainer} onClose={() => { setShowForm(false); setEditTrainer(null); }} onSaved={fetch} />
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Trainer" message="Delete this trainer permanently?" />
    </div>
  );
};
export default Trainers;
