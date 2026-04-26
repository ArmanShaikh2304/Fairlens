import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, X, Sparkles, Upload, Search, Shield, BarChart3, MessageSquare } from 'lucide-react';

const steps = [
  { title: 'Welcome to FairLens! 👋', desc: 'Your AI fairness auditing platform. Let us show you around!', icon: <Sparkles size={32} />, target: null },
  { title: 'Upload Your Data 📤', desc: 'Start by uploading a CSV or JSON dataset. We\'ll auto-detect sensitive attributes like gender, age, and race.', icon: <Upload size={32} />, target: 'Dataset Upload' },
  { title: 'Detect Bias 🔍', desc: 'Run a bias scan to measure Disparate Impact, Statistical Parity, and Equal Opportunity across your data.', icon: <Search size={32} />, target: 'Bias Detection' },
  { title: 'Fix It! 🛡️', desc: 'Apply one-click mitigation strategies like re-weighting or resampling to make your model fairer.', icon: <Shield size={32} />, target: 'Mitigation' },
  { title: 'Try Story Mode 🎮', desc: 'Experience bias firsthand with our interactive guided walkthrough — perfect for understanding the impact!', icon: <BarChart3 size={32} />, target: 'Story Mode' },
  { title: 'You\'re All Set! 🎉', desc: 'Explore the dashboard, chat with our AI assistant, or generate compliance reports. Happy auditing!', icon: <MessageSquare size={32} />, target: null },
];

export default function Onboarding() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem('fairlens-onboarding-seen');
    if (!seen) { setTimeout(() => setShow(true), 1500); }
  }, []);

  const finish = () => { setShow(false); localStorage.setItem('fairlens-onboarding-seen', 'true'); };
  const next = () => step < steps.length - 1 ? setStep(step + 1) : finish();
  const prev = () => step > 0 && setStep(step - 1);
  const s = steps[step];

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-xl)', padding: 40, maxWidth: 480, width: '90%', textAlign: 'center', position: 'relative', border: '1px solid var(--glass-border)', boxShadow: '0 24px 48px rgba(0,0,0,0.3)' }}>
          <button onClick={finish} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
              <div style={{ width: 72, height: 72, borderRadius: 'var(--radius-lg)', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white' }}>{s.icon}</div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 10 }}>{s.title}</h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 28 }}>{s.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 24 }}>
            {steps.map((_, i) => (
              <motion.div key={i} animate={{ scale: i === step ? 1.3 : 1, background: i === step ? 'var(--accent-primary)' : 'var(--border-color)' }}
                style={{ width: 8, height: 8, borderRadius: '50%' }} />
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            {step > 0 && <button className="btn btn-secondary" onClick={prev}><ChevronLeft size={16} /> Back</button>}
            <button className="btn btn-primary" onClick={next}>
              {step === steps.length - 1 ? 'Get Started!' : 'Next'} {step < steps.length - 1 && <ChevronRight size={16} />}
            </button>
            {step < steps.length - 1 && <button className="btn btn-ghost" onClick={finish} style={{ fontSize: '0.8rem' }}>Skip</button>}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
