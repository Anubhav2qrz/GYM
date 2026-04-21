import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Settings as SettingsIcon, Lock, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';
import toast from 'react-hot-toast';
const AdminSettings = () => {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const [pwdSaving, setPwdSaving] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();
  const onPassword = async (data) => {
    setPwdSaving(true);
    try {
      await authAPI.changePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed!'); reset();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setPwdSaving(false); }
  };
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">Settings</h1>
        <p className="text-gray-500 text-sm">Manage admin preferences and security</p>
      </div>
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-lime-gradient flex items-center justify-center shadow-lime">
          <span className="font-heading font-900 text-2xl text-dark-900">{user?.name?.[0]?.toUpperCase()}</span>
        </div>
        <div>
          <h3 className="font-heading font-700 text-white text-lg">{user?.name}</h3>
          <p className="text-gray-500 text-sm">{user?.email}</p>
          <span className="badge badge-active mt-1">Administrator</span>
        </div>
      </div>
      <div className="card flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-white">Appearance</h3>
          <p className="text-gray-500 text-sm mt-0.5">{theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled'}</p>
        </div>
        <ThemeToggle />
      </div>
      <div className="card">
        <div className="flex items-center gap-3 mb-5">
          <Lock className="w-5 h-5 text-lime-400" />
          <h3 className="font-heading font-700 text-white">Change Admin Password</h3>
        </div>
        <form onSubmit={handleSubmit(onPassword)} className="space-y-4">
          <div><label className="input-label">Current Password</label>
            <input {...register('currentPassword', { required: 'Required' })} type="password" className={`input ${errors.currentPassword ? 'input-error' : ''}`} />
            {errors.currentPassword && <p className="text-xs text-red-400 mt-1">{errors.currentPassword.message}</p>}</div>
          <div><label className="input-label">New Password</label>
            <input {...register('newPassword', { required: 'Required', minLength: { value: 6, message: 'Min 6 chars' } })} type="password" className={`input ${errors.newPassword ? 'input-error' : ''}`} />
            {errors.newPassword && <p className="text-xs text-red-400 mt-1">{errors.newPassword.message}</p>}</div>
          <div><label className="input-label">Confirm Password</label>
            <input {...register('confirmPassword', { required: 'Required', validate: v => v === watch('newPassword') || 'No match' })} type="password" className={`input ${errors.confirmPassword ? 'input-error' : ''}`} />
            {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword.message}</p>}</div>
          <button type="submit" disabled={pwdSaving} className="btn-primary gap-2">
            <Shield className="w-4 h-4" />{pwdSaving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
      <div className="card text-center">
        <div className="w-12 h-12 rounded-2xl bg-lime-gradient flex items-center justify-center mx-auto mb-3 shadow-lime">
          <SettingsIcon className="w-6 h-6 text-dark-900" />
        </div>
        <h3 className="font-heading font-700 text-white mb-1">GymPro Admin Panel</h3>
        <p className="text-gray-500 text-sm">Version 1.0.0 · Built with ❤️</p>
      </div>
      <div className="card border-red-500/20">
        <h3 className="font-heading font-700 text-white mb-2">Danger Zone</h3>
        <p className="text-gray-500 text-sm mb-4">Sign out from the admin panel.</p>
        <button onClick={logout} className="btn-danger px-5 py-2.5 text-sm font-semibold">Logout</button>
      </div>
    </div>
  );
};
export default AdminSettings;
