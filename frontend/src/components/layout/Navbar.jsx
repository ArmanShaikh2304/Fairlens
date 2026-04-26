import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Bell, Search, Menu, X, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useELI10 } from '../../context/ELI10Context';
import { useState, useRef, useEffect } from 'react';

const notifications = [
  { id: 1, type: 'danger', title: 'Bias Alert', message: 'Gender DI dropped below 0.75 threshold on Loan dataset', time: '2 min ago', read: false },
  { id: 2, type: 'warning', title: 'Data Drift', message: 'Input distribution shifted 15% from baseline', time: '15 min ago', read: false },
  { id: 3, type: 'success', title: 'Mitigation Complete', message: 'Re-weighting applied — fairness improved to 89%', time: '1 hr ago', read: true },
  { id: 4, type: 'info', title: 'New Dataset', message: 'Healthcare dataset uploaded successfully', time: '3 hrs ago', read: true },
  { id: 5, type: 'warning', title: 'Age Bias Detected', message: 'Statistical parity difference exceeded 0.15 for age group', time: '5 hrs ago', read: true },
];

const typeStyles = {
  danger: { color: '#ef4444', icon: <AlertTriangle size={14} /> },
  warning: { color: '#f59e0b', icon: <AlertTriangle size={14} /> },
  success: { color: '#22c55e', icon: <CheckCircle size={14} /> },
  info: { color: '#3b82f6', icon: <Info size={14} /> },
};

export default function Navbar({ onMenuToggle }) {
  const { theme, toggleTheme } = useTheme();
  const { isELI10, toggleELI10 } = useELI10();
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState(notifications);
  const notifRef = useRef(null);

  const unreadCount = notifs.filter(n => !n.read).length;

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass"
      style={{
        position: 'fixed', top: 12, right: 24,
        left: 'calc(var(--sidebar-width) + 24px)', height: 56, zIndex: 30,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', borderRadius: 'var(--radius-lg)',
      }}
    >
      {/* Mobile Menu */}
      <button onClick={onMenuToggle} className="btn btn-ghost btn-icon" style={{ display: 'none' }} id="mobile-menu-btn">
        <Menu size={20} />
      </button>

      {/* Search Bar */}
      <motion.div animate={{ width: searchFocused ? 320 : 240 }} transition={{ duration: 0.2 }} style={{ position: 'relative' }}>
        <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input type="text" placeholder="Search modules..." className="input"
          onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
          style={{ width: '100%', paddingLeft: 36, height: 38, fontSize: '0.8rem' }} />
      </motion.div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* ELI10 Toggle */}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleELI10}
          className="btn btn-ghost" title={isELI10 ? 'Switch to Expert Mode' : "Explain Like I'm 10"}
          style={{
            position: 'relative', display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700,
            background: isELI10 ? 'var(--accent-gradient-subtle)' : 'transparent',
            color: isELI10 ? 'var(--accent-primary)' : 'var(--text-muted)',
            border: isELI10 ? '1px solid var(--accent-primary)' : '1px solid transparent',
          }}>
          <span style={{ fontSize: '1rem' }}>🧒</span>
          <span>{isELI10 ? 'Simple Mode ON' : 'ELI10'}</span>
        </motion.button>

        {/* Notifications with Dropdown */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="btn btn-ghost btn-icon" style={{ position: 'relative' }}
            onClick={() => setNotifOpen(!notifOpen)}>
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4,
                minWidth: 16, height: 16, borderRadius: '50%',
                background: 'var(--danger)', border: '2px solid var(--bg-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.6rem', fontWeight: 800, color: 'white',
              }}>{unreadCount}</span>
            )}
          </motion.button>

          {/* Dropdown */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  width: 360, maxHeight: 440, borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.18)', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                }}>
                {/* Header */}
                <div style={{
                  padding: '14px 16px', borderBottom: '1px solid var(--border-color)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                    Notifications {unreadCount > 0 && <span style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', fontWeight: 600 }}>({unreadCount} new)</span>}
                  </div>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} style={{
                      background: 'none', border: 'none', color: 'var(--accent-primary)',
                      fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-primary)',
                    }}>Mark all read</button>
                  )}
                </div>

                {/* Notification List */}
                <div style={{ flex: 1, overflowY: 'auto', maxHeight: 360 }}>
                  {notifs.map((n) => {
                    const s = typeStyles[n.type] || typeStyles.info;
                    return (
                      <motion.div key={n.id} whileHover={{ background: 'var(--bg-tertiary)' }}
                        onClick={() => markRead(n.id)}
                        style={{
                          padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'flex-start',
                          cursor: 'pointer', borderBottom: '1px solid var(--border-color)',
                          background: n.read ? 'transparent' : 'var(--accent-gradient-subtle)',
                        }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                          background: `${s.color}15`, display: 'flex', alignItems: 'center',
                          justifyContent: 'center', color: s.color, marginTop: 2,
                        }}>{s.icon}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: n.read ? 600 : 800, fontSize: '0.8rem' }}>{n.title}</span>
                            {!n.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-primary)', flexShrink: 0 }} />}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginTop: 2 }}>{n.message}</div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggle */}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={toggleTheme} className="btn btn-ghost btn-icon"
          style={{ position: 'relative', overflow: 'hidden' }} aria-label="Toggle theme">
          <motion.div initial={false} animate={{ rotate: theme === 'dark' ? 0 : 180, scale: theme === 'dark' ? 1 : 0 }}
            transition={{ duration: 0.3 }} style={{ position: 'absolute' }}><Moon size={18} /></motion.div>
          <motion.div initial={false} animate={{ rotate: theme === 'light' ? 0 : -180, scale: theme === 'light' ? 1 : 0 }}
            transition={{ duration: 0.3 }} style={{ position: 'absolute' }}><Sun size={18} /></motion.div>
        </motion.button>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          header.glass { left: 16px !important; right: 16px !important; top: 8px !important; }
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.header>
  );
}
