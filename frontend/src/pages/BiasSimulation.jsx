import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { Shuffle, Play, RotateCcw } from 'lucide-react';

const iv = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const defaultAttrs = [
  { name: 'gender', enabled: true, weight: 1.0 },
  { name: 'age', enabled: true, weight: 1.0 },
  { name: 'income', enabled: true, weight: 1.0 },
  { name: 'race', enabled: true, weight: 1.0 },
];

function simulate(attrs) {
  const base = { gender: 0.72, age: 0.81, income: 0.88, race: 0.55 };
  const result = {};
  attrs.forEach(a => {
    if (!a.enabled) { result[a.name] = Math.min(1, base[a.name] + 0.2 + Math.random() * 0.08); }
    else { result[a.name] = Math.max(0.3, base[a.name] * a.weight + (Math.random() - 0.5) * 0.05); }
  });
  return result;
}

export default function BiasSimulation() {
  const [attrs, setAttrs] = useState(defaultAttrs);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);
  const original = { gender: 0.72, age: 0.81, income: 0.88, race: 0.55 };

  const runSimulation = () => {
    setRunning(true);
    setTimeout(() => { setResults(simulate(attrs)); setRunning(false); }, 1500);
  };

  const toggleAttr = (name) => setAttrs(prev => prev.map(a => a.name === name ? { ...a, enabled: !a.enabled } : a));
  const setWeight = (name, w) => setAttrs(prev => prev.map(a => a.name === name ? { ...a, weight: w } : a));

  const compData = results ? Object.keys(original).map(k => ({
    attribute: k, Before: Math.round(original[k] * 100), After: Math.round((results[k] || original[k]) * 100),
  })) : [];

  return (
    <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}>
      <motion.div variants={iv} className="page-header">
        <h1>Bias Simulation Engine</h1>
        <p>"What-if" analysis — modify or remove attributes and see fairness impact</p>
      </motion.div>

      <div className="grid-responsive grid-cols-2">
        {/* Controls */}
        <motion.div variants={iv} className="card">
          <div className="card-header"><div className="card-title">Simulation Controls</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {attrs.map(a => (
              <div key={a.name} style={{ padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: a.enabled ? 'transparent' : 'var(--danger-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{a.name}</span>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.8rem' }}>
                    <input type="checkbox" checked={a.enabled} onChange={() => toggleAttr(a.name)} />
                    {a.enabled ? 'Included' : 'Removed'}
                  </label>
                </div>
                {a.enabled && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: 40 }}>Weight</span>
                    <input type="range" min={0} max={2} step={0.1} value={a.weight}
                      onChange={(e) => setWeight(a.name, parseFloat(e.target.value))}
                      style={{ flex: 1 }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, width: 32 }}>{a.weight.toFixed(1)}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn btn-primary" onClick={runSimulation} disabled={running} style={{ flex: 1 }}>
              {running ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><Play size={16} /></motion.div> : <Play size={16} />}
              {running ? 'Simulating...' : 'Run Simulation'}
            </motion.button>
            <button className="btn btn-secondary" onClick={() => { setAttrs(defaultAttrs); setResults(null); }}><RotateCcw size={16} /> Reset</button>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div variants={iv} className="card">
          <div className="card-header"><div className="card-title">Before vs After Comparison</div></div>
          {results ? (
            <>
              <div className="chart-container" style={{ height: 260 }}>
                <ResponsiveContainer>
                  <BarChart data={compData} barCategoryGap="25%">
                    <XAxis dataKey="attribute" axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                    <Legend />
                    <Bar dataKey="Before" fill="#ef4444" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="After" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ marginTop: 16 }}>
                {compData.map((d, i) => {
                  const change = d.After - d.Before;
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                      <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{d.attribute}</span>
                      <span className={`badge ${change > 0 ? 'badge-success' : change < 0 ? 'badge-danger' : 'badge-info'}`}>
                        {change > 0 ? '+' : ''}{change}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔮</div>
              <h3>Run a Simulation</h3>
              <p>Modify attribute settings and run the simulation to see the fairness impact</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
