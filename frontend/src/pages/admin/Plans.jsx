import { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Star, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { plansAPI } from '../../services/api';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';
import { Package } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
const PlanForm = ({ plan, onClose, onSaved }) => {
  const [features, setFeatures] = useState(plan?.features || []);
  const [featureInput, setFeatureInput] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: plan ? {
      name: plan.name, price: plan.price, duration: plan.duration,
      durationType: plan.durationType, category: plan.category,
      description: plan.description || '', isPopular: plan.isPopular, isActive: plan.isActive,
    } : { durationType: 'months', duration: 1, category: 'basic', isActive: true, isPopular: false },
  });
  const addFeature = () => {
    if (featureInput.trim()) { setFeatures(f => [...f, featureInput.trim()]); setFeatureInput(''); }
  };
  const removeFeature = (i) => setFeatures(f => f.filter((_, idx) => idx !== i));
  const onSubmit = async (data) => {
    try {
      const payload = { ...data, features, price: Number(data.price), duration: Number(data.duration) };
      if (plan) { await plansAPI.update(plan._id, payload); toast.success('Plan updated!'); }
      else { await plansAPI.create(payload); toast.success('Plan created!'); }
      onSaved(); onClose();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className="input-label">Plan Name *</label>
          <input {...register('name', { required: 'Required' })} placeholder="Premium Plan" className={`input ${errors.name ? 'input-error' : ''}`} /></div>
        <div><label className="input-label">Price (₹) *</label>
          <input {...register('price', { required: 'Required' })} type="number" min="0" placeholder="999" className={`input ${errors.price ? 'input-error' : ''}`} /></div>
        <div><label className="input-label">Duration *</label>
          <input {...register('duration', { required: 'Required' })} type="number" min="1" className="input" /></div>
        <div><label className="input-label">Duration Type</label>
          <select {...register('durationType')} className="input">
            <option value="days">Days</option>
            <option value="months">Months</option>
            <option value="years">Years</option>
          </select>
        </div>
        <div><label className="input-label">Category</label>
          <select {...register('category')} className="input">
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
            <option value="vip">VIP</option>
          </select>
        </div>
        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2 cursor-pointer mt-4">
            <input type="checkbox" {...register('isPopular')} className="rounded" />
            <span className="text-sm text-gray-400 flex items-center gap-1"><Star className="w-3.5 h-3.5 text-yellow-400" />Most Popular</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer mt-4">
            <input type="checkbox" {...register('isActive')} className="rounded" defaultChecked />
            <span className="text-sm text-gray-400">Active</span>
          </label>
        </div>
      </div>
      <div><label className="input-label">Description</label>
        <textarea {...register('description')} rows={2} className="input resize-none" placeholder="Brief plan description" /></div>
      <div>
        <label className="input-label">Features</label>
        <div className="flex gap-2 mb-2">
          <input value={featureInput} onChange={e => setFeatureInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFeature())}
            placeholder="Add a feature (press Enter)" className="input flex-1 py-2 text-sm" />
          <button type="button" onClick={addFeature} className="btn-outline px-3 py-2 text-sm">Add</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {features.map((f, i) => (
            <span key={i} className="flex items-center gap-1 px-3 py-1 rounded-xl bg-lime-400/10 text-lime-400 text-xs border border-lime-400/20">
              {f} <button type="button" onClick={() => removeFeature(i)}><X className="w-3 h-3" /></button>
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">{isSubmitting ? 'Saving...' : plan ? 'Update Plan' : 'Create Plan'}</button>
      </div>
    </form>
  );
};
const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editPlan, setEditPlan] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const fetch = useCallback(() => {
    setLoading(true);
    plansAPI.getAll().then(r => setPlans(r.data.plans || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);
  useEffect(() => { fetch(); }, [fetch]);
  const handleDelete = async () => {
    setDeleting(true);
    try { await plansAPI.delete(deleteId); toast.success('Plan deleted'); setDeleteId(null); fetch(); }
    catch { toast.error('Failed'); } finally { setDeleting(false); }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading font-900 text-2xl text-white">Membership Plans</h1>
          <p className="text-gray-500 text-sm">{plans.length} plan{plans.length !== 1 ? 's' : ''}</p></div>
        <button onClick={() => { setEditPlan(null); setShowForm(true); }} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Create Plan
        </button>
      </div>
      {loading ? (
        <div className="grid md:grid-cols-3 gap-5">{[1,2,3].map(i => <div key={i} className="card h-48 animate-pulse bg-dark-700" />)}</div>
      ) : plans.length === 0 ? (
        <EmptyState icon={Package} title="No plans yet" description="Create membership plans for your gym members."
          actionLabel="Create Plan" onAction={() => { setEditPlan(null); setShowForm(true); }} className="py-20" />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <motion.div key={p._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`card relative group ${p.isPopular ? 'border-lime-400/40' : ''}`}>
              {p.isPopular && <span className="absolute -top-3 left-4 bg-lime-gradient text-dark-900 text-xs font-bold px-3 py-0.5 rounded-full flex items-center gap-1"><Star className="w-3 h-3 fill-dark-900" />Popular</span>}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-heading font-700 text-white text-lg">{p.name}</h3>
                  <span className={`badge mt-1 ${p.isActive ? 'badge-active' : 'badge-inactive'}`}>{p.isActive ? 'Active' : 'Inactive'}</span>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditPlan(p); setShowForm(true); }} className="btn-icon w-7 h-7"><Edit2 className="w-3.5 h-3.5" /></button>
                  <button onClick={() => setDeleteId(p._id)} className="btn-danger px-1.5 py-1"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <div className="font-heading font-900 text-3xl text-lime-400 mb-1">₹{p.price.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mb-3">{p.duration} {p.durationType}</p>
              <ul className="space-y-1">
                {p.features?.slice(0, 4).map(f => (
                  <li key={f} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime-400" />{f}
                  </li>
                ))}
                {p.features?.length > 4 && <li className="text-xs text-gray-600">+{p.features.length - 4} more</li>}
              </ul>
            </motion.div>
          ))}
        </div>
      )}
      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditPlan(null); }}
        title={editPlan ? 'Edit Plan' : 'Create Plan'} size="lg">
        <PlanForm plan={editPlan} onClose={() => { setShowForm(false); setEditPlan(null); }} onSaved={fetch} />
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Plan" message="Delete this plan? Members on this plan won't be affected immediately." />
    </div>
  );
};
export default Plans;
