import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Dumbbell, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
const Login = () => {
  const [showPwd, setShowPwd] = useState(false);
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = async (data) => {
    const res = await login(data);
    if (res.success) navigate(res.user.role === 'admin' ? '/admin' : '/dashboard');
  };
  return (
    <div className="min-h-screen flex bg-dark-900">
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-dark-800 via-dark-900 to-dark-800 border-r border-dark-600 p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-lime-400/5 rounded-full blur-3xl" />
        <div className="relative text-center">
          <div className="w-20 h-20 rounded-2xl bg-lime-gradient flex items-center justify-center mx-auto mb-6 shadow-lime-lg animate-float">
            <Dumbbell className="w-10 h-10 text-dark-900" strokeWidth={2} />
          </div>
          <h1 className="font-heading font-900 text-5xl text-white mb-4 leading-none">
            WELCOME<br/>BACK
          </h1>
          <p className="text-gray-500 text-lg max-w-xs">Your fitness journey continues here. Pick up right where you left off.</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[['5k+', 'Members'], ['50+', 'Trainers'], ['98%', 'Satisfaction']].map(([val, label]) => (
              <div key={label} className="card-glass p-4 text-center">
                <p className="font-heading font-900 text-2xl text-lime-400">{val}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center shadow-lime">
              <Dumbbell className="w-5 h-5 text-dark-900" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-900 text-xl text-white">GYM<span className="text-lime-400">PRO</span></span>
          </div>
          <div className="mb-8">
            <h2 className="font-heading font-900 text-3xl text-white mb-1">Sign In</h2>
            <p className="text-gray-500 text-sm">Enter your credentials to access your account</p>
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
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="input-label mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-lime-400 hover:text-lime-300 transition-colors">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
                  type={showPwd ? 'text' : 'password'} placeholder="••••••••"
                  className={`input pl-10 pr-10 ${errors.password ? 'input-error' : ''}`} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full gap-2 mt-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />Signing in...</>
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-lime-400 hover:text-lime-300 font-semibold transition-colors">Create Account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
export default Login;
