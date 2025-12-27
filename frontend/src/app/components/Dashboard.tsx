import { useEffect, useState } from 'react';
import { Package, Wrench, CircleAlert, Users } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

interface Equipment {
  id: number;
  is_scrapped: boolean;
}

interface MaintenanceRequest {
  id: number;
  subject: string;
  status: 'new' | 'in_progress' | 'repaired' | 'scrap';
  team_id: number;
  created_at: string;
}

export function Dashboard() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [requestsPerTeam, setRequestsPerTeam] = useState<any[]>([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetch('http://localhost:3000/equipment')
      .then(res => res.json())
      .then(setEquipment);

    fetch('http://localhost:3000/maintenance')
      .then(res => res.json())
      .then(setRequests);

    fetch('http://localhost:3000/analytics/requests-per-team')
      .then(res => res.json())
      .then(data => {
        const formatted = data.map((d: any) => ({
          team: `Team ${d.team_id}`,
          requests: d.count
        }));
        setRequestsPerTeam(formatted);
      });
  }, []);

  /* ================= STATS ================= */
  const totalEquipment = equipment.length;
  const activeEquipment = equipment.filter(e => !e.is_scrapped).length;

  const openRequests = requests.filter(
    r => r.status !== 'repaired' && r.status !== 'scrap'
  ).length;

  // Simple overdue logic (48 hours)
  const overdueRequests = requests.filter(r => {
    const created = new Date(r.created_at).getTime();
    return Date.now() - created > 48 * 60 * 60 * 1000 &&
           r.status !== 'repaired' &&
           r.status !== 'scrap';
  }).length;

  /* ================= PIE DATA ================= */
  const statusData = [
    { name: 'New', value: requests.filter(r => r.status === 'new').length, color: '#3b82f6' },
    { name: 'In Progress', value: requests.filter(r => r.status === 'in_progress').length, color: '#f59e0b' },
    { name: 'Repaired', value: requests.filter(r => r.status === 'repaired').length, color: '#10b981' },
    { name: 'Scrap', value: requests.filter(r => r.status === 'scrap').length, color: '#ef4444' },
  ];

  /* ================= RECENT REQUESTS ================= */
  const recentRequests = [...requests]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  return (
    <div className="p-4 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Overview of maintenance management system
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Equipment" value={totalEquipment} subtitle={`${activeEquipment} active`} icon={<Package />} />
        <StatCard title="Open Requests" value={openRequests} subtitle="Active work orders" icon={<Wrench />} />
        <StatCard title="Overdue Requests" value={overdueRequests} subtitle="Needs attention" icon={<CircleAlert />} danger />
        <StatCard title="Active Teams" value={requestsPerTeam.length} subtitle="Working on requests" icon={<Users />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Requests per Team">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={requestsPerTeam}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="team" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="requests" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Request Status Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                outerRadius={100}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Requests */}
      <div className="bg-white rounded-xl border p-6">
        <h3 className="font-semibold mb-4">Recent Maintenance Requests</h3>
        <div className="space-y-3">
          {recentRequests.map(r => (
            <div key={r.id} className="flex justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-medium">{r.subject}</p>
                <p className="text-sm text-slate-600">Team {r.team_id}</p>
              </div>
              <span className="text-sm capitalize">{r.status.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function StatCard({ title, value, subtitle, icon, danger = false }: any) {
  return (
    <div className={`bg-white rounded-xl border p-6 ${danger ? 'border-red-200' : ''}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-600 text-sm">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${danger ? 'text-red-600' : ''}`}>{value}</p>
          <p className="text-sm mt-1">{subtitle}</p>
        </div>
        <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: any) {
  return (
    <div className="bg-white rounded-xl border p-6">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
