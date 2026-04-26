import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';

const initialMessages = [
  { role: 'assistant', content: "👋 Hi! I'm FairLens AI. Ask me about bias metrics, mitigation strategies, or model fairness!\n\nTry:\n• \"What is disparate impact?\"\n• \"How to reduce gender bias?\"\n• \"Explain the risk score\"" },
];

const responses = {
  'disparate impact': "**Disparate Impact** measures whether outcomes disproportionately affect certain groups.\n\n📊 **Formula:** DI = P(Y=1 | unprivileged) / P(Y=1 | privileged)\n\n✅ **Fair threshold:** DI ≥ 0.8 (80% rule)\n\nExample: If 80% of males are approved but only 60% of females, DI = 0.75 — **below threshold**, indicating bias.",
  'gender bias': "To reduce **gender bias**:\n\n1. **Re-weighting** ⚖️ — Equalize sample weights\n2. **Feature removal** 🗑️ — Drop gender as input\n3. **Post-processing** 🔧 — Apply fairness constraints\n4. **Adversarial debiasing** 🤖 — Minimize discrimination\n\n💡 Start with re-weighting for best accuracy-fairness balance.",
  'risk score': "**Ethical Risk Score** breakdown:\n\n| Metric | Weight | Score |\n|--------|--------|-------|\n| Disparate Impact | 35% | 65 |\n| Statistical Parity | 25% | 72 |\n| Equal Opportunity | 20% | 58 |\n| Data Balance | 10% | 80 |\n\n🔴 **Overall: 68 (Medium Risk)**\nEqual Opportunity is low — the model treats groups unequally.",
  'default': "I can help with:\n\n• **Bias Metrics** — Disparate impact, statistical parity\n• **Mitigation** — Re-weighting, resampling, feature removal\n• **Explanations** — SHAP, LIME interpretability\n• **Risk Assessment** — Ethical risk scoring\n\nWhat would you like to know?",
};

function getResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('disparate') || lower.includes('impact')) return responses['disparate impact'];
  if (lower.includes('gender') || lower.includes('bias') || lower.includes('reduce')) return responses['gender bias'];
  if (lower.includes('risk') || lower.includes('score')) return responses['risk score'];
  return responses['default'];
}

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: getResponse(userMsg) }]);
      setTyping(false);
    }, 800 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(true)}
            style={{
              position: 'fixed', bottom: 28, right: 28, zIndex: 1000,
              width: 60, height: 60, borderRadius: '50%',
              background: 'var(--accent-gradient)', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
              color: 'white',
            }}>
            <MessageCircle size={26} />
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: '2px solid var(--accent-primary)',
              }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              position: 'fixed', bottom: 28, right: 28, zIndex: 1000,
              width: 380, height: 520, borderRadius: 'var(--radius-xl)',
              background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              display: 'flex', flexDirection: 'column', overflow: 'hidden',
            }}>
            {/* Header */}
            <div style={{
              background: 'var(--accent-gradient)', padding: '16px 20px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              color: 'white',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Bot size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>FairLens AI</div>
                  <div style={{ fontSize: '0.68rem', opacity: 0.8 }}>Bias detection assistant</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => setOpen(false)} style={{
                  background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
                  width: 30, height: 30, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', cursor: 'pointer', color: 'white',
                }}>
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1, overflowY: 'auto', padding: '16px 14px',
              display: 'flex', flexDirection: 'column', gap: 10,
            }}>
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    maxWidth: '85%',
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    padding: '10px 14px', borderRadius: 14,
                    background: msg.role === 'user' ? 'var(--accent-gradient)' : 'var(--bg-tertiary)',
                    color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                    fontSize: '0.82rem', lineHeight: 1.55, whiteSpace: 'pre-wrap',
                    borderBottomRightRadius: msg.role === 'user' ? 4 : 14,
                    borderBottomLeftRadius: msg.role === 'assistant' ? 4 : 14,
                  }}>
                  {msg.role === 'assistant' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4, fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                      <Bot size={12} /> FairLens AI
                    </div>
                  )}
                  {msg.content}
                </motion.div>
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ alignSelf: 'flex-start', padding: '12px 16px', borderRadius: 14, background: 'var(--bg-tertiary)', borderBottomLeftRadius: 4 }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[0, 1, 2].map(i => (
                      <motion.span key={i} animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.12 }}
                        style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-primary)' }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick replies */}
            <div style={{ padding: '0 14px 8px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['What is disparate impact?', 'Reduce gender bias', 'Risk score'].map((q, i) => (
                <button key={i} onClick={() => { setInput(q); }}
                  style={{
                    padding: '4px 10px', borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-color)', background: 'var(--bg-primary)',
                    fontSize: '0.68rem', cursor: 'pointer', color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-primary)',
                  }}>
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{
              padding: '10px 14px', borderTop: '1px solid var(--border-color)',
              display: 'flex', gap: 8, alignItems: 'center',
            }}>
              <input
                value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask about bias, fairness..."
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)', background: 'var(--bg-primary)',
                  fontSize: '0.82rem', outline: 'none', color: 'var(--text-primary)',
                  fontFamily: 'var(--font-primary)',
                }}
              />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={send}
                style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'var(--accent-gradient)', border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'white', flexShrink: 0,
                }}>
                <Send size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
