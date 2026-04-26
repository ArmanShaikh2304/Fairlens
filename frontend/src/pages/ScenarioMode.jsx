import { motion } from 'framer-motion';
import { PlayCircle, ArrowRight, Database, Users, Heart } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';

const scenarios = [
  { key: 'loan', title: 'Loan Approval', desc: 'Bank loan decisions with gender and age bias patterns', icon: '🏦', color: '#6366f1', stats: '1,000 records • Gender, Age bias', features: ['Credit scoring model', 'Gender-based disparate impact', 'Age discrimination patterns'] },
  { key: 'hiring', title: 'Hiring Decisions', desc: 'Tech company hiring with racial and gender bias', icon: '💼', color: '#a855f7', stats: '800 records • Gender, Race bias', features: ['Resume screening model', 'Racial bias in selection', 'Gender gap in tech hiring'] },
  { key: 'healthcare', title: 'Healthcare Treatment', desc: 'Patient treatment decisions with racial disparities', icon: '🏥', color: '#06b6d4', stats: '1,200 records • Race, Insurance bias', features: ['Treatment approval model', 'Insurance-based discrimination', 'Racial disparities in care'] },
];

export default function ScenarioMode() {
  const { loadDemoDataset } = useData();
  const navigate = useNavigate();

  const launch = (key) => {
    loadDemoDataset(key);
    navigate('/bias-detection');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>Real-World Scenario Mode</h1><p>Explore preloaded datasets demonstrating bias in real-world AI applications</p></div>

      <div className="grid-responsive grid-cols-3">
        {scenarios.map((s, i) => (
          <motion.div key={s.key} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
            whileHover={{ y: -8, boxShadow: `0 20px 40px ${s.color}20` }} className="card" style={{ overflow: 'hidden', padding: 0 }}>
            <div style={{ height: 8, background: s.color }} />
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: 8 }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 16 }}>{s.desc}</p>
              <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: 16 }}>{s.stats}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                {s.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.color, flexShrink: 0 }} />{f}
                  </div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn btn-primary" onClick={() => launch(s.key)} style={{ width: '100%' }}>
                <PlayCircle size={16} /> Launch Demo <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
