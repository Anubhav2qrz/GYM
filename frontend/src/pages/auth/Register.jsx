import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, Eye, EyeOff, Dumbbell, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { plansAPI } from '../../services/api';
const Register = () => {
  const [showPwd, setShowPwd] = useState(false);
  const [plans, setPlans] = useState([]);
  const { register: doRegister, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedPlan = searchParams.get('plan');
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: { membershipPlan: preselectedPlan || '' },
  });
  useEffect(() => {
    plansAPI.getAll({ active: 'true' }).then(r => setPlans(r.data.plans || [])).catch(() => { });
  }, []);
  const onSubmit = async (data) => {
    if (!data.membershipPlan) delete data.membershipPlan;
    const res = await doRegister(data);
    if (res.success) navigate('/dashboard');
  };
  return (
    <div className="min-h-screen flex bg-dark-900">
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900 border-r border-dark-600 p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-coral-500/5 rounded-full blur-3xl" />
        <div className="relative text-center">
          <div className="w-20 h-20 rounded-2xl bg-lime-gradient flex items-center justify-center mx-auto mb-6 shadow-lime-lg">
            <Dumbbell className="w-10 h-10 text-dark-900" strokeWidth={2} />
          </div>
          <h1 className="font-heading font-900 text-5xl text-white mb-4 leading-none">
            START YOUR<br /><span className="text-lime-400">JOURNEY</span>
          </h1>
          <p className="text-gray-500 max-w-xs">Join thousands transforming their bodies and lives with GymPro's elite programs.</p>
          <div className="mt-10 space-y-3">
            {['✓ Access to all programs', '✓ Dedicated trainer support', '✓ Progress tracking tools', '✓ Community access'].map(f => (
              <p key={f} className="text-sm text-gray-400 font-medium">{f}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md py-6">
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-dark-900" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-900 text-xl text-white">GYM<span className="text-lime-400">PRO</span></span>
          </div>
          <div className="mb-8">
            <h2 className="font-heading font-900 text-3xl text-white mb-1">Create Account</h2>
            <p className="text-gray-500 text-sm">Join GymPro and start your transformation today</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="input-label">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                  placeholder="Anubhav" className={`input pl-10 ${errors.name ? 'input-error' : ''}`} />
              </div>
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="input-label">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                  type="email" placeholder="goonanubhav@gmail.com" className={`input pl-10 ${errors.email ? 'input-error' : ''}`} />
              </div>
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="input-label">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input {...register('phone')} type="tel" placeholder="+91 7001919941" className="input pl-10" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="input-label">Gender</label>
                <select {...register('gender')} className="input">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="input-label">Membership Plan</label>
                <select {...register('membershipPlan')} className="input">
                  <option value="">None for now</option>
                  {plans.map(p => (
                    <option key={p._id} value={p._id}>{p.name} — ₹{p.price}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="input-label">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
                  type={showPwd ? 'text' : 'password'} placeholder="Min. 6 characters"
                  className={`input pl-10 pr-10 ${errors.password ? 'input-error' : ''}`} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
            </div>
            <p className="text-xs text-gray-600">
              By creating an account, you agree to our{' '}
              <a href="#" className="text-lime-400 hover:underline">Terms of Service</a> and{' '}
              <a href="#" className="text-lime-400 hover:underline">Privacy Policy</a>.
            </p>
            <button type="submit" disabled={loading} className="btn-primary w-full gap-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />Creating account...</>
              ) : (
                <>Create Account <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-lime-400 hover:text-lime-300 font-semibold transition-colors">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
export default Register;
