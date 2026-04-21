import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Camera, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
const Profile = () => {
  const { user, updateUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      gender: user?.gender || '',
      goals: user?.goals || '',
      height: user?.height || '',
      weight: user?.weight || '',
      address: user?.address || '',
    },
  });
  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const { data: res } = await authAPI.updateProfile(data);
      updateUser(res.user);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">My Profile</h1>
        <p className="text-gray-500 text-sm mt-0.5">Manage your personal information</p>
      </div>
      <div className="card flex items-center gap-5">
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-2xl bg-lime-gradient flex items-center justify-center shadow-lime">
            <span className="font-heading font-900 text-3xl text-dark-900">{user?.name?.[0]?.toUpperCase()}</span>
          </div>
        </div>
        <div>
          <h3 className="font-heading font-700 text-white text-lg">{user?.name}</h3>
          <p className="text-gray-500 text-sm">{user?.email}</p>
          <span className="badge badge-active mt-1">{user?.role}</span>
        </div>
      </div>
      <div className="card">
        <h3 className="font-heading font-700 text-white mb-5">Personal Information</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Full Name *</label>
              <input {...register('name', { required: 'Required' })} className={`input ${errors.name ? 'input-error' : ''}`} />
            </div>
            <div>
              <label className="input-label">Phone</label>
              <input {...register('phone')} type="tel" className="input" />
            </div>
            <div>
              <label className="input-label">Gender</label>
              <select {...register('gender')} className="input">
                <option value="">Not specified</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="input-label">Height (cm)</label>
              <input {...register('height')} type="number" className="input" />
            </div>
            <div>
              <label className="input-label">Weight (kg)</label>
              <input {...register('weight')} type="number" step="0.1" className="input" />
            </div>
            <div>
              <label className="input-label">Fitness Goals</label>
              <input {...register('goals')} placeholder="e.g. Lose 10kg, Build muscle" className="input" />
            </div>
          </div>
          <div>
            <label className="input-label">Address</label>
            <textarea {...register('address')} rows={2} className="input resize-none" />
          </div>
          <div className="pt-2">
            <button type="submit" disabled={saving} className="btn-primary gap-2">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
      <div className="card">
        <h3 className="font-heading font-700 text-white mb-4">Membership Status</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 p-4 rounded-xl bg-dark-700">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Current Plan</p>
            <p className="font-semibold text-white">{user?.membershipPlan?.name || 'No active plan'}</p>
          </div>
          <div className="flex-1 p-4 rounded-xl bg-dark-700">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Expires</p>
            <p className="font-semibold text-white">{user?.membershipExpiry ? new Date(user.membershipExpiry).toLocaleDateString() : '—'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
