import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, CalendarCheck, TrendingUp, Dumbbell, CreditCard, ArrowRight, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { workoutsAPI, attendanceAPI, progressAPI } from '../../services/api';
import StatCard from '../../components/ui/StatCard';
import EmptyState from '../../components/ui/EmptyState';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalWorkouts: 0, totalCalories: 0, totalDuration: 0 });
  const [attStats, setAttStats] = useState({ totalDays: 0, thisMonthDays: 0, streak: 0 });
  const [progress, setProgress] = useState([]);
  const [recentWorkouts, setRecentWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([
      workoutsAPI.getStats().then(r => setStats(r.data.stats)).catch(() => {}),
      attendanceAPI.getStats().then(r => setAttStats(r.data.stats)).catch(() => {}),
      progressAPI.getAll().then(r => setProgress(r.data.progress?.slice(0, 10).reverse() || [])).catch(() => {}),
      workoutsAPI.getAll({ limit: 5 }).then(r => setRecentWorkouts(r.data.workouts || [])).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);
  const membershipExpiry = user?.membershipExpiry ? new Date(user.membershipExpiry) : null;
  const daysLeft = membershipExpiry ? Math.ceil((membershipExpiry - new Date()) / 86400000) : null;
  const isExpiringSoon = daysLeft !== null && daysLeft <= 7 && daysLeft > 0;
  const isExpired = daysLeft !== null && daysLeft <= 0;
  const quotes = [
    "The only bad workout is the one that didn't happen.",
    "Push yourself, because no one else is going to do it for you.",
    "Your body can stand almost anything. It's your mind you have to convince.",
    "Success starts with self-discipline.",
  ];
  const quote = quotes[new Date().getDay() % quotes.length];
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="relative p-6 rounded-2xl bg-gradient-to-r from-dark-700 to-dark-800 border border-dark-500 overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-48 bg-lime-400/5 rounded-full blur-2xl" />
        <div className="relative">
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Welcome back</p>
          <h1 className="font-heading font-900 text-2xl sm:text-3xl text-white mb-2">
            Hey, <span className="text-lime-400">{user?.name?.split(' ')[0]}!</span> 💪
          </h1>
          <p className="text-gray-500 text-sm italic max-w-md">"{quote}"</p>
        </div>
      </motion.div>
      {(isExpiringSoon || isExpired) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className={`flex items-center gap-3 p-4 rounded-xl border ${isExpired ? 'bg-red-500/10 border-red-500/20' : 'bg-yellow-500/10 border-yellow-500/20'}`}>
          <AlertCircle className={`w-5 h-5 flex-shrink-0 ${isExpired ? 'text-red-400' : 'text-yellow-400'}`} />
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-semibold ${isExpired ? 'text-red-400' : 'text-yellow-400'}`}>
              {isExpired ? 'Membership Expired' : `Membership expires in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Renew now to continue accessing all facilities.</p>
          </div>
          <button onClick={() => navigate('/membership')} className="btn-primary text-xs px-4 py-2 flex-shrink-0">Renew</button>
        </motion.div>
      )}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Activity} label="Total Workouts" value={stats.totalWorkouts} accent="lime" />
        <StatCard icon={Flame} label="Calories Burned" value={`${stats.totalCalories}kcal`} accent="coral" />
        <StatCard icon={CalendarCheck} label="Attendance Streak" value={`${attStats.streak}d`} accent="blue" />
        <StatCard icon={TrendingUp} label="This Month" value={attStats.thisMonthDays} sub="gym visits" accent="purple" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-700 text-white">Weight Progress</h3>
              <p className="text-xs text-gray-500 mt-0.5">Your weight over time</p>
            </div>
            <button onClick={() => navigate('/dashboard/progress')} className="btn-ghost text-xs border border-dark-400">
              Log Progress
            </button>
          </div>
          {progress.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={progress.map(p => ({ date: new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), weight: p.weight || 0 }))}>
                <defs>
                  <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a3e635" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="date" tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                <YAxis tick={{ fill: '#666', fontSize: 10 }} axisLine={false} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="weight" stroke="#a3e635" strokeWidth={2} fill="url(#wGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={TrendingUp} title="No progress logged yet"
              description="Start tracking your weight and measurements"
              actionLabel="Log Progress" onAction={() => navigate('/dashboard/progress')}
              className="py-8" />
          )}
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-700 text-white">Recent Workouts</h3>
              <p className="text-xs text-gray-500 mt-0.5">Your latest training sessions</p>
            </div>
            <button onClick={() => navigate('/dashboard/workouts')} className="btn-ghost text-xs border border-dark-400">
              View All
            </button>
          </div>
          {recentWorkouts.length > 0 ? (
            <div className="space-y-3">
              {recentWorkouts.map(w => (
                <div key={w._id} className="flex items-center gap-3 p-3 rounded-xl bg-dark-700 border border-dark-600">
                  <div className="w-9 h-9 rounded-xl bg-lime-400/10 flex items-center justify-center flex-shrink-0">
                    <Dumbbell className="w-4 h-4 text-lime-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{w.name}</p>
                    <p className="text-xs text-gray-500">{new Date(w.date).toLocaleDateString()} · {w.duration}min · {w.caloriesBurned}kcal</p>
                  </div>
                  <span className={`badge ${w.completed ? 'badge-active' : 'badge-pending'}`}>{w.completed ? 'Done' : 'Partial'}</span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={Dumbbell} title="No workouts yet"
              description="Log your first workout to start tracking"
              actionLabel="Start Workout" onAction={() => navigate('/dashboard/workouts')}
              className="py-8" />
          )}
        </div>
      </div>
      <div>
        <h3 className="font-heading font-700 text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Log Workout', icon: Dumbbell, to: '/dashboard/workouts', color: 'lime' },
            { label: 'Track Progress', icon: TrendingUp, to: '/dashboard/progress', color: 'coral' },
            { label: 'Check In', icon: CalendarCheck, to: '/dashboard/attendance', color: 'blue' },
            { label: 'View Payments', icon: CreditCard, to: '/dashboard/payments', color: 'purple' },
          ].map(({ label, icon: Icon, to, color }) => (
            <button key={label} onClick={() => navigate(to)}
              className="card hover:border-lime-400/30 hover:shadow-lime flex flex-col items-center gap-2 py-5 cursor-pointer group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center
                ${color === 'lime' ? 'bg-lime-400/10 text-lime-400' :
                  color === 'coral' ? 'bg-coral-500/10 text-coral-400' :
                  color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                  'bg-purple-500/10 text-purple-400'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default UserDashboard;
