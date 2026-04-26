import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import { useData } from '../context/DataContext';

function RiskGauge({ score, size = 200 }) {
  const r = size / 2 - 15; const circ = 1.5 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? '#ef4444' : score >= 40 ? '#f59e0b' : '#22c55e';
  const label = score >= 70 ? 'High Risk' : score >= 40 ? 'Medium Risk' : 'Low Risk';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
        <path d={`M 15 ${size * 0.65} A ${r} ${r} 0 1 1 ${size - 15} ${size * 0.65}`} fill="none" stroke="var(--border-color)" strokeWidth="12" strokeLinecap="round" />
        <motion.path d={`M 15 ${size * 0.65} A ${r} ${r} 0 1 1 ${size - 15} ${size * 0.65}`} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }} transition={{ duration: 2, ease: 'easeOut' }} />
        <text x={size / 2} y={size * 0.45} textAnchor="middle" style={{ fontSize: '2.5rem', fontWeight: 900, fill: 'var(--text-primary)' }}>{score}</text>
        <text x={size / 2} y={size * 0.6} textAnchor="middle" style={{ fontSize: '0.9rem', fontWeight: 700, fill: color }}>{label}</text>
      </svg>
    </div>
  );
}

const breakdownData = [
  { category: 'Disparate Impact', score: 65, weight: 0.35 },
  { category: 'Statistical Parity', score: 72, weight: 0.25 },
  { category: 'Equal Opportunity', score: 58, weight: 0.20 },
  { category: 'Data Representation', score: 80, weight: 0.10 },
  { category: 'Feature Sensitivity', score: 45, weight: 0.10 },
];

const recommendations = [
  { text: 'Apply re-weighting to address gender bias in loan approvals', priority: 'High', icon: '🔴' },
  { text: 'Consider removing age as a direct feature input', priority: 'Medium', icon: '🟡' },
  { text: 'Increase representation of minority groups in training data', priority: 'High', icon: '🔴' },
  { text: 'Monitor disparate impact ratio on a monthly basis', priority: 'Low', icon: '🟢' },
  { text: 'Implement post-processing fairness constraints', priority: 'Medium', icon: '🟡' },
];

export default function EthicalRiskScore() {
  const { analysisResults } = useData();
  const score = analysisResults?.bias?.overallRiskScore || 68;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>Ethical Risk Scoring</h1><p>Unified bias risk assessment with actionable recommendations</p></div>

      <div className="grid-responsive grid-cols-2" style={{ marginBottom: 24 }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 32 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>Overall Bias Risk Score</div>
          <RiskGauge score={score} size={240} />
          <div style={{ marginTop: 16, display: 'flex', gap: 24 }}>
            {[{ l: 'Low', c: '#22c55e', r: '0-39' }, { l: 'Medium', c: '#f59e0b', r: '40-69' }, { l: 'High', c: '#ef4444', r: '70-100' }].map((x, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: x.c }} />{x.l} ({x.r})
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="card">
          <div className="card-header"><div className="card-title">Risk Breakdown</div></div>
          <div className="chart-container" style={{ height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={breakdownData} layout="vertical">
                <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="category" axisLine={false} tickLine={false} width={130} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {breakdownData.map((e, i) => <Cell key={i} fill={e.score >= 70 ? '#22c55e' : e.score >= 50 ? '#f59e0b' : '#ef4444'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <div className="card-header"><div className="card-title">Recommendations</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {recommendations.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '1.2rem' }}>{r.icon}</span>
              <span style={{ flex: 1, fontSize: '0.9rem' }}>{r.text}</span>
              <span className={`badge ${r.priority === 'High' ? 'badge-danger' : r.priority === 'Medium' ? 'badge-warning' : 'badge-success'}`}>{r.priority}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
