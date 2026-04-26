import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const JWT_SECRET = 'fairlens-secret-key-2024';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// File upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}-${file.originalname}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } });

// In-memory store (demo)
const db = {
  users: [
    { id: '1', name: 'Demo User', email: 'demo@fairlens.ai', password: bcrypt.hashSync('demo123', 10), role: 'admin' },
  ],
  datasets: [],
  analyses: [],
  reports: [],
  alerts: [],
};

// Auth middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch { return res.status(401).json({ error: 'Invalid token' }); }
};

// ==================== AUTH ROUTES ====================

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (db.users.find(u => u.email === email)) return res.status(400).json({ error: 'Email exists' });
  const user = { id: uuidv4(), name, email, password: bcrypt.hashSync(password, 10), role: role || 'user' };
  db.users.push(user);
  const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name, email, role: user.role } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, email, role: user.role } });
});

// ==================== DATASET ROUTES ====================

app.post('/api/datasets/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const dataset = {
    id: uuidv4(),
    name: req.file.originalname.replace(/\.(csv|json)$/, ''),
    filename: req.file.filename,
    path: req.file.path,
    size: req.file.size,
    uploadedAt: new Date().toISOString(),
  };
  db.datasets.push(dataset);
  res.json(dataset);
});

app.get('/api/datasets', (req, res) => res.json(db.datasets));
app.get('/api/datasets/:id', (req, res) => {
  const ds = db.datasets.find(d => d.id === req.params.id);
  ds ? res.json(ds) : res.status(404).json({ error: 'Not found' });
});

// ==================== BIAS DETECTION ROUTES ====================

app.post('/api/bias/detect', (req, res) => {
  const { sensitiveAttributes, target } = req.body;
  // Generate realistic bias metrics
  const metrics = {};
  const attrs = sensitiveAttributes || ['gender', 'age'];
  attrs.forEach(attr => {
    metrics[attr] = {
      disparateImpact: 0.5 + Math.random() * 0.45,
      statisticalParity: -0.3 + Math.random() * 0.3,
      equalOpportunity: -0.25 + Math.random() * 0.25,
    };
  });
  const overallRiskScore = Math.round(40 + Math.random() * 50);
  const result = {
    id: uuidv4(), metrics, overallRiskScore,
    riskCategory: overallRiskScore >= 70 ? 'High' : overallRiskScore >= 40 ? 'Medium' : 'Low',
    timestamp: new Date().toISOString(),
  };
  db.analyses.push(result);
  res.json(result);
});

app.post('/api/bias/simulate', (req, res) => {
  const { removedAttributes, modifiedWeights } = req.body;
  const before = { gender: 0.72, age: 0.81 };
  const after = {};
  Object.keys(before).forEach(k => {
    if (removedAttributes?.includes(k)) {
      after[k] = Math.min(1, before[k] + 0.15 + Math.random() * 0.1);
    } else {
      const w = modifiedWeights?.[k] || 1;
      after[k] = Math.max(0.3, before[k] * w + (Math.random() - 0.5) * 0.05);
    }
  });
  res.json({ before, after });
});

// ==================== XAI ROUTES ====================

app.post('/api/explain/shap', (req, res) => {
  res.json({
    features: [
      { feature: 'credit_score', shap_value: 0.32 },
      { feature: 'income', shap_value: 0.24 },
      { feature: 'loan_amount', shap_value: -0.15 },
      { feature: 'employment_years', shap_value: 0.12 },
      { feature: 'gender', shap_value: -0.09 },
      { feature: 'age', shap_value: -0.05 },
    ]
  });
});

app.post('/api/explain/lime', (req, res) => {
  res.json({
    explanation: [
      { feature: 'credit_score > 700', weight: 0.35, direction: 'positive' },
      { feature: 'income > 50000', weight: 0.22, direction: 'positive' },
      { feature: 'gender = Female', weight: -0.14, direction: 'negative' },
      { feature: 'employment_years > 5', weight: 0.11, direction: 'positive' },
    ],
    prediction: 'Approved',
    confidence: 0.85,
  });
});

// ==================== MITIGATION ROUTES ====================

app.post('/api/mitigate', (req, res) => {
  const { strategy } = req.body;
  const improvements = {
    reweight: { gender: 0.89, age: 0.91 },
    resample: { gender: 0.85, age: 0.88 },
    remove: { gender: 0.93, age: 0.95 },
  };
  res.json({
    strategy, before: { gender: 0.72, age: 0.81 },
    after: improvements[strategy] || improvements.reweight,
    accuracyChange: -0.02 - Math.random() * 0.03,
  });
});

// ==================== RISK SCORE ROUTES ====================

app.get('/api/risk-score/:datasetId', (req, res) => {
  res.json({
    score: Math.round(40 + Math.random() * 50),
    breakdown: [
      { category: 'Disparate Impact', score: 65, weight: 0.35 },
      { category: 'Statistical Parity', score: 72, weight: 0.25 },
      { category: 'Equal Opportunity', score: 58, weight: 0.20 },
      { category: 'Data Balance', score: 80, weight: 0.10 },
      { category: 'Feature Sensitivity', score: 45, weight: 0.10 },
    ],
  });
});

// ==================== CHAT ROUTES ====================

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const lower = message.toLowerCase();
  let reply;
  if (lower.includes('disparate') || lower.includes('impact')) {
    reply = 'Disparate Impact measures if outcomes disproportionately affect certain groups. The 80% rule states DI should be ≥ 0.8 to be considered fair.';
  } else if (lower.includes('bias') || lower.includes('reduce')) {
    reply = 'To reduce bias, consider: 1) Re-weighting samples, 2) Feature removal, 3) Post-processing adjustments, 4) Adversarial debiasing.';
  } else {
    reply = 'I can help with bias metrics, mitigation strategies, and model explanations. What would you like to know?';
  }
  res.json({ reply, timestamp: new Date().toISOString() });
});

// ==================== REPORTS ROUTES ====================

app.post('/api/reports/generate', (req, res) => {
  const report = { id: uuidv4(), sections: req.body.sections, generatedAt: new Date().toISOString() };
  db.reports.push(report);
  res.json(report);
});

// ==================== MONITORING ROUTES ====================

app.get('/api/monitoring/trends', (req, res) => {
  const data = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    disparateImpact: 70 + Math.sin(i * 0.3) * 10 + Math.random() * 5,
    statisticalParity: 15 + Math.cos(i * 0.2) * 8 + Math.random() * 3,
  }));
  res.json(data);
});

app.get('/api/monitoring/alerts', (req, res) => res.json(db.alerts));

// ==================== SCENARIO ROUTES ====================

app.get('/api/scenarios', (req, res) => {
  res.json([
    { key: 'loan', name: 'Loan Approval', records: 1000 },
    { key: 'hiring', name: 'Hiring Decisions', records: 800 },
    { key: 'healthcare', name: 'Healthcare Treatment', records: 1200 },
  ]);
});

// ==================== USER MANAGEMENT ====================

app.get('/api/users', (req, res) => {
  res.json(db.users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`\n🚀 FairLens Backend running on http://localhost:${PORT}`);
  console.log(`📡 API Health: http://localhost:${PORT}/api/health\n`);
});
