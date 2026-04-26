import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Legend, Cell } from 'recharts';
import { GitCompare, Plus, Trash2 } from 'lucide-react';

const demoModels = [
  { name: 'Random Forest', accuracy: 87, fairness: 72, f1: 0.84, precision: 0.86, recall: 0.82, color: '#6366f1' },
  { name: 'Logistic Regression', accuracy: 82, fairness: 85, f1: 0.80, precision: 0.83, recall: 0.78, color: '#a855f7' },
  { name: 'XGBoost', accuracy: 91, fairness: 58, f1: 0.89, precision: 0.90, recall: 0.88, color: '#06b6d4' },
  { name: 'Neural Network', accuracy: 89, fairness: 65, f1: 0.87, precision: 0.88, recall: 0.86, color: '#f59e0b' },
  { name: 'Fair Classifier', accuracy: 79, fairness: 92, f1: 0.76, precision: 0.78, recall: 0.75, color: '#22c55e' },
];

export default function ModelComparison() {
  const [models, setModels] = useState(demoModels);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h1>Model Comparison Dashboard</h1>
        <p>Compare ML models on the accuracy-fairness tradeoff</p>
      </div>

      <div className="grid-responsive grid-cols-2" style={{ marginBottom: 24 }}>
        {/* Scatter Plot */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
          <div className="card-header"><div className="card-title">Accuracy vs Fairness Tradeoff</div></div>
          <div className="chart-container" style={{ height: 320 }}>
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis type="number" dataKey="fairness" name="Fairness" domain={[40, 100]} axisLine={false} tickLine={false} label={{ value: 'Fairness Score', position: 'bottom', fill: 'var(--text-muted)' }} />
                <YAxis type="number" dataKey="accuracy" name="Accuracy" domain={[70, 100]} axisLine={false} tickLine={false} label={{ value: 'Accuracy %', angle: -90, position: 'left', fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} formatter={(v) => `${v}%`} />
                <Scatter data={models} fill="#6366f1">
                  {models.map((m, i) => <Cell key={i} fill={m.color} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
            {models.map((m, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.75rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} />{m.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Performance Bars */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
          <div className="card-header"><div className="card-title">Performance Metrics</div></div>
          <div className="chart-container" style={{ height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={models} barCategoryGap="20%">
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                <Legend />
                <Bar dataKey="accuracy" fill="#6366f1" name="Accuracy" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fairness" fill="#22c55e" name="Fairness" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Model Cards */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <div className="card-header"><div className="card-title">Model Details</div></div>
        <table className="data-table">
          <thead><tr><th>Model</th><th>Accuracy</th><th>Fairness</th><th>F1 Score</th><th>Precision</th><th>Recall</th><th>Recommendation</th></tr></thead>
          <tbody>
            {models.map((m, i) => (
              <tr key={i}>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} /><strong>{m.name}</strong></div></td>
                <td>{m.accuracy}%</td>
                <td><span style={{ color: m.fairness >= 80 ? 'var(--success)' : m.fairness >= 60 ? 'var(--warning)' : 'var(--danger)', fontWeight: 700 }}>{m.fairness}%</span></td>
                <td>{m.f1.toFixed(2)}</td><td>{m.precision.toFixed(2)}</td><td>{m.recall.toFixed(2)}</td>
                <td><span className={`badge ${m.fairness >= 80 && m.accuracy >= 80 ? 'badge-success' : m.fairness >= 70 ? 'badge-warning' : 'badge-danger'}`}>
                  {m.fairness >= 80 && m.accuracy >= 80 ? 'Recommended' : m.fairness >= 70 ? 'Acceptable' : 'Needs Review'}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}
