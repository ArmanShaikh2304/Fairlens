import { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info, X } from 'lucide-react';

const alertTypes = {
  warning: { icon: <AlertTriangle size={18} />, color: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
  danger: { icon: <AlertTriangle size={18} />, color: '#ef4444', border: 'rgba(239,68,68,0.3)' },
  success: { icon: <CheckCircle size={18} />, color: '#22c55e', border: 'rgba(34,197,94,0.3)' },
  info: { icon: <Info size={18} />, color: '#3b82f6', border: 'rgba(59,130,246,0.3)' },
};

// Global event system for toast notifications
let toastId = 0;
const listeners = new Set();

export function showToast(type, title, message) {
  const toast = { id: ++toastId, type, title, message };
  listeners.forEach(fn => fn(toast));
}

export default function ToastAlerts() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handler = (toast) => {
      setToasts(prev => [...prev, toast]);
      // Auto-dismiss after 5 seconds
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id));
      }, 5000);
    };
    listeners.add(handler);
    return () => listeners.delete(handler);
  }, []);

  const dismiss = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <div style={{ position: 'fixed', top: 80, right: 24, zIndex: 200, display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 380 }}>
      <AnimatePresence>
        {toasts.map(toast => {
          const type = alertTypes[toast.type] || alertTypes.info;
          return (
            <motion.div key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              style={{
                background: 'var(--bg-secondary)', backdropFilter: 'blur(16px)',
                border: `1px solid ${type.border}`, borderLeft: `4px solid ${type.color}`,
                borderRadius: 'var(--radius-md)', padding: '14px 16px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)', display: 'flex', gap: 12, alignItems: 'flex-start',
              }}>
              <div style={{ color: type.color, marginTop: 2 }}>{type.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.8rem', color: type.color, marginBottom: 2 }}>{toast.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{toast.message}</div>
              </div>
              <button onClick={() => dismiss(toast.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}>
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
