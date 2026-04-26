import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Activity, Bell, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const trendData = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  disparateImpact: 70 + Math.sin(i * 0.3) * 10 + Math.random() * 5,
  statisticalParity: 15 + Math.cos(i * 0.2) * 8 + Math.random() * 3,
  equalOpportunity: 12 + Math.sin(i * 0.25) * 6 + Math.random() * 4,
}));

const alerts = [
  { id: 1, metric: 'Disparate Impact', message: 'Gender DI dropped below 0.75 threshold', severity: 'critical', time: '10 min ago', resolved: false },
  { id: 2, metric: 'Statistical Parity', message: 'Age SP difference exceeded 0.15', severity: 'warning', time: '2 hrs ago', resolved: false },
  { id: 3, metric: 'Equal Opportunity', message: 'Race EO difference spiked to 0.22', severity: 'critical', time: '5 hrs ago', resolved: true },
  { id: 4, metric: 'Data Drift', message: 'Input distribution shift detected', severity: 'info', time: '1 day ago', resolved: true },
];

export default function ContinuousMonitoring() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>Continuous Monitoring</h1><p>Track bias trends and get alerts for fairness drift</p></div>

      <div className="grid-responsive grid-cols-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Monitoring Active', value: '3 Models', icon: <Activity size={20} />, color: '#22c55e' },
          { label: 'Active Alerts', value: '2', icon: <AlertTriangle size={20} />, color: '#ef4444' },
          { label: 'Resolved Today', value: '5', icon: <CheckCircle size={20} />, color: '#6366f1' },
          { label: 'Avg Response', value: '12 min', icon: <Clock size={20} />, color: '#f59e0b' },
        ].map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${m.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.color }}>{m.icon}</div>
              <div><div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{m.value}</div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{m.label}</div></div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title">Fairness Metrics Over Time</div>
        </div>
        <div className="chart-container" style={{ height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} interval={4} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
              <Line type="monotone" dataKey="disparateImpact" stroke="#6366f1" strokeWidth={2.5} dot={false} name="Disparate Impact" />
              <Line type="monotone" dataKey="statisticalParity" stroke="#a855f7" strokeWidth={2.5} dot={false} name="Statistical Parity" />
              <Line type="monotone" dataKey="equalOpportunity" stroke="#06b6d4" strokeWidth={2.5} dot={false} name="Equal Opportunity" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
        <div className="card-header"><div className="card-title">Alert Feed</div><span className="badge badge-danger">2 Active</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {alerts.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', opacity: a.resolved ? 0.6 : 1, background: a.resolved ? 'transparent' : a.severity === 'critical' ? 'var(--danger-bg)' : a.severity === 'warning' ? 'var(--warning-bg)' : 'var(--info-bg)' }}>
              {a.severity === 'critical' ? <AlertTriangle size={18} color="var(--danger)" /> : a.severity === 'warning' ? <AlertTriangle size={18} color="var(--warning)" /> : <Bell size={18} color="var(--info)" />}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{a.message}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{a.metric} • {a.time}</div>
              </div>
              <span className={`badge ${a.resolved ? 'badge-success' : a.severity === 'critical' ? 'badge-danger' : 'badge-warning'}`}>
                {a.resolved ? 'Resolved' : a.severity === 'critical' ? 'Critical' : 'Warning'}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
