import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, RotateCcw, CheckCircle, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import VoiceButton from '../components/common/VoiceButton';
import { showToast } from '../components/common/ToastAlerts';
import { useELI10 } from '../context/ELI10Context';

const strategies = [
  { key: 'reweight', label: 'Re-weighting', emoji: '⚖️', desc: 'Adjust sample weights to equalize outcomes across groups', improvement: { gender: 89, age: 91, race: 86 } },
  { key: 'resample', label: 'Resampling', emoji: '🔄', desc: 'Balance the dataset by over/under-sampling groups', improvement: { gender: 85, age: 88, race: 83 } },
  { key: 'remove', label: 'Feature Removal', emoji: '🗑️', desc: 'Remove sensitive attributes from model inputs', improvement: { gender: 93, age: 95, race: 90 } },
];

const beforeScores = { gender: 72, age: 81, race: 65 };

export default function BiasMitigation() {
  const { isELI10 } = useELI10();
  const [selected, setSelected] = useState(null);
  const [fixing, setFixing] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [afterScores, setAfterScores] = useState(null);

  const applyFix = (strategy) => {
    setSelected(strategy);
    setFixing(true);
    setFixed(false);
    showToast('info', 'Mitigation Started', `Applying ${strategy.label} to your model...`);
    setTimeout(() => {
      setFixing(false);
      setFixed(true);
      setAfterScores(strategy.improvement);
      showToast('success', 'Bias Fixed!', `✅ ${strategy.label} applied — fairness improved significantly`);
    }, 2500);
  };

  const reset = () => { setFixed(false); setSelected(null); setAfterScores(null); };

  const chartData = Object.entries(beforeScores).map(([attr, before]) => ({
    attribute: attr.charAt(0).toUpperCase() + attr.slice(1),
    Before: before,
    After: afterScores?.[attr] || before,
  }));

  const voiceText = fixed
    ? `Bias has been fixed! After applying ${selected?.label}, fairness improved significantly. Gender fairness went from ${beforeScores.gender}% to ${afterScores?.gender}%. Age fairness went from ${beforeScores.age}% to ${afterScores?.age}%.`
    : 'Choose a mitigation strategy to fix bias in your AI model. You can re-weight samples, resample the dataset, or remove sensitive features.';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>🛠️ One-Click Bias Fix</h1>
          <p>{isELI10 ? "Fix unfairness with one click — watch the magic happen!" : "Apply mitigation strategies and see the fairness transformation"}</p>
        </div>
        <VoiceButton text={voiceText} />
      </div>

      {/* Strategy Cards */}
      <div className="grid-responsive grid-cols-3" style={{ marginBottom: 24 }}>
        {strategies.map((s, i) => (
          <motion.div key={s.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(99,102,241,0.12)' }}
            className="card" style={{ cursor: 'pointer', textAlign: 'center', padding: 28, borderColor: selected?.key === s.key ? 'var(--accent-primary)' : 'var(--border-color)', borderWidth: 2 }}
            onClick={() => !fixing && applyFix(s)}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>{s.emoji}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
              {isELI10 ? (s.key === 'reweight' ? 'Make all groups count equally' : s.key === 'resample' ? 'Add more people from underrepresented groups' : 'Stop looking at unfair information') : s.desc}
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-primary" style={{ width: '100%' }}
              disabled={fixing} onClick={(e) => { e.stopPropagation(); applyFix(s); }}>
              <Zap size={16} /> {isELI10 ? 'Fix It!' : 'Apply Fix'}
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Fixing Animation */}
      <AnimatePresence>
        {fixing && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="card" style={{ textAlign: 'center', padding: 48, marginBottom: 24 }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ display: 'inline-block', marginBottom: 16 }}>
              <Shield size={56} color="var(--accent-primary)" />
            </motion.div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 8 }}>
              {isELI10 ? '✨ Making things fair...' : `Applying ${selected?.label}...`}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Retraining model with fairness constraints</p>
            <div style={{ maxWidth: 400, margin: '0 auto', height: 10, borderRadius: 'var(--radius-full)', background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
              <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.2 }}
                style={{ height: '100%', borderRadius: 'var(--radius-full)', background: 'var(--accent-gradient)' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results — Before vs After */}
      <AnimatePresence>
        {fixed && afterScores && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200 }}>
            {/* Success Banner */}
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="card"
              style={{ textAlign: 'center', padding: 24, marginBottom: 24, background: 'rgba(34,197,94,0.06)', border: '2px solid rgba(34,197,94,0.2)' }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                <CheckCircle size={48} color="#22c55e" />
              </motion.div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#22c55e', marginTop: 12 }}>
                {isELI10 ? '🎉 Yay! The AI is fairer now!' : '✅ Bias Successfully Mitigated!'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                {selected?.label} has been applied. Here's the improvement:
              </p>
            </motion.div>

            {/* Before/After Comparison */}
            <div className="grid-responsive grid-cols-2" style={{ marginBottom: 24 }}>
              <div className="card">
                <div className="card-header"><div className="card-title">Before vs After</div></div>
                <div className="chart-container" style={{ height: 240 }}>
                  <ResponsiveContainer>
                    <BarChart data={chartData} barSize={30}>
                      <XAxis dataKey="attribute" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }} />
                      <Bar dataKey="Before" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="After" fill="#22c55e" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><div className="card-title">Improvement Details</div></div>
                {Object.entries(beforeScores).map(([attr, before], i) => {
                  const after = afterScores[attr];
                  const improvement = after - before;
                  return (
                    <motion.div key={attr} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }}
                      style={{ padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontWeight: 700, textTransform: 'capitalize' }}>{attr}</span>
                        <span style={{ fontWeight: 800, color: '#22c55e', fontSize: '0.9rem' }}>+{improvement}%</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '0.82rem' }}>
                        <span style={{ color: '#ef4444', fontWeight: 600 }}>{before}%</span>
                        <motion.div initial={{ width: 0 }} animate={{ width: 40 }} transition={{ delay: 0.5 + i * 0.2 }}
                          style={{ height: 2, background: 'var(--accent-gradient)' }} />
                        <span style={{ color: '#22c55e', fontWeight: 700 }}>{after}%</span>
                        <Sparkles size={14} color="#22c55e" />
                      </div>
                    </motion.div>
                  );
                })}
                <button className="btn btn-secondary" onClick={reset} style={{ width: '100%', marginTop: 8 }}>
                  <RotateCcw size={14} /> Try Another Strategy
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
