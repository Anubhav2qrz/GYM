import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle, XCircle, Clock, Flame } from 'lucide-react';
import { attendanceAPI } from '../../services/api';
import StatCard from '../../components/ui/StatCard';
import EmptyState from '../../components/ui/EmptyState';
import toast from 'react-hot-toast';
const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [stats, setStats] = useState({ totalDays: 0, thisMonthDays: 0, streak: 0, todayCount: 0 });
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;
  const fetchAll = () => {
    setLoading(true);
    Promise.all([
      attendanceAPI.getAll({ page, limit }).then(r => { setRecords(r.data.attendance || []); setTotal(r.data.pagination?.total || 0); }),
      attendanceAPI.getStats().then(r => setStats(r.data.stats || {})),
    ]).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { fetchAll(); }, [page]);
  const handleCheckIn = async () => {
    setChecking(true);
    try {
      const { data } = await attendanceAPI.mark({ type: 'gym' });
      toast.success(data.message);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to mark attendance');
    } finally {
      setChecking(false);
    }
  };
  const todayChecked = stats.todayCount > 0;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-900 text-2xl text-white">Attendance</h1>
          <p className="text-gray-500 text-sm mt-0.5">Track your gym visits and streaks</p>
        </div>
      </div>
      <div className="card border-lime-400/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-lime-400/5 blur-2xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Today</p>
            <h3 className="font-heading font-700 text-xl text-white">
              {todayChecked ? 'You\'re checked in! 🎉' : 'Ready to train?'}
            </h3>
            <p className="text-gray-500 text-sm">{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
          <button onClick={handleCheckIn} disabled={checking}
            className={`btn-primary px-8 py-3 gap-2 flex-shrink-0 ${todayChecked ? 'bg-yellow-400 hover:bg-yellow-300 text-dark-900' : ''}`}>
            {checking ? (<span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />) :
              todayChecked ? <><CheckCircle className="w-4 h-4" /> Check Out</> : <><CalendarCheck className="w-4 h-4" /> Check In</>}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CalendarCheck} label="Total Days" value={stats.totalDays} accent="lime" />
        <StatCard icon={Flame} label="Current Streak" value={`${stats.streak}d`} accent="coral" />
        <StatCard icon={Clock} label="This Month" value={stats.thisMonthDays} accent="blue" />
        <StatCard icon={CheckCircle} label="Today" value={stats.todayCount ? 'Present' : 'Absent'} accent={stats.todayCount ? 'lime' : 'purple'} />
      </div>
      <div>
        <h3 className="font-heading font-700 text-white mb-4">Attendance History</h3>
        {loading ? (
          <div className="space-y-2">
            {[1,2,3,4,5].map(i => <div key={i} className="h-14 rounded-xl bg-dark-700 animate-pulse" />)}
          </div>
        ) : records.length === 0 ? (
          <EmptyState icon={CalendarCheck} title="No attendance records yet"
            description="Check in today to start building your streak!" className="py-12" />
        ) : (
          <div className="space-y-2">
            {records.map(r => (
              <motion.div key={r._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-dark-800 border border-dark-600">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${r.checkOut ? 'bg-lime-400/10' : 'bg-yellow-400/10'}`}>
                  {r.checkOut ? <CheckCircle className="w-4 h-4 text-lime-400" /> : <Clock className="w-4 h-4 text-yellow-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{new Date(r.date).toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  <p className="text-xs text-gray-500">
                    {r.checkIn && `Check-in: ${new Date(r.checkIn).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}`}
                    {r.checkOut && ` · Check-out: ${new Date(r.checkOut).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}`}
                    {r.duration > 0 && ` · ${r.duration}min`}
                  </p>
                </div>
                <span className={`badge ${r.checkOut ? 'badge-active' : 'badge-pending'}`}>
                  {r.checkOut ? 'Completed' : 'Active'}
                </span>
              </motion.div>
            ))}
          </div>
        )}
        {total > limit && (
          <div className="flex justify-center gap-2 mt-4">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="btn-icon disabled:opacity-30">‹</button>
            <span className="text-sm text-gray-500 px-3 py-2">{page} / {Math.ceil(total / limit)}</span>
            <button disabled={page >= Math.ceil(total / limit)} onClick={() => setPage(p => p + 1)} className="btn-icon disabled:opacity-30">›</button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Attendance;
