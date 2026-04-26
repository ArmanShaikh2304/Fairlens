import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Play, CheckCircle, AlertTriangle, Shield, Sparkles, RotateCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import VoiceButton from '../components/common/VoiceButton';
import { useELI10 } from '../context/ELI10Context';

const steps = [
  { title:"Let's Simulate Hiring",subtitle:'Step 1: The Setup',emoji:'💼',desc:"Imagine you're a tech company hiring engineers. You have 100 applicants — 60 male, 40 female. Let's see what happens when an AI makes the decisions.",color:'#6366f1'},
  { title:'The AI Makes Decisions',subtitle:'Step 2: Biased Outcomes',emoji:'🤖',desc:"The AI reviewed all 100 candidates. But something isn't right... Look at the results below.",color:'#ef4444',
    data:[{group:'Male',selected:42,total:60,rate:70},{group:'Female',selected:16,total:40,rate:40}]},
  { title:'Understanding the Bias',subtitle:'Step 3: What Went Wrong?',emoji:'🔍',desc:"The AI selected 70% of male candidates but only 40% of female candidates. That's a Disparate Impact ratio of 0.57 — well below the fair threshold of 0.80.",color:'#f59e0b',
    metrics:{di:'0.57',threshold:'0.80',gap:'30%'}},
  { title:'Fixing the Bias',subtitle:"Step 4: Let's Make It Fair",emoji:'🛠️',desc:"We'll apply re-weighting — giving underrepresented groups more influence in the model's training. Watch the fairness transform!",color:'#a855f7'},
  { title:'Fair Results! 🎉',subtitle:'Step 5: The Outcome',emoji:'✅',desc:"After mitigation, the AI now selects candidates more fairly. The Disparate Impact improved from 0.57 to 0.88!",color:'#22c55e',
    data:[{group:'Male',selected:38,total:60,rate:63},{group:'Female',selected:22,total:40,rate:55}]},
];

export default function InteractiveStory(){
  const {isELI10}=useELI10();
  const [step,setStep]=useState(0);
  const [fixing,setFixing]=useState(false);
  const s=steps[step];
  const next=()=>{
    if(step===3){setFixing(true);setTimeout(()=>{setFixing(false);setStep(4);},2500);return;}
    if(step<4)setStep(step+1);
  };
  const prev=()=>step>0&&setStep(step-1);
  const reset=()=>setStep(0);

  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="page-header">
        <div><h1>🎮 Interactive Story Mode</h1><p>{isELI10?"Walk through a story about AI fairness!":"Guided walkthrough: experience bias detection and mitigation"}</p></div>
        <VoiceButton text={s.desc}/>
      </div>

      {/* Progress */}
      <div style={{display:'flex',gap:4,marginBottom:24}}>
        {steps.map((_,i)=>(
          <div key={i} style={{flex:1,height:6,borderRadius:'var(--radius-full)',background:i<=step?steps[i].color:'var(--border-color)',transition:'all 0.5s ease'}}/>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:0.3}} className="card" style={{minHeight:420}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
            <span style={{fontSize:'0.72rem',fontWeight:700,color:s.color,textTransform:'uppercase',letterSpacing:'0.05em'}}>{s.subtitle}</span>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:16}}>
            <span style={{fontSize:'2.5rem'}}>{s.emoji}</span>
            <h2 style={{fontSize:'1.5rem',fontWeight:800}}>{s.title}</h2>
          </div>
          <p style={{fontSize:'1rem',color:'var(--text-secondary)',lineHeight:1.7,marginBottom:24,maxWidth:700}}>{isELI10&&step===2?"The AI picked way more boys than girls. If 70 out of 100 boys got picked but only 40 out of 100 girls did, that's unfair! We need to fix this.":s.desc}</p>

          {/* Step-specific content */}
          {(step===1||step===4)&&s.data&&(
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}}>
              <div className="chart-container" style={{height:220}}>
                <ResponsiveContainer>
                  <BarChart data={s.data} barSize={60}>
                    <XAxis dataKey="group" axisLine={false} tickLine={false}/>
                    <YAxis axisLine={false} tickLine={false} domain={[0,100]} label={{value:'Selection Rate %',angle:-90,position:'insideLeft',style:{fontSize:12}}}/>
                    <Bar dataKey="rate" radius={[8,8,0,0]}>
                      {s.data.map((e,i)=><Cell key={i} fill={step===1?(i===0?'#6366f1':'#ef4444'):(i===0?'#6366f1':'#22c55e')}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{display:'flex',gap:12,marginTop:12}}>
                {s.data.map((d,i)=>(
                  <div key={i} style={{flex:1,padding:12,borderRadius:'var(--radius-md)',background:'var(--bg-tertiary)',textAlign:'center'}}>
                    <div style={{fontSize:'1.5rem',fontWeight:800,color:step===1&&i===1?'#ef4444':'var(--text-primary)'}}>{d.selected}/{d.total}</div>
                    <div style={{fontSize:'0.78rem',color:'var(--text-muted)'}}>{d.group} selected ({d.rate}%)</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step===2&&s.metrics&&(
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} style={{display:'flex',gap:12}}>
              <div style={{flex:1,padding:20,borderRadius:'var(--radius-lg)',background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',textAlign:'center'}}>
                <div style={{fontSize:'2rem',fontWeight:900,color:'#ef4444'}}>{s.metrics.di}</div>
                <div style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Disparate Impact</div>
                <div style={{fontSize:'0.7rem',color:'#ef4444',fontWeight:600,marginTop:4}}>❌ Below threshold</div>
              </div>
              <div style={{flex:1,padding:20,borderRadius:'var(--radius-lg)',background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.2)',textAlign:'center'}}>
                <div style={{fontSize:'2rem',fontWeight:900,color:'#22c55e'}}>{s.metrics.threshold}</div>
                <div style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Fair Threshold</div>
                <div style={{fontSize:'0.7rem',color:'#22c55e',fontWeight:600,marginTop:4}}>✅ Target</div>
              </div>
              <div style={{flex:1,padding:20,borderRadius:'var(--radius-lg)',background:'rgba(245,158,11,0.08)',border:'1px solid rgba(245,158,11,0.2)',textAlign:'center'}}>
                <div style={{fontSize:'2rem',fontWeight:900,color:'#f59e0b'}}>{s.metrics.gap}</div>
                <div style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Selection Gap</div>
                <div style={{fontSize:'0.7rem',color:'#f59e0b',fontWeight:600,marginTop:4}}>⚠️ Significant</div>
              </div>
            </motion.div>
          )}

          {step===3&&!fixing&&(
            <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{textAlign:'center',padding:20}}>
              <div style={{fontSize:'4rem',marginBottom:8}}>⚖️</div>
              <p style={{color:'var(--text-muted)',fontSize:'0.9rem',marginBottom:16}}>Click "Next" to apply re-weighting and fix the bias!</p>
            </motion.div>
          )}

          {fixing&&(
            <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{textAlign:'center',padding:40}}>
              <motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:'linear'}} style={{display:'inline-block',marginBottom:16}}>
                <Shield size={48} color="var(--accent-primary)"/>
              </motion.div>
              <div style={{fontSize:'1.1rem',fontWeight:700}}>Applying Re-weighting Mitigation...</div>
              <div style={{marginTop:12,height:8,borderRadius:'var(--radius-full)',background:'var(--bg-tertiary)',overflow:'hidden',maxWidth:300,margin:'12px auto 0'}}>
                <motion.div initial={{width:'0%'}} animate={{width:'100%'}} transition={{duration:2.2}} style={{height:'100%',borderRadius:'var(--radius-full)',background:'var(--accent-gradient)'}}/>
              </div>
            </motion.div>
          )}

          {step===4&&(
            <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:0.5}} style={{marginTop:16,padding:16,borderRadius:'var(--radius-lg)',background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.2)',textAlign:'center'}}>
              <CheckCircle size={28} color="#22c55e"/>
              <div style={{fontWeight:800,fontSize:'1.1rem',color:'#22c55e',marginTop:8}}>Fairness Improved!</div>
              <div style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginTop:4}}>Disparate Impact: 0.57 → 0.88 ✅</div>
            </motion.div>
          )}

          {/* Navigation */}
          <div style={{display:'flex',justifyContent:'space-between',marginTop:28}}>
            <button className="btn btn-secondary" onClick={prev} disabled={step===0}><ChevronLeft size={14}/> Back</button>
            {step===4?<button className="btn btn-primary" onClick={reset}><RotateCcw size={14}/> Replay Story</button>:
            <button className="btn btn-primary" onClick={next} disabled={fixing}>{step===3?<><Shield size={14}/> Fix Bias!</>:<>Next <ChevronRight size={14}/></>}</button>}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
