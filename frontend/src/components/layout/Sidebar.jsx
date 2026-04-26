import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Upload, Search, Shuffle, Brain, GitCompare,
  Shield, AlertTriangle, MessageSquare, FileText, PlayCircle,
  Activity, Settings, ChevronLeft, ChevronRight, Sparkles, LogOut,
  Users, BookOpen, TrendingUp, Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', section: 'main' },
  { path: '/upload', icon: Upload, label: 'Dataset Upload', section: 'data' },
  { path: '/bias-detection', icon: Search, label: 'Bias Detection', section: 'analysis' },
  { path: '/simulation', icon: Shuffle, label: 'Bias Simulation', section: 'analysis' },
  { path: '/explainable-ai', icon: Brain, label: 'Explainable AI', section: 'analysis' },
  { path: '/model-comparison', icon: GitCompare, label: 'Model Compare', section: 'analysis' },
  { path: '/perspective', icon: Users, label: 'Perspective Sim', section: 'experience' },
  { path: '/story', icon: BookOpen, label: 'Story Mode', section: 'experience' },
  { path: '/prediction', icon: TrendingUp, label: 'Bias Predict', section: 'experience' },
  { path: '/mitigation', icon: Shield, label: 'Mitigation', section: 'action' },
  { path: '/risk-score', icon: AlertTriangle, label: 'Risk Scoring', section: 'action' },
  { path: '/certificate', icon: Award, label: 'Certificate', section: 'impact' },
  { path: '/reports', icon: FileText, label: 'Reports', section: 'tools' },
  { path: '/scenarios', icon: PlayCircle, label: 'Scenario Mode', section: 'tools' },
  { path: '/monitoring', icon: Activity, label: 'Monitoring', section: 'tools' },
  { path: '/settings', icon: Settings, label: 'Settings', section: 'system' },
];

const sections = {
  main: null,
  data: 'Data',
  analysis: 'Analysis',
  experience: 'Experience',
  action: 'Actions',
  impact: 'Impact',
  tools: 'Tools',
  system: 'System',
};

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [hoveredItem, setHoveredItem] = useState(null);

  let lastSection = null;

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            style={{
              display: 'none',
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.4)',
              zIndex: 40,
            }}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className="sidebar glass-strong"
        initial={false}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible',
          borderRadius: 0,
          borderRight: '1px solid var(--border-color)',
          borderLeft: 'none',
          borderTop: 'none',
          borderBottom: 'none',
        }}
      >
        {/* Logo Area */}
        <div style={{
          padding: collapsed ? '20px 12px' : '20px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          borderBottom: '1px solid var(--border-color)',
          minHeight: 72,
        }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Sparkles size={22} color="white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                  FairLens
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                  AI Fairness Platform
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '12px 8px',
        }}>
          {navItems.map((item) => {
            const showSection = item.section !== lastSection && sections[item.section];
            lastSection = item.section;
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <div key={item.path}>
                {showSection && !collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                      padding: '16px 12px 6px',
                    }}
                  >
                    {showSection}
                  </motion.div>
                )}

                <NavLink
                  to={item.path}
                  onMouseEnter={() => setHoveredItem(item.path)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: collapsed ? '10px 0' : '10px 12px',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    borderRadius: 'var(--radius-md)',
                    textDecoration: 'none',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    background: isActive ? 'var(--accent-gradient-subtle)' : 'transparent',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.85rem',
                    transition: 'all 0.15s ease',
                    position: 'relative',
                    marginBottom: 2,
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '20%',
                        bottom: '20%',
                        width: 3,
                        borderRadius: 4,
                        background: 'var(--accent-gradient)',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon size={20} style={{ flexShrink: 0 }} />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Tooltip for collapsed state */}
                  {collapsed && hoveredItem === item.path && (
                    <motion.div
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      style={{
                        position: 'absolute',
                        left: 'calc(100% + 12px)',
                        padding: '6px 12px',
                        background: 'var(--bg-tertiary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        zIndex: 100,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      }}
                    >
                      {item.label}
                    </motion.div>
                  )}
                </NavLink>
              </div>
            );
          })}
        </nav>

        {/* User Area */}
        <div style={{
          padding: collapsed ? '12px' : '16px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-full)',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'white',
            flexShrink: 0,
          }}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ flex: 1, minWidth: 0 }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.name || 'Demo User'}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {user?.role || 'Admin'}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!collapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.1, color: 'var(--danger)' }}
                whileTap={{ scale: 0.9 }}
                onClick={logout}
                title="Sign Out"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  padding: 4,
                  display: 'flex',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                <LogOut size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={onToggle}
          className="btn-icon"
          style={{
            position: 'absolute',
            top: 24,
            right: -14,
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 60,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            color: 'var(--text-secondary)',
          }}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </motion.aside>

      <style>{`
        @media (max-width: 1024px) {
          .sidebar { display: none !important; }
          .sidebar-overlay { display: block !important; }
        }
      `}</style>
    </>
  );
}
