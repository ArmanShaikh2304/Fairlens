import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Cell } from 'recharts';
import { Search, AlertTriangle, CheckCircle, TrendingDown } from 'lucide-react';
import { useData } from '../context/DataContext';

const iv = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

function BiasGauge({ value, label, size = 120 }) {
  const radius = size / 2 - 10;
  const circumference = Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = value >= 80 ? '#22c55e' : value >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        <path d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none" stroke="var(--border-color)" strokeWidth="8" strokeLinecap="round" />
        <motion.path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }} transition={{ duration: 1.5, ease: 'easeOut' }} />
        <text x={size / 2} y={size / 2} textAnchor="middle" style={{ fontSize: '1.5rem', fontWeight: 800, fill: 'var(--text-primary)' }}>{value}%</text>
      </svg>
      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</div>
    </div>
  );
}

export default function BiasDetection() {
  const { currentDataset, analysisResults, setAnalysisResults, demoDatasets, loadDemoDataset } = useData();
  const [scanning, setScanning] = useState(false);
  const [activeTab, setActiveTab] = useState('disparate-impact');

  const runScan = () => {
    setScanning(true);
    if (!currentDataset) loadDemoDataset('loan');
    setTimeout(() => {
      if (!analysisResults) {
        setAnalysisResults({
          bias: { disparateImpact: { gender: 0.72, age: 0.81 }, statisticalParity: { gender: -0.18, age: -0.09 }, equalOpportunity: { gender: -0.15, age: -0.07 }, overallRiskScore: 68, riskCategory: 'Medium' },
          featureImportance: [{ feature: 'credit_score', importance: 0.32 }, { feature: 'income', importance: 0.24 }, { feature: 'loan_amount', importance: 0.15 }, { feature: 'employment_years', importance: 0.12 }, { feature: 'gender', importance: 0.09 }, { feature: 'age', importance: 0.05 }],
          timestamp: new Date().toISOString(), modelType: 'Random Forest', accuracy: 0.87,
        });
      }
      setScanning(false);
    }, 2000);
  };

  const bias = analysisResults?.bias;
  const diData = bias ? Object.entries(bias.disparateImpact).map(([k, v]) => ({ attribute: k, value: Math.round(v * 100), threshold: 80 })) : [];
  const spData = bias ? Object.entries(bias.statisticalParity).map(([k, v]) => ({ attribute: k, value: Math.round(Math.abs(v) * 100) })) : [];
  const eoData = bias ? Object.entries(bias.equalOpportunity).map(([k, v]) => ({ attribute: k, value: Math.round(Math.abs(v) * 100) })) : [];
  const radarData = bias ? Object.keys(bias.disparateImpact).map(k => ({
    attr: k, DI: Math.round(bias.disparateImpact[k] * 100), SP: Math.round(Math.abs(bias.statisticalParity[k]) * 100), EO: Math.round(Math.abs(bias.equalOpportunity[k]) * 100),
  })) : [];

  return (
    <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}>
      <motion.div variants={iv} className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>Bias Detection Engine</h1><p>Detect and measure bias across sensitive attributes using industry-standard metrics</p></div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn btn-primary" onClick={runScan} disabled={scanning}>
          {scanning ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><Search size={16} /></motion.div> : <Search size={16} />}
          {scanning ? 'Scanning...' : 'Run Bias Scan'}
        </motion.button>
      </motion.div>

      {scanning && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card" style={{ marginBottom: 24, textAlign: 'center', padding: 48 }}>
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</motion.div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 8 }}>Analyzing dataset for bias...</div>
          <div className="progress-bar" style={{ maxWidth: 300, margin: '0 auto' }}>
            <motion.div className="progress-fill" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2 }} />
          </div>
        </motion.div>
      )}

      {bias && !scanning && (
        <>
          {/* Risk Score Banner */}
          <motion.div variants={iv} className="card" style={{ marginBottom: 24, background: bias.overallRiskScore >= 70 ? 'var(--danger-bg)' : bias.overallRiskScore >= 40 ? 'var(--warning-bg)' : 'var(--success-bg)', border: `1px solid ${bias.overallRiskScore >= 70 ? 'rgba(239,68,68,0.3)' : bias.overallRiskScore >= 40 ? 'rgba(245,158,11,0.3)' : 'rgba(34,197,94,0.3)'}` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {bias.overallRiskScore >= 70 ? <AlertTriangle size={24} color="var(--danger)" /> : bias.overallRiskScore >= 40 ? <AlertTriangle size={24} color="var(--warning)" /> : <CheckCircle size={24} color="var(--success)" />}
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Bias Risk: {bias.riskCategory}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Overall risk score: {bias.overallRiskScore}/100</div>
                </div>
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{bias.overallRiskScore}</div>
            </div>
          </motion.div>

          {/* Gauge Cards */}
          <motion.div variants={iv} className="grid-responsive grid-cols-3" style={{ marginBottom: 24 }}>
            {diData.map((d, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <BiasGauge value={d.value} label={`Disparate Impact — ${d.attribute}`} />
                <div style={{ marginTop: 8, fontSize: '0.75rem', color: d.value >= 80 ? 'var(--success)' : 'var(--danger)' }}>
                  {d.value >= 80 ? '✓ Fair (≥80%)' : '✗ Biased (<80%)'}
                </div>
              </div>
            ))}
            <div className="card" style={{ textAlign: 'center' }}>
              <BiasGauge value={100 - bias.overallRiskScore} label="Overall Fairness" size={140} />
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div variants={iv} style={{ marginBottom: 24 }}>
            <div className="tabs" style={{ marginBottom: 16 }}>
              {[{ k: 'disparate-impact', l: 'Disparate Impact' }, { k: 'statistical-parity', l: 'Statistical Parity' }, { k: 'equal-opportunity', l: 'Equal Opportunity' }, { k: 'radar', l: 'Radar Overview' }].map(t => (
                <button key={t.k} className={`tab ${activeTab === t.k ? 'active' : ''}`} onClick={() => setActiveTab(t.k)}>{t.l}</button>
              ))}
            </div>
            <div className="card">
              <div className="chart-container">
                <ResponsiveContainer>
                  {activeTab === 'radar' ? (
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="var(--border-color)" />
                      <PolarAngleAxis dataKey="attr" />
                      <PolarRadiusAxis domain={[0, 100]} />
                      <Radar name="Disparate Impact" dataKey="DI" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                      <Radar name="Statistical Parity" dataKey="SP" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} />
                      <Radar name="Equal Opportunity" dataKey="EO" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
                      <Tooltip />
                    </RadarChart>
                  ) : (
                    <BarChart data={activeTab === 'disparate-impact' ? diData : activeTab === 'statistical-parity' ? spData : eoData}>
                      <XAxis dataKey="attribute" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                      {activeTab === 'disparate-impact' && <Bar dataKey="threshold" fill="var(--border-color)" radius={[6, 6, 0, 0]} barSize={30} />}
                      <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={30}>
                        {(activeTab === 'disparate-impact' ? diData : activeTab === 'statistical-parity' ? spData : eoData).map((e, i) => (
                          <Cell key={i} fill={activeTab === 'disparate-impact' ? (e.value >= 80 ? '#22c55e' : '#ef4444') : (e.value <= 10 ? '#22c55e' : e.value <= 20 ? '#f59e0b' : '#ef4444')} />
                        ))}
                      </Bar>
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Metric Details */}
          <motion.div variants={iv} className="card">
            <div className="card-header"><div className="card-title">Detailed Metrics</div></div>
            <table className="data-table">
              <thead><tr><th>Attribute</th><th>Disparate Impact</th><th>Statistical Parity</th><th>Equal Opportunity</th><th>Status</th></tr></thead>
              <tbody>
                {Object.keys(bias.disparateImpact).map(attr => (
                  <tr key={attr}>
                    <td style={{ fontWeight: 600, textTransform: 'capitalize' }}>{attr}</td>
                    <td>{bias.disparateImpact[attr].toFixed(3)}</td>
                    <td>{bias.statisticalParity[attr].toFixed(3)}</td>
                    <td>{bias.equalOpportunity[attr].toFixed(3)}</td>
                    <td><span className={`badge ${bias.disparateImpact[attr] >= 0.8 ? 'badge-success' : 'badge-danger'}`}>
                      {bias.disparateImpact[attr] >= 0.8 ? 'Fair' : 'Biased'}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </>
      )}

      {!bias && !scanning && (
        <div className="card empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Analysis Results</h3>
          <p>Upload a dataset or click "Run Bias Scan" to analyze with demo data</p>
        </div>
      )}
    </motion.div>
  );
}
