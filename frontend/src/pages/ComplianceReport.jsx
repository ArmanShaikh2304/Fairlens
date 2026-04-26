import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, CheckSquare, Square, Sparkles } from 'lucide-react';

const sections = [
  { id: 'summary', label: 'Executive Summary', enabled: true },
  { id: 'metrics', label: 'Bias Metrics Analysis', enabled: true },
  { id: 'charts', label: 'Visualizations & Charts', enabled: true },
  { id: 'xai', label: 'Explainability Report', enabled: true },
  { id: 'mitigation', label: 'Mitigation Recommendations', enabled: true },
  { id: 'risk', label: 'Ethical Risk Assessment', enabled: true },
  { id: 'compliance', label: 'Regulatory Compliance', enabled: true },
  { id: 'appendix', label: 'Technical Appendix', enabled: false },
];

export default function ComplianceReport() {
  const [secs, setSecs] = useState(sections);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const toggle = (id) => setSecs(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));

  const generate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 3000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>Compliance Report Generator</h1><p>Generate comprehensive PDF reports with metrics, charts, and recommendations</p></div>

      <div className="grid-responsive grid-cols-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Report Sections</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {secs.map(s => (
              <motion.div key={s.id} whileHover={{ x: 4 }} onClick={() => toggle(s.id)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, cursor: 'pointer', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: s.enabled ? 'var(--accent-gradient-subtle)' : 'transparent' }}>
                {s.enabled ? <CheckSquare size={18} color="var(--accent-primary)" /> : <Square size={18} color="var(--text-muted)" />}
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.label}</span>
              </motion.div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn btn-primary" onClick={generate} disabled={generating} style={{ flex: 1 }}>
              {generating ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><Sparkles size={16} /></motion.div>Generating...</> : <><FileText size={16} />Generate Report</>}
            </motion.button>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Report Preview</div></div>
          {generated ? (
            <div>
              <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: 24, minHeight: 400, fontSize: '0.85rem' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FairLens Compliance Report</div>
                  <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>Generated on {new Date().toLocaleDateString()}</div>
                </div>
                {secs.filter(s => s.enabled).map((s, i) => (
                  <div key={s.id} style={{ marginBottom: 16, padding: 12, borderLeft: '3px solid var(--accent-primary)', background: 'var(--glass-bg)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
                    <div style={{ fontWeight: 700, marginBottom: 4 }}>{i + 1}. {s.label}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Section content generated with bias metrics, visualizations, and recommendations...</div>
                  </div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.03 }} className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>
                <Download size={16} /> Download PDF Report
              </motion.button>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📄</div>
              <h3>No Report Generated</h3>
              <p>Select sections and click Generate to create your compliance report</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
