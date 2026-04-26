import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowRight, Shield, Brain, BarChart3, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const features = [
  { icon: <Shield size={22} />, title: 'Bias Detection', desc: 'Detect bias across multiple sensitive attributes' },
  { icon: <Brain size={22} />, title: 'Explainable AI', desc: 'SHAP & LIME powered model explanations' },
  { icon: <BarChart3 size={22} />, title: 'Real-time Metrics', desc: 'Disparate Impact, Statistical Parity, and more' },
];

export default function Login() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all required fields');
      return;
    }
    if (isSignup && !form.name) {
      setError('Please enter your name');
      return;
    }
    if (form.password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login({
        name: form.name || form.email.split('@')[0],
        email: form.email,
        role: form.role,
        avatar: null,
      });
      setLoading(false);
    }, 1200);
  };

  const handleDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      login({ name: 'Demo User', email: 'demo@fairlens.ai', role: 'admin', avatar: null });
      setLoading(false);
    }, 800);
  };

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg-primary)',
    }}>
      {/* Animated background orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '10%', left: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, -20, 30, 0], y: [0, 20, -30, 0], scale: [1, 0.95, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', bottom: '10%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, 25, -15, 0], y: [0, -20, 25, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '50%', right: '30%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.1), transparent 70%)' }}
        />
      </div>

      {/* Left Panel — Branding */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '64px',
          position: 'relative',
          zIndex: 1,
        }}
        className="login-left-panel"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}
        >
          <div style={{
            width: 52, height: 52, borderRadius: 'var(--radius-lg)',
            background: 'var(--accent-gradient)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
          }}>
            <Sparkles size={28} color="white" />
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, letterSpacing: '-0.03em' }}>FairLens</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>AI Fairness Platform</div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.15, letterSpacing: '-0.03em',
            marginBottom: 16, maxWidth: 480,
          }}
        >
          <span>Ensure </span>
          <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Fairness
          </span>
          <span> in Every AI Decision</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 440, marginBottom: 40 }}
        >
          Detect, analyze, and mitigate bias in automated decision-making systems with our comprehensive AI auditing platform.
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--glass-border)',
                maxWidth: 380,
              }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: 'var(--radius-md)',
                background: 'var(--accent-gradient-subtle)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent-primary)', flexShrink: 0,
              }}>
                {f.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{f.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{f.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right Panel — Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{
          width: 480, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '40px', position: 'relative', zIndex: 1,
        }}
        className="login-right-panel"
      >
        <div style={{ width: '100%', maxWidth: 380 }}>
          {/* Theme toggle */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="btn btn-ghost btn-icon"
              style={{ borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </motion.button>
          </div>

          {/* Form Card */}
          <motion.div
            className="glass-strong"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ padding: 32, borderRadius: 'var(--radius-xl)' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isSignup ? 'signup' : 'login'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 4 }}>
                  {isSignup ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                  {isSignup ? 'Sign up to start auditing AI fairness' : 'Sign in to your FairLens account'}
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Name (signup only) */}
                  <AnimatePresence>
                    {isSignup && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ position: 'relative' }}>
                          <User size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                          <input className="input" placeholder="Full Name" value={form.name}
                            onChange={(e) => update('name', e.target.value)}
                            style={{ width: '100%', paddingLeft: 40, height: 46 }} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Email */}
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className="input" type="email" placeholder="Email address" value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      style={{ width: '100%', paddingLeft: 40, height: 46 }} />
                  </div>

                  {/* Password */}
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className="input" type={showPassword ? 'text' : 'password'} placeholder="Password" value={form.password}
                      onChange={(e) => update('password', e.target.value)}
                      style={{ width: '100%', paddingLeft: 40, paddingRight: 40, height: 46 }} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}>
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {/* Role (signup only) */}
                  <AnimatePresence>
                    {isSignup && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                        <select className="input" value={form.role} onChange={(e) => update('role', e.target.value)} style={{ width: '100%', height: 46 }}>
                          <option value="user">User</option>
                          <option value="organization">Organization</option>
                          <option value="admin">Admin</option>
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Error */}
                  <AnimatePresence>
                    {error && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        style={{ padding: '10px 14px', background: 'var(--danger-bg)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600 }}>
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(99,102,241,0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" className="btn btn-primary btn-lg"
                    disabled={loading}
                    style={{ width: '100%', justifyContent: 'center', height: 48, fontSize: '0.95rem' }}
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                        <Sparkles size={18} />
                      </motion.div>
                    ) : (
                      <>
                        {isSignup ? 'Create Account' : 'Sign In'}
                        <ArrowRight size={18} />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                  <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>or</span>
                  <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                </div>

                {/* Demo Login */}
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={handleDemoLogin}
                  className="btn btn-secondary"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', height: 46, fontSize: '0.9rem' }}
                >
                  <Sparkles size={16} color="var(--accent-primary)" />
                  Quick Demo Access
                  <ChevronRight size={16} />
                </motion.button>

                {/* Toggle signup/login */}
                <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button onClick={() => { setIsSignup(!isSignup); setError(''); }}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-primary)', fontSize: '0.85rem' }}>
                    {isSignup ? 'Sign In' : 'Sign Up'}
                  </button>
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Footer */}
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            © 2024 FairLens. Ensuring fairness in every AI decision.
          </p>
        </div>
      </motion.div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 900px) {
          .login-left-panel { display: none !important; }
          .login-right-panel { width: 100% !important; }
        }
      `}</style>
    </div>
  );
}
