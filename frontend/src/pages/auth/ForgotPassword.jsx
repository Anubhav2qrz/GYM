import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Dumbbell, CheckCircle } from 'lucide-react';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
const ForgotPassword = () => {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const onSubmit = async (data) => {
    try {
      await authAPI.forgotPassword(data);
      setSent(true);
      toast.success('Password reset instructions sent!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 bg-grid p-6">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-dark-900" strokeWidth={2.5} />
          </div>
          <span className="font-heading font-900 text-xl text-white">GYM<span className="text-lime-400">PRO</span></span>
        </div>
        <div className="card p-8">
          {sent ? (
            <div className="text-center py-6">
              <CheckCircle className="w-16 h-16 text-lime-400 mx-auto mb-4" />
              <h2 className="font-heading font-700 text-2xl text-white mb-2">Check Your Email</h2>
              <p className="text-gray-500 text-sm mb-6">We've sent password reset instructions to your email address.</p>
              <Link to="/login" className="btn-primary px-8">Back to Login</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-7">
                <h2 className="font-heading font-900 text-2xl text-white mb-2">Forgot Password?</h2>
                <p className="text-gray-500 text-sm">Enter your email and we'll send you reset instructions.</p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="input-label">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                      type="email" placeholder="you@example.com"
                      className={`input pl-10 ${errors.email ? 'input-error' : ''}`} />
                  </div>
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                  {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
              <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-white mt-5 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default ForgotPassword;
