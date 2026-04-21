import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Lock, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';
import toast from 'react-hot-toast';
const UserSettings = () => {
  const { logout } = useAuth();
  const { theme } = useTheme();
  const [pwdSaving, setPwdSaving] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();
  const onPasswordSubmit = async (data) => {
    setPwdSaving(true);
    try {
      await authAPI.changePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed!');
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwdSaving(false);
    }
  };
  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">Settings</h1>
        <p className="text-gray-500 text-sm">Manage your account preferences</p>
      </div>
      <div className="card flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-white">Appearance</h3>
          <p className="text-gray-500 text-sm mt-0.5">Current: {theme === 'dark' ? 'Dark mode' : 'Light mode'}</p>
        </div>
        <ThemeToggle />
      </div>
      <div className="card">
        <div className="flex items-center gap-3 mb-5">
          <Lock className="w-5 h-5 text-lime-400" />
          <h3 className="font-heading font-700 text-white">Change Password</h3>
        </div>
        <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
          <div>
            <label className="input-label">Current Password</label>
            <input {...register('currentPassword', { required: 'Required' })} type="password" className={`input ${errors.currentPassword ? 'input-error' : ''}`} />
            {errors.currentPassword && <p className="text-xs text-red-400 mt-1">{errors.currentPassword.message}</p>}
          </div>
          <div>
            <label className="input-label">New Password</label>
            <input {...register('newPassword', { required: 'Required', minLength: { value: 6, message: 'At least 6 characters' } })} type="password" className={`input ${errors.newPassword ? 'input-error' : ''}`} />
            {errors.newPassword && <p className="text-xs text-red-400 mt-1">{errors.newPassword.message}</p>}
          </div>
          <div>
            <label className="input-label">Confirm New Password</label>
            <input {...register('confirmPassword', { required: 'Required', validate: v => v === watch('newPassword') || 'Passwords do not match' })} type="password" className={`input ${errors.confirmPassword ? 'input-error' : ''}`} />
            {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword.message}</p>}
          </div>
          <button type="submit" disabled={pwdSaving} className="btn-primary gap-2">
            <Shield className="w-4 h-4" />
            {pwdSaving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
      <div className="card border-red-500/20">
        <h3 className="font-heading font-700 text-white mb-2">Danger Zone</h3>
        <p className="text-gray-500 text-sm mb-4">This will end your session and you will need to log in again.</p>
        <button onClick={logout} className="btn-danger px-5 py-2.5 text-sm font-semibold">Sign Out from All Devices</button>
      </div>
    </div>
  );
};
export default UserSettings;
