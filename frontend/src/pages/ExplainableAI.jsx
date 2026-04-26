import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Brain, Sparkles, Info } from 'lucide-react';
import { useData } from '../context/DataContext';

const iv = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const shapData = [
  { feature: 'credit_score', shap: 0.32, dir: 'positive' },
  { feature: 'income', shap: 0.24, dir: 'positive' },
  { feature: 'loan_amount', shap: -0.15, dir: 'negative' },
  { feature: 'employment_years', shap: 0.12, dir: 'positive' },
  { feature: 'gender', shap: -0.09, dir: 'negative' },
  { feature: 'age', shap: -0.05, dir: 'negative' },
  { feature: 'education', shap: 0.03, dir: 'positive' },
];

const limeExplanation = [
  { feature: 'credit_score > 700', weight: 0.35, direction: 'positive' },
  { feature: 'income > 50000', weight: 0.22, direction: 'positive' },
  { feature: 'gender = Female', weight: -0.14, direction: 'negative' },
  { feature: 'employment_years > 5', weight: 0.11, direction: 'positive' },
  { feature: 'loan_amount > 20000', weight: -0.09, direction: 'negative' },
  { feature: 'age < 30', weight: -0.06, direction: 'negative' },
];

const samplePredictions = [
  { id: 1, credit_score: 750, income: 65000, gender: 'Male', age: 35, prediction: 'Approved', confidence: 0.92 },
  { id: 2, credit_score: 680, income: 42000, gender: 'Female', age: 28, prediction: 'Denied', confidence: 0.78 },
  { id: 3, credit_score: 720, income: 55000, gender: 'Female', age: 45, prediction: 'Approved', confidence: 0.85 },
  { id: 4, credit_score: 590, income: 35000, gender: 'Male', age: 22, prediction: 'Denied', confidence: 0.88 },
];

export default function ExplainableAI() {
  const [tab, setTab] = useState('shap');
  const [selectedPred, setSelectedPred] = useState(0);
  const { analysisResults } = useData();
  const fi = analysisResults?.featureImportance || shapData.map(d => ({ feature: d.feature, importance: Math.abs(d.shap) }));

  return (
    <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}>
      <motion.div variants={iv} className="page-header">
        <h1>Explainable AI Module</h1>
        <p>Understand model decisions through SHAP and LIME explanations</p>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={iv} className="tabs" style={{ marginBottom: 24 }}>
        {[{ k: 'shap', l: '🔬 SHAP Analysis' }, { k: 'lime', l: '🍋 LIME Explanations' }, { k: 'importance', l: '📊 Feature Importance' }].map(t => (
          <button key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}>{t.l}</button>
        ))}
      </motion.div>

      {tab === 'shap' && (
        <div className="grid-responsive grid-cols-2">
          <motion.div variants={iv} className="card">
            <div className="card-header">
              <div><div className="card-title">SHAP Waterfall</div><div className="card-subtitle">Feature contributions to prediction</div></div>
            </div>
            <div className="chart-container" style={{ height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={shapData} layout="vertical">
                  <XAxis type="number" domain={[-0.4, 0.4]} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="feature" axisLine={false} tickLine={false} width={110} />
                  <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                  <Bar dataKey="shap" radius={4}>
                    {shapData.map((e, i) => <Cell key={i} fill={e.shap >= 0 ? '#6366f1' : '#ef4444'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8, fontSize: '0.75rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#6366f1' }} /> Increases approval</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#ef4444' }} /> Decreases approval</span>
            </div>
          </motion.div>

          <motion.div variants={iv} className="card">
            <div className="card-header"><div className="card-title">Prediction Analysis</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {samplePredictions.map((p, i) => (
                <motion.div key={i} whileHover={{ scale: 1.01 }} onClick={() => setSelectedPred(i)}
                  style={{ padding: 14, borderRadius: 'var(--radius-md)', border: `1px solid ${selectedPred === i ? 'var(--accent-primary)' : 'var(--border-color)'}`, cursor: 'pointer', background: selectedPred === i ? 'var(--accent-gradient-subtle)' : 'transparent' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>Sample #{p.id}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 8 }}>Credit: {p.credit_score} | {p.gender} | Age: {p.age}</span>
                    </div>
                    <span className={`badge ${p.prediction === 'Approved' ? 'badge-success' : 'badge-danger'}`}>{p.prediction} ({(p.confidence * 100).toFixed(0)}%)</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {tab === 'lime' && (
        <motion.div variants={iv} className="card">
          <div className="card-header">
            <div><div className="card-title">LIME Local Explanation</div><div className="card-subtitle">Local interpretable explanation for selected prediction</div></div>
            <span className="badge badge-accent"><Brain size={10} /> Sample #{samplePredictions[selectedPred].id}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {limeExplanation.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 120, fontSize: '0.8rem', fontWeight: 600, textAlign: 'right', flexShrink: 0 }}>{item.feature}</div>
                <div style={{ flex: 1, height: 24, background: 'var(--border-color)', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${Math.abs(item.weight) * 250}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    style={{ height: '100%', background: item.direction === 'positive' ? '#6366f1' : '#ef4444', borderRadius: 12, position: 'absolute', [item.direction === 'positive' ? 'left' : 'right']: 0 }} />
                </div>
                <div style={{ width: 50, fontSize: '0.8rem', fontWeight: 700, color: item.direction === 'positive' ? '#6366f1' : '#ef4444' }}>
                  {item.weight > 0 ? '+' : ''}{item.weight.toFixed(2)}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 20, background: 'var(--info-bg)', border: '1px solid rgba(59,130,246,0.3)', padding: 16 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <Info size={18} color="var(--info)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                LIME creates a local surrogate model around this prediction. Features in <strong style={{ color: '#6366f1' }}>blue</strong> push toward approval, while features in <strong style={{ color: '#ef4444' }}>red</strong> push toward denial. Note that <strong>gender = Female</strong> has a significant negative contribution, indicating potential bias.
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {tab === 'importance' && (
        <motion.div variants={iv} className="card">
          <div className="card-header"><div className="card-title">Global Feature Importance</div></div>
          <div className="chart-container" style={{ height: 350 }}>
            <ResponsiveContainer>
              <BarChart data={fi} layout="vertical">
                <XAxis type="number" domain={[0, 0.4]} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="feature" axisLine={false} tickLine={false} width={120} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
                  {fi.map((e, i) => <Cell key={i} fill={`hsl(${240 + i * 20}, 70%, 60%)`} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
