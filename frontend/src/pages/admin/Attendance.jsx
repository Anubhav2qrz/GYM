import { useEffect, useState, useCallback } from 'react';
import { CalendarCheck } from 'lucide-react';
import { attendanceAPI } from '../../services/api';
import DataTable from '../../components/ui/DataTable';
import toast from 'react-hot-toast';
const AdminAttendance = () => {
  const [records, setRecords] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const fetch = useCallback(() => {
    setLoading(true);
    attendanceAPI.getAll({ page, limit: 15, startDate: startDate || undefined, endDate: endDate || undefined })
      .then(r => { setRecords(r.data.attendance || []); setTotal(r.data.pagination?.total || 0); })
      .catch(() => {}).finally(() => setLoading(false));
  }, [page, startDate, endDate]);
  useEffect(() => { fetch(); }, [fetch]);
  const handleExport = async () => {
    try {
      const res = await attendanceAPI.export();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a'); a.href = url; a.download = 'attendance.csv'; a.click();
      toast.success('CSV exported!');
    } catch { toast.error('Export failed'); }
  };
  const columns = [
    {
      key: 'userId', label: 'Member',
      render: v => (
        <div>
          <p className="font-medium text-white text-sm">{v?.name || '—'}</p>
          <p className="text-xs text-gray-500">{v?.email || '—'}</p>
        </div>
      ),
    },
    { key: 'date', label: 'Date', sortable: true, render: v => new Date(v).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' }) },
    { key: 'checkIn', label: 'Check In', render: v => v ? new Date(v).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) : '—' },
    { key: 'checkOut', label: 'Check Out', render: v => v ? new Date(v).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) : '—' },
    { key: 'duration', label: 'Duration', render: v => v > 0 ? `${v}min` : '—' },
    { key: 'type', label: 'Type', render: v => <span className="badge badge-pending capitalize">{v?.replace('_', ' ')}</span> },
    { key: 'checkOut', label: 'Status', render: v => <span className={`badge ${v ? 'badge-active' : 'badge-pending'}`}>{v ? 'Complete' : 'Active'}</span> },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-900 text-2xl text-white">Attendance</h1>
        <p className="text-gray-500 text-sm">{total} total records</p>
      </div>
      <DataTable
        columns={columns} data={records} loading={loading}
        searchable={false}
        totalItems={total} page={page} limit={15} onPageChange={setPage}
        onExport={handleExport}
        emptyTitle="No attendance records" emptyDescription="Attendance will appear here when members check in."
        filters={
          <div className="flex gap-2 items-center">
            <input type="date" value={startDate} onChange={e => { setStartDate(e.target.value); setPage(1); }}
              className="input py-2 text-sm" placeholder="Start date" />
            <span className="text-gray-600 text-xs">to</span>
            <input type="date" value={endDate} onChange={e => { setEndDate(e.target.value); setPage(1); }}
              className="input py-2 text-sm" placeholder="End date" />
          </div>
        }
      />
    </div>
  );
};
export default AdminAttendance;
