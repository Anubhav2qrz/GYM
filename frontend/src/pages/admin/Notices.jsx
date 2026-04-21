import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Bell } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { noticesAPI } from '../../services/api';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
const NoticeForm = ({ notice, onClose, onSaved }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: notice ? {
      title: notice.title, content: notice.content, priority: notice.priority, isActive: notice.isActive,
    } : { priority: 'medium', isActive: true },
  });
  const onSubmit = async (data) => {
    try {
      if (notice) { await noticesAPI.update(notice._id, data); toast.success('Notice updated!'); }
      else { await noticesAPI.create(data); toast.success('Notice created!'); }
      onSaved(); onClose();
    } catch { toast.error('Failed'); }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div><label className="input-label">Title *</label>
        <input {...register('title', { required: 'Required' })} className={`input ${errors.title ? 'input-error' : ''}`} placeholder="Notice title" /></div>
      <div><label className="input-label">Content *</label>
        <textarea {...register('content', { required: 'Required' })} rows={5} className={`input resize-none ${errors.content ? 'input-error' : ''}`} placeholder="Notice content..." /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="input-label">Priority</label>
          <select {...register('priority')} className="input">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select></div>
        <div><label className="input-label">Status</label>
          <select {...register('isActive')} className="input">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select></div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">{isSubmitting ? 'Saving...' : notice ? 'Update' : 'Publish Notice'}</button>
      </div>
    </form>
  );
};
const priorityColors = { high: 'badge-high', medium: 'badge-medium', low: 'badge-low' };
const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editNotice, setEditNotice] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [filterActive, setFilterActive] = useState('');
  const fetch = useCallback(() => {
    setLoading(true);
    noticesAPI.getAll({ active: filterActive !== '' ? filterActive : undefined })
      .then(r => setNotices(r.data.notices || [])).catch(() => {}).finally(() => setLoading(false));
  }, [filterActive]);
  useEffect(() => { fetch(); }, [fetch]);
  const handleDelete = async () => {
    setDeleting(true);
    try { await noticesAPI.delete(deleteId); toast.success('Notice deleted'); setDeleteId(null); fetch(); }
    catch { toast.error('Failed'); } finally { setDeleting(false); }
  };
  const handleToggle = async (n) => {
    try {
      await noticesAPI.update(n._id, { isActive: !n.isActive });
      toast.success(`Notice ${!n.isActive ? 'activated' : 'deactivated'}`);
      fetch();
    } catch { toast.error('Failed'); }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading font-900 text-2xl text-white">Notices</h1>
          <p className="text-gray-500 text-sm">{notices.length} notice{notices.length !== 1 ? 's' : ''}</p></div>
        <button onClick={() => { setEditNotice(null); setShowForm(true); }} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> New Notice
        </button>
      </div>
      <div className="flex gap-2">
        {[['', 'All'], ['true', 'Active'], ['false', 'Inactive']].map(([val, label]) => (
          <button key={val} onClick={() => setFilterActive(val)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wide transition-all ${filterActive === val ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600'}`}>
            {label}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="card h-24 animate-pulse bg-dark-700" />)}</div>
      ) : notices.length === 0 ? (
        <EmptyState icon={Bell} title="No notices yet" description="Publish announcements and updates for your members."
          actionLabel="New Notice" onAction={() => { setEditNotice(null); setShowForm(true); }} className="py-16" />
      ) : (
        <div className="space-y-3">
          {notices.map((n, i) => (
            <motion.div key={n._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className={`card group ${!n.isActive ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-heading font-700 text-white">{n.title}</h3>
                    <span className={`badge ${priorityColors[n.priority]}`}>{n.priority}</span>
                    <span className={`badge ${n.isActive ? 'badge-active' : 'badge-inactive'}`}>{n.isActive ? 'Active' : 'Inactive'}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{n.content}</p>
                  <p className="text-xs text-gray-700 mt-2">
                    {n.createdBy?.name && `By ${n.createdBy.name} · `}{new Date(n.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <button onClick={() => handleToggle(n)} className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-all ${n.isActive ? 'bg-red-500/10 text-red-400' : 'bg-lime-400/10 text-lime-400'}`}>
                    {n.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => { setEditNotice(n); setShowForm(true); }} className="btn-icon w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></button>
                  <button onClick={() => setDeleteId(n._id)} className="btn-danger px-1.5 py-1"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditNotice(null); }}
        title={editNotice ? 'Edit Notice' : 'New Notice'}>
        <NoticeForm notice={editNotice} onClose={() => { setShowForm(false); setEditNotice(null); }} onSaved={fetch} />
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Notice" message="Permanently delete this notice?" />
    </div>
  );
};
export default Notices;
