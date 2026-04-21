import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Plus, Trash2, Clock, Flame, X } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import { workoutsAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
import Modal, { ConfirmModal } from '../../components/ui/Modal';
import toast from 'react-hot-toast';
const WorkoutForm = ({ onClose, onSaved }) => {
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      name: '', type: 'strength', duration: '', caloriesBurned: '', notes: '', completed: true,
      exercises: [{ name: '', sets: 3, reps: 10, weight: 0, duration: 0 }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'exercises' });
  const onSubmit = async (data) => {
    try {
      await workoutsAPI.create({ ...data, duration: Number(data.duration), caloriesBurned: Number(data.caloriesBurned) });
      toast.success('Workout logged!');
      onSaved();
      onClose();
    } catch {
      toast.error('Failed to save workout');
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="input-label">Workout Name *</label>
          <input {...register('name', { required: 'Required' })} placeholder="Upper Body Strength" className={`input ${errors.name ? 'input-error' : ''}`} />
        </div>
        <div>
          <label className="input-label">Type</label>
          <select {...register('type')} className="input">
            {['strength','cardio','flexibility','hiit','other'].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
          </select>
        </div>
        <div>
          <label className="input-label">Duration (min)</label>
          <input {...register('duration')} type="number" min="0" placeholder="60" className="input" />
        </div>
        <div>
          <label className="input-label">Calories Burned</label>
          <input {...register('caloriesBurned')} type="number" min="0" placeholder="400" className="input" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="input-label mb-0">Exercises</label>
          <button type="button" onClick={() => append({ name: '', sets: 3, reps: 10, weight: 0, duration: 0 })}
            className="text-xs text-lime-400 hover:text-lime-300 font-semibold flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Add Exercise
          </button>
        </div>
        <div className="space-y-3">
          {fields.map((field, i) => (
            <div key={field.id} className="relative p-3 rounded-xl bg-dark-700 border border-dark-500">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <div className="col-span-2 sm:col-span-1">
                  <input {...register(`exercises.${i}.name`, { required: 'Required' })} placeholder="Exercise name" className="input py-2 text-xs" />
                </div>
                <input {...register(`exercises.${i}.sets`)} type="number" min="0" placeholder="Sets" className="input py-2 text-xs text-center" />
                <input {...register(`exercises.${i}.reps`)} type="number" min="0" placeholder="Reps" className="input py-2 text-xs text-center" />
                <input {...register(`exercises.${i}.weight`)} type="number" min="0" placeholder="kg" className="input py-2 text-xs text-center" />
                <div className="flex items-center gap-1">
                  <input {...register(`exercises.${i}.duration`)} type="number" min="0" placeholder="sec" className="input py-2 text-xs text-center flex-1" />
                  {fields.length > 1 && (
                    <button type="button" onClick={() => remove(i)} className="btn-icon w-8 h-8 text-red-400 hover:bg-red-500/10">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <label className="input-label">Notes</label>
        <textarea {...register('notes')} rows={2} placeholder="How was this workout?" className="input resize-none" />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" {...register('completed')} className="rounded border-dark-400 bg-dark-600" />
        <span className="text-sm text-gray-400">Mark as completed</span>
      </label>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-ghost border border-dark-400 flex-1">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
          {isSubmitting ? 'Saving...' : 'Save Workout'}
        </button>
      </div>
    </form>
  );
};
const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [filterType, setFilterType] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const fetchWorkouts = () => {
    setLoading(true);
    workoutsAPI.getAll({ page, limit: 8, type: filterType || undefined })
      .then(r => { setWorkouts(r.data.workouts || []); setTotal(r.data.pagination?.total || 0); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchWorkouts(); }, [page, filterType]);
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await workoutsAPI.delete(deleteId);
      toast.success('Workout deleted');
      setDeleteId(null);
      fetchWorkouts();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleting(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-900 text-2xl text-white">Workouts</h1>
          <p className="text-gray-500 text-sm mt-0.5">{total} workout{total !== 1 ? 's' : ''} logged</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary gap-1.5 text-sm">
          <Plus className="w-4 h-4" /> Log Workout
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {['', 'strength', 'cardio', 'flexibility', 'hiit', 'other'].map(t => (
          <button key={t} onClick={() => { setFilterType(t); setPage(1); }}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wide transition-all ${
              filterType === t ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
            }`}>
            {t || 'All Types'}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="card h-32 animate-pulse bg-dark-700" />)}
        </div>
      ) : workouts.length === 0 ? (
        <EmptyState icon={Dumbbell} title="No workouts logged yet"
          description="Start your first workout session and track your progress."
          actionLabel="Log First Workout" onAction={() => setShowForm(true)} className="py-16" />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {workouts.map(w => (
            <motion.div key={w._id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="card group hover:border-lime-400/20">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">{w.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{new Date(w.date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <span className={`badge ${w.completed ? 'badge-active' : 'badge-pending'}`}>
                    {w.completed ? 'Done' : 'Partial'}
                  </span>
                  <button onClick={() => setDeleteId(w._id)} className="btn-danger px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex gap-4 text-xs text-gray-500">
                {w.duration > 0 && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-lime-400" />{w.duration}min</span>}
                {w.caloriesBurned > 0 && <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-coral-400" />{w.caloriesBurned}kcal</span>}
                <span className="capitalize bg-dark-600 px-2 py-0.5 rounded-lg">{w.type}</span>
              </div>
              {w.exercises?.length > 0 && (
                <p className="text-xs text-gray-600 mt-2">{w.exercises.length} exercise{w.exercises.length !== 1 ? 's' : ''}: {w.exercises.slice(0,3).map(e=>e.name).join(', ')}{w.exercises.length > 3 ? '...' : ''}</p>
              )}
            </motion.div>
          ))}
        </div>
      )}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Log Workout" size="lg">
        <WorkoutForm onClose={() => setShowForm(false)} onSaved={fetchWorkouts} />
      </Modal>
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Workout" message="Are you sure you want to delete this workout? This action cannot be undone." />
    </div>
  );
};
export default Workouts;
