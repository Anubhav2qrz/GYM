import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Plus, Trash2, Scale } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { progressAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
const Progress = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm();
  const fetchProgress = () => {
    progressAPI.getAll()
      .then(r => setEntries(r.data.progress || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchProgress(); }, []);
  const onSubmit = async (data) => {
    try {
      const payload = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== ''));
      await progressAPI.create({ ...payload, weight: Number(data.weight), bodyFat: Number(data.bodyFat) || undefined });
      toast.success('Progress logged!');
      reset();
      setShowForm(false);
      fetchProgress();
    } catch {
      toast.error('Failed to save');
    }
  };
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await progressAPI.delete(deleteId);
      toast.success('Entry deleted');
      setDeleteId(null);
      fetchProgress();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleting(false);
    }
  };
  const chartData = [...entries].reverse().map(e => ({
    date: new Date(e.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    weight: e.weight || null,
    bodyFat: e.bodyFat || null,
  }));
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-900 text-2xl text-white">Progress Tracker</h1>
          <p className="text-gray-500 text-sm mt-0.5">{entries.length} entr{entries.length !== 1 ? 'ies' : 'y'} logged</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Log Progress
        </button>
      </div>
      {entries.length > 1 && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-heading font-700 text-white mb-4">Weight (kg)</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="wPGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a3e635" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="date" tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                <YAxis tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="weight" stroke="#a3e635" strokeWidth={2} fill="url(#wPGrad)" connectNulls />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {chartData.some(d => d.bodyFat) && (
            <div className="card">
              <h3 className="font-heading font-700 text-white mb-4">Body Fat (%)</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis dataKey="date" tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                  <YAxis tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', color: '#fff' }} />
                  <Line type="monotone" dataKey="bodyFat" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316' }} connectNulls />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="card h-16 animate-pulse bg-dark-700" />)}
        </div>
      ) : entries.length === 0 ? (
        <EmptyState icon={Scale} title="No progress entries yet"
          description="Start tracking your weight, body fat, and measurements to see your transformation."
          actionLabel="Log First Entry" onAction={() => setShowForm(true)} className="py-16" />
      ) : (
        <div className="card overflow-hidden p-0">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th><th>Weight (kg)</th><th>Body Fat (%)</th><th>Notes</th><th></th>
              </tr>
            </thead>
            <tbody>
              {entries.map(e => (
                <tr key={e._id} className="group">
                  <td className="font-medium">{new Date(e.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td className="text-lime-400 font-semibold">{e.weight || '—'}</td>
                  <td>{e.bodyFat || '—'}</td>
                  <td className="text-gray-600 max-w-xs truncate">{e.notes || '—'}</td>
                  <td>
                    <button onClick={() => setDeleteId(e._id)} className="btn-danger px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Log Progress" size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="input-label">Weight (kg) *</label>
              <input {...register('weight', { required: 'Required' })} type="number" step="0.1" placeholder="75.5" className="input" /></div>
            <div><label className="input-label">Body Fat (%)</label>
              <input {...register('bodyFat')} type="number" step="0.1" placeholder="15.2" className="input" /></div>
            <div><label className="input-label">Chest (cm)</label>
              <input {...register('chest')} type="number" placeholder="95" className="input" /></div>
            <div><label className="input-label">Waist (cm)</label>
              <input {...register('waist')} type="number" placeholder="80" className="input" /></div>
            <div><label className="input-label">Arms (cm)</label>
              <input {...register('arms')} type="number" placeholder="35" className="input" /></div>
            <div><label className="input-label">Thighs (cm)</label>
              <input {...register('thighs')} type="number" placeholder="55" className="input" /></div>
          </div>
          <div><label className="input-label">Notes</label>
            <textarea {...register('notes')} rows={2} placeholder="How are you feeling?" className="input resize-none" /></div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">Save Entry</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Entry" message="Remove this progress entry? This cannot be undone." />
    </div>
  );
};
export default Progress;
