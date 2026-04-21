import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, Package, CalendarCheck, CreditCard, TrendingUp, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import StatCard from '../../components/ui/StatCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    adminAPI.getDashboard()
      .then(r => setStats(r.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  const revenueChart = stats?.monthlyRevenue?.map(m => ({
    month: MONTHS[m._id.month - 1],
    revenue: m.total,
    count: m.count,
  })) || [];
  const attendanceChart = stats?.monthlyAttendance?.map(m => ({
    month: MONTHS[m._id.month - 1],
    visits: m.count,
  })) || [];
  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => <div key={i} className="card h-28 animate-pulse bg-dark-700" />)}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {[1,2].map(i => <div key={i} className="card h-64 animate-pulse bg-dark-700" />)}
      </div>
    </div>
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm mt-0.5">{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </div>
      {stats?.expiringSoon > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
          <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <p className="text-sm text-yellow-400">
            <strong>{stats.expiringSoon}</strong> member{stats.expiringSoon !== 1 ? 's' : ''} ha{stats.expiringSoon !== 1 ? 've' : 's'} membership expiring within 7 days.
          </p>
          <button onClick={() => navigate('/admin/members')} className="ml-auto text-xs btn-ghost border border-yellow-500/20 text-yellow-400">View →</button>
        </div>
      )}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Members" value={stats?.totalMembers || 0} sub={`${stats?.activeMembers || 0} active`} accent="lime" onClick={() => navigate('/admin/members')} />
        <StatCard icon={CreditCard} label="Total Revenue" value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} accent="coral" onClick={() => navigate('/admin/payments')} />
        <StatCard icon={CalendarCheck} label="Today's Visits" value={stats?.todayAttendance || 0} accent="blue" onClick={() => navigate('/admin/attendance')} />
        <StatCard icon={Package} label="Active Plans" value={stats?.activePlans || 0} accent="purple" onClick={() => navigate('/admin/plans')} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-700 text-white">Monthly Revenue</h3>
              <p className="text-xs text-gray-500 mt-0.5">Last 6 months earnings</p>
            </div>
            <button onClick={() => navigate('/admin/payments')} className="btn-ghost text-xs border border-dark-400 gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          {revenueChart.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="month" tick={{ fill: '#666', fontSize: 11 }} axisLine={false} />
                <YAxis tick={{ fill: '#666', fontSize: 11 }} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', color: '#fff' }}
                  formatter={(val) => [`₹${val.toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#a3e635" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex items-center justify-center">
              <p className="text-gray-600 text-sm">No revenue data yet</p>
            </div>
          )}
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-700 text-white">Monthly Attendance</h3>
              <p className="text-xs text-gray-500 mt-0.5">Last 6 months gym visits</p>
            </div>
            <button onClick={() => navigate('/admin/attendance')} className="btn-ghost text-xs border border-dark-400 gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          {attendanceChart.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={attendanceChart}>
                <defs>
                  <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="month" tick={{ fill: '#666', fontSize: 11 }} axisLine={false} />
                <YAxis tick={{ fill: '#666', fontSize: 11 }} axisLine={false} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="visits" stroke="#f97316" strokeWidth={2} fill="url(#attGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex items-center justify-center">
              <p className="text-gray-600 text-sm">No attendance data yet</p>
            </div>
          )}
        </div>
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading font-700 text-white">Recent Members</h3>
          <button onClick={() => navigate('/admin/members')} className="btn-ghost text-xs border border-dark-400 gap-1">
            Manage All <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
        {stats?.recentMembers?.length > 0 ? (
          <div className="space-y-2">
            {stats.recentMembers.map(m => (
              <div key={m._id} className="flex items-center gap-3 p-3 rounded-xl bg-dark-700 border border-dark-600 hover:border-dark-500 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-lime-gradient flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-dark-900">{m.name[0].toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{m.name}</p>
                  <p className="text-xs text-gray-500 truncate">{m.email}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-gray-500">{m.membershipPlan?.name || 'No plan'}</p>
                  <p className="text-xs text-gray-600">{new Date(m.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`badge ${m.isActive ? 'badge-active' : 'badge-inactive'}`}>{m.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <Users className="w-10 h-10 text-gray-700 mx-auto mb-2" />
            <p className="text-gray-600 text-sm">No members yet. <button onClick={() => navigate('/admin/members')} className="text-lime-400 hover:underline">Add first member →</button></p>
          </div>
        )}
      </div>
    </div>
  );
};
export default AdminDashboard;
