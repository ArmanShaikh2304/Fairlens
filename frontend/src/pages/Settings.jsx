import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, User, Shield, Bell, Palette, Save } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [tab, setTab] = useState('profile');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>Settings</h1><p>Manage your account, preferences, and access controls</p></div>

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 220, flexShrink: 0 }}>
          {[{ k: 'profile', l: 'Profile', i: <User size={18} /> }, { k: 'appearance', l: 'Appearance', i: <Palette size={18} /> }, { k: 'notifications', l: 'Notifications', i: <Bell size={18} /> }, { k: 'access', l: 'Access Control', i: <Shield size={18} /> }].map(t => (
            <button key={t.k} onClick={() => setTab(t.k)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: 'none', background: tab === t.k ? 'var(--accent-gradient-subtle)' : 'transparent', color: tab === t.k ? 'var(--accent-primary)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', fontFamily: 'var(--font-primary)', marginBottom: 4 }}>
              {t.i}{t.l}
            </button>
          ))}
        </div>

        <div className="card" style={{ flex: 1 }}>
          {tab === 'profile' && (
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Profile Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="input-group"><label>Name</label><input className="input" defaultValue={user?.name || 'Demo User'} /></div>
                <div className="input-group"><label>Email</label><input className="input" defaultValue={user?.email || 'demo@fairlens.ai'} /></div>
                <div className="input-group"><label>Organization</label><input className="input" defaultValue="FairLens Corp" /></div>
                <div className="input-group"><label>Role</label>
                  <select className="input"><option>Admin</option><option>Organization</option><option>User</option></select>
                </div>
                <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}
          {tab === 'appearance' && (
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Appearance</h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div><div style={{ fontWeight: 600 }}>Theme Mode</div><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Switch between light and dark mode</div></div>
                <button className="btn btn-secondary" onClick={toggleTheme}>{theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}</button>
              </div>
            </div>
          )}
          {tab === 'notifications' && (
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Notification Preferences</h3>
              {['Bias alerts', 'Report generation', 'Model monitoring', 'Weekly digest'].map((n, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ fontWeight: 500 }}>{n}</span>
                  <input type="checkbox" defaultChecked={i < 3} />
                </div>
              ))}
            </div>
          )}
          {tab === 'access' && (
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Role-Based Access Control</h3>
              <table className="data-table">
                <thead><tr><th>Role</th><th>Upload</th><th>Analyze</th><th>Mitigate</th><th>Admin</th></tr></thead>
                <tbody>
                  {[{ r: 'Admin', u: true, a: true, m: true, ad: true }, { r: 'Organization', u: true, a: true, m: true, ad: false }, { r: 'User', u: true, a: true, m: false, ad: false }].map((row, i) => (
                    <tr key={i}>
                      <td><strong>{row.r}</strong></td>
                      <td>{row.u ? '✅' : '❌'}</td><td>{row.a ? '✅' : '❌'}</td><td>{row.m ? '✅' : '❌'}</td><td>{row.ad ? '✅' : '❌'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
