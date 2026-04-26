import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const initialMessages = [
  { role: 'assistant', content: "👋 Hello! I'm FairLens AI, your bias detection assistant. I can help you understand bias metrics, explain model decisions, and suggest mitigation strategies.\n\nTry asking me:\n• \"What is disparate impact?\"\n• \"How can I reduce gender bias in my model?\"\n• \"Explain the risk score of my dataset\"" },
];

const responses = {
  'disparate impact': "**Disparate Impact** measures whether a model's outcomes disproportionately affect certain groups.\n\n📊 **Formula:** DI = P(Y=1 | unprivileged) / P(Y=1 | privileged)\n\n✅ **Fair threshold:** DI ≥ 0.8 (80% rule)\n\nFor example, if 80% of male applicants are approved but only 60% of female applicants, the DI = 0.6/0.8 = 0.75, which is **below the fair threshold** and indicates potential bias.",
  'gender bias': "To reduce **gender bias** in your model, consider these strategies:\n\n1. **Re-weighting** ⚖️ — Adjust sample weights to equalize outcomes across genders\n2. **Feature removal** 🗑️ — Remove gender as a direct input feature\n3. **Post-processing** 🔧 — Apply fairness constraints after prediction\n4. **Adversarial debiasing** 🤖 — Train a model that explicitly minimizes gender-based discrimination\n\n💡 **Recommended:** Start with re-weighting as it often provides the best accuracy-fairness balance.",
  'risk score': "Your dataset's **Ethical Risk Score** is calculated using a weighted combination of:\n\n| Metric | Weight | Score |\n|--------|--------|-------|\n| Disparate Impact | 35% | 65/100 |\n| Statistical Parity | 25% | 72/100 |\n| Equal Opportunity | 20% | 58/100 |\n| Data Balance | 10% | 80/100 |\n| Feature Sensitivity | 10% | 45/100 |\n\n🔴 **Overall Score: 68 (Medium Risk)**\n\nKey concern: Equal Opportunity and Feature Sensitivity scores are low, suggesting the model treats different groups unequally in terms of true positive rates.",
  'default': "That's a great question! Here's what I can help with:\n\n• **Bias Metrics** — Understanding disparate impact, statistical parity, and equal opportunity\n• **Mitigation Strategies** — Re-weighting, resampling, and feature removal\n• **Model Explanations** — SHAP and LIME interpretability\n• **Risk Assessment** — Understanding your ethical risk score\n\nCould you be more specific about what aspect of AI fairness you'd like to explore?",
};

function getResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('disparate') || lower.includes('impact')) return responses['disparate impact'];
  if (lower.includes('gender') || lower.includes('bias') || lower.includes('reduce')) return responses['gender bias'];
  if (lower.includes('risk') || lower.includes('score')) return responses['risk score'];
  return responses['default'];
}

export default function AIChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: getResponse(userMsg) }]);
      setTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header"><h1>AI Chat Assistant</h1><p>Ask questions about bias insights and get AI-powered suggestions</p></div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="chat-container">
          <div className="chat-messages">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                  className={`chat-bubble ${msg.role}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                    <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>{msg.role === 'assistant' ? 'FairLens AI' : 'You'}</span>
                  </div>
                  <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.88rem', lineHeight: 1.6 }}>{msg.content}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="chat-bubble assistant">
                <div style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2].map(i => (
                    <motion.span key={i} animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-primary)' }} />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input-area">
            <input className="input" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about bias metrics, mitigation strategies..." />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-primary" onClick={handleSend}>
              <Send size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
