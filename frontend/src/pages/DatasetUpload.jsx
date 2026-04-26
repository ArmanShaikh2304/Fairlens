import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, CheckCircle, AlertTriangle, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../components/common/ToastAlerts';

const SENSITIVE_KEYWORDS = ['gender','sex','race','ethnicity','age','religion','disability','income','marital','nationality','insurance'];

function detectSensitive(cols) {
  return cols.filter(c => SENSITIVE_KEYWORDS.some(k => c.toLowerCase().includes(k)));
}

function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  const rows = lines.slice(1).map(line => {
    const vals = line.split(',').map(v => v.trim().replace(/"/g, ''));
    const obj = {};
    headers.forEach((h, i) => { obj[h] = isNaN(vals[i]) ? vals[i] : Number(vals[i]); });
    return obj;
  });
  return { headers, rows };
}

export default function DatasetUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [sensitiveAttrs, setSensitiveAttrs] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const { addUploadedDataset } = useData();
  const navigate = useNavigate();

  const handleFile = useCallback((f) => {
    setFile(f); setUploaded(false);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let data;
        if (f.name.endsWith('.json')) {
          const json = JSON.parse(e.target.result);
          const rows = Array.isArray(json) ? json : json.data || [json];
          data = { headers: Object.keys(rows[0] || {}), rows };
        } else { data = parseCSV(e.target.result); }
        setParsedData(data);
        setSensitiveAttrs(detectSensitive(data.headers));
      } catch (err) { alert('Error parsing file: ' + err.message); }
    };
    reader.readAsText(f);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDragActive(false);
    const f = e.dataTransfer.files[0];
    if (f && (f.name.endsWith('.csv') || f.name.endsWith('.json'))) handleFile(f);
  }, [handleFile]);

  const handleUpload = () => {
    if (!parsedData) return;
    setUploading(true);
    setTimeout(() => {
      addUploadedDataset({
        id: 'ds-' + Date.now(), name: file.name.replace(/\.(csv|json)$/, ''),
        columns: parsedData.headers, sensitiveAttributes: sensitiveAttrs,
        preview: parsedData.rows.slice(0, 50), rows: parsedData.rows.length,
        stats: { totalSamples: parsedData.rows.length, columns: parsedData.headers.length },
      });
      setUploading(false); setUploaded(true);
      showToast('success', 'Dataset Uploaded', `✅ ${file.name} uploaded successfully — ${parsedData.rows.length} rows analyzed`);
      if (sensitiveAttrs.length > 0) {
        setTimeout(() => showToast('warning', 'Sensitive Attributes Found', `⚠️ ${sensitiveAttrs.length} sensitive attributes detected: ${sensitiveAttrs.join(', ')}`), 1000);
      }
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h1>Smart Dataset Upload</h1>
        <p>Upload your dataset and auto-detect sensitive attributes for bias analysis</p>
      </div>

      <div className={`dropzone ${dragActive ? 'active' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)} onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}>
        <input id="file-input" type="file" accept=".csv,.json" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} style={{ display: 'none' }} />
        <div className="dropzone-icon"><Upload size={48} /></div>
        <div className="dropzone-text">{file ? file.name : 'Drop your dataset here or click to browse'}</div>
        <div className="dropzone-subtext">Supports CSV and JSON files • Max 50MB</div>
      </div>

      <AnimatePresence>
        {parsedData && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid-responsive grid-cols-3" style={{ margin: '24px 0' }}>
              {[{ l: 'Total Rows', v: parsedData.rows.length, i: '📊' }, { l: 'Columns', v: parsedData.headers.length, i: '📋' }, { l: 'Sensitive Attrs', v: sensitiveAttrs.length, i: '⚠️' }].map((s, i) => (
                <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '1.5rem' }}>{s.i}</span>
                  <div><div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{s.v}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.l}</div></div>
                </div>
              ))}
            </div>

            {sensitiveAttrs.length > 0 && (
              <div className="card" style={{ marginBottom: 24 }}>
                <div className="card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={18} color="var(--accent-primary)" /><div className="card-title">Auto-Detected Sensitive Attributes</div></div>
                  <span className="badge badge-warning"><AlertTriangle size={10} /> {sensitiveAttrs.length} Found</span>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {sensitiveAttrs.map(a => (
                    <span key={a} style={{ padding: '8px 16px', background: 'var(--warning-bg)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <AlertTriangle size={14} />{a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="card" style={{ marginBottom: 24, overflow: 'hidden' }}>
              <div className="card-header"><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Eye size={18} color="var(--accent-primary)" /><div className="card-title">Data Preview</div></div></div>
              <div style={{ overflowX: 'auto', maxHeight: 400 }}>
                <table className="data-table">
                  <thead><tr>{parsedData.headers.map(h => <th key={h} style={sensitiveAttrs.includes(h) ? { background: 'var(--warning-bg)', color: 'var(--warning)' } : {}}>{h}{sensitiveAttrs.includes(h) && ' ⚠️'}</th>)}</tr></thead>
                  <tbody>{parsedData.rows.slice(0, 20).map((row, i) => <tr key={i}>{parsedData.headers.map(h => <td key={h}>{row[h] !== undefined ? String(row[h]) : '—'}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => { setFile(null); setParsedData(null); setUploaded(false); }}><X size={16} /> Clear</button>
              {!uploaded ? (
                <button className="btn btn-primary" onClick={handleUpload} disabled={uploading}>
                  {uploading ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><Sparkles size={16} /></motion.div>Processing...</> : <><Upload size={16} /> Upload & Analyze</>}
                </button>
              ) : (
                <button className="btn btn-primary" onClick={() => navigate('/bias-detection')}><CheckCircle size={16} /> Proceed to Bias Detection <ArrowRight size={16} /></button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
