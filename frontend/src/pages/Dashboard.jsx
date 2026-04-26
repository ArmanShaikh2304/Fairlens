import { motion } from 'framer-motion';
import { Upload, Search, Shield, Users, BookOpen, PlayCircle, ArrowRight, Download, FileSpreadsheet, Sparkles, BarChart3, Brain, Award } from 'lucide-react';
import { useELI10 } from '../context/ELI10Context';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } } };

const quickActions = [
  { label: 'Upload Dataset', icon: Upload, path: '/upload', color: '#6366f1', desc: 'Upload CSV or JSON to begin' },
  { label: 'Detect Bias', icon: Search, path: '/bias-detection', color: '#a855f7', desc: 'Scan for unfair patterns' },
  { label: 'Perspective Sim', icon: Users, path: '/perspective', color: '#f59e0b', desc: 'Walk in someone else\'s shoes' },
  { label: 'Story Mode', icon: BookOpen, path: '/story', color: '#22c55e', desc: 'Guided fairness walkthrough' },
  { label: 'One-Click Fix', icon: Shield, path: '/mitigation', color: '#06b6d4', desc: 'Fix bias instantly' },
  { label: 'Demo Scenarios', icon: PlayCircle, path: '/scenarios', color: '#ec4899', desc: 'Pre-built demo flows' },
];

const sampleDatasets = [
  { name: 'Loan Approval Dataset', file: '/sample_loan_data.csv', rows: 30, attrs: 'gender, age, income', desc: 'Bank loan decisions with gender bias patterns', icon: '🏦' },
  { name: 'Hiring Dataset', file: '/sample_hiring_data.csv', rows: 20, attrs: 'gender, race, age', desc: 'Job hiring outcomes with demographic disparities', icon: '💼' },
  { name: 'Healthcare Dataset', file: '/sample_healthcare_data.csv', rows: 25, attrs: 'gender, race, region', desc: 'Insurance approvals with demographic and regional bias', icon: '🏥' },
];

const highlights = [
  { icon: <BarChart3 size={20} />, title: 'Bias Detection', desc: 'Disparate Impact, Statistical Parity, Equal Opportunity', color: '#6366f1' },
  { icon: <Brain size={20} />, title: 'Explainable AI', desc: 'SHAP & LIME powered model explanations', color: '#a855f7' },
  { icon: <Users size={20} />, title: 'Perspective Mode', desc: 'See bias from different viewpoints', color: '#f59e0b' },
  { icon: <Award size={20} />, title: 'Certification', desc: 'Generate fairness certificates', color: '#22c55e' },
];

export default function Dashboard() {
  const { isELI10 } = useELI10();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      {/* Welcome Hero */}
      <motion.div variants={itemVariants} style={{
        padding: '36px 40px', borderRadius: 'var(--radius-xl)',
        background: 'var(--accent-gradient)', color: 'white',
        marginBottom: 24, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: -30, right: 80, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 6 }}>
            Welcome{user?.name ? `, ${user.name}` : ''}! 👋
          </h1>
          <p style={{ fontSize: '1rem', opacity: 0.9, maxWidth: 500, lineHeight: 1.6 }}>
            {isELI10 ? "Let's check if your AI is treating everyone fairly. Start by uploading some data!" : "Your AI fairness auditing platform. Upload a dataset to get started with bias detection and mitigation."}
          </p>
        </div>
      </motion.div>

      {/* Getting Started Steps */}
      <motion.div variants={itemVariants} className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="var(--accent-primary)" />
              {isELI10 ? 'How to Get Started' : 'Getting Started'}
            </div>
            <div className="card-subtitle">Follow these steps to audit your first AI model</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { step: '1', title: 'Upload Data', desc: 'Upload a CSV or JSON dataset', icon: '📤', color: '#6366f1', path: '/upload' },
            { step: '2', title: 'Detect Bias', desc: 'Run a fairness scan', icon: '🔍', color: '#a855f7', path: '/bias-detection' },
            { step: '3', title: 'Understand', desc: 'See what went wrong', icon: '🧠', color: '#f59e0b', path: '/explainable-ai' },
            { step: '4', title: 'Fix It', desc: 'Apply one-click fix', icon: '✅', color: '#22c55e', path: '/mitigation' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.03, boxShadow: `0 12px 32px ${s.color}25` }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(s.path)}
              style={{
                flex: 1, textAlign: 'center', padding: 22, borderRadius: 'var(--radius-lg)',
                border: `2px solid ${s.color}40`,
                background: `linear-gradient(135deg, ${s.color}08, ${s.color}03)`,
                position: 'relative', cursor: 'pointer',
                transition: 'border-color 0.2s ease',
              }}>
              {i < 3 && <div style={{ position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)', color: s.color, fontSize: '1.1rem', zIndex: 1, fontWeight: 700, opacity: 0.6 }}>→</div>}
              {/* Step badge */}
              <div style={{
                position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)',
                width: 22, height: 22, borderRadius: '50%', background: s.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 900, color: 'white',
                boxShadow: `0 2px 8px ${s.color}50`,
              }}>{s.step}</div>
              <div style={{ fontSize: '2.2rem', marginBottom: 10, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>{s.icon}</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 800, marginBottom: 4, color: 'var(--text-primary)' }}>{s.title}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{s.desc}</div>
              {/* Bottom accent line */}
              <div style={{ position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 3, borderRadius: '3px 3px 0 0', background: `linear-gradient(90deg, transparent, ${s.color}, transparent)`, opacity: 0.5 }} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sample Data */}
      <motion.div variants={itemVariants} className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileSpreadsheet size={18} color="#22c55e" /> Sample Datasets
            </div>
            <div className="card-subtitle">{isELI10 ? 'Download these to try out the platform!' : 'Download sample data to explore the platform features'}</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
          {sampleDatasets.map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
              style={{ padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <span style={{ fontSize: '2rem' }}>{d.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{d.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{d.rows} rows • Sensitive: {d.attrs}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 14 }}>{d.desc}</div>
              <motion.a href={d.file} download whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}>
                <Download size={14} /> Download CSV
              </motion.a>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div><div className="card-title">Quick Actions</div><div className="card-subtitle">Jump into any module</div></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            return (
              <motion.button key={i} whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }} onClick={() => navigate(action.path)}
                className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', border: 'none', textAlign: 'center', padding: '20px 14px' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: `${action.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color={action.color} />
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{action.label}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{action.desc}</div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Platform Highlights */}
      <motion.div variants={itemVariants} className="card">
        <div className="card-header"><div><div className="card-title">Platform Capabilities</div><div className="card-subtitle">What FairLens can do for you</div></div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {highlights.map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${h.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: h.color, flexShrink: 0 }}>
                {h.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 2 }}>{h.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{h.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
