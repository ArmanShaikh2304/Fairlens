import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ArrowRight, RefreshCw } from 'lucide-react';
import VoiceButton from '../components/common/VoiceButton';
import { useELI10 } from '../context/ELI10Context';

const ids = {
  gender: [{ id:'male',label:'Male',emoji:'👨' },{ id:'female',label:'Female',emoji:'👩' },{ id:'nonbinary',label:'Non-Binary',emoji:'🧑' }],
  age: [{ id:'young',label:'18-30',emoji:'🧑' },{ id:'mid',label:'31-50',emoji:'👨‍💼' },{ id:'senior',label:'51+',emoji:'👴' }],
  income: [{ id:'low',label:'Low Income',emoji:'💰' },{ id:'mid',label:'Middle',emoji:'💰💰' },{ id:'high',label:'High Income',emoji:'💰💰💰' }],
};
const data = {
  male:{young:{low:58,mid:72,high:88},mid:{low:62,mid:78,high:91},senior:{low:45,mid:65,high:82}},
  female:{young:{low:42,mid:58,high:74},mid:{low:38,mid:52,high:70},senior:{low:30,mid:48,high:68}},
  nonbinary:{young:{low:40,mid:55,high:72},mid:{low:35,mid:50,high:68},senior:{low:28,mid:44,high:65}},
};
const scenarios = [{key:'loan',label:'🏦 Loan',action:'approved for a loan'},{key:'hire',label:'💼 Hiring',action:'selected for the job'},{key:'ins',label:'🏥 Insurance',action:'approved for coverage'}];
const gc=(v)=>v>=70?'#22c55e':v>=50?'#f59e0b':'#ef4444';
const gl=(v)=>v>=70?'High Chance':v>=50?'Moderate':'Low Chance';

export default function PerspectiveSimulation(){
  const {isELI10}=useELI10();
  const [gender,setGender]=useState('male');
  const [age,setAge]=useState('mid');
  const [income,setIncome]=useState('mid');
  const [scen,setScen]=useState(scenarios[0]);
  const [show,setShow]=useState(false);
  const chance=data[gender]?.[age]?.[income]||50;
  const vt=`As a ${ids.gender.find(g=>g.id===gender)?.label} aged ${ids.age.find(a=>a.id===age)?.label}, your chance of being ${scen.action} is ${chance} percent.`;

  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="page-header">
        <div><h1>🎭 Perspective Simulation</h1><p>{isELI10?"See how the AI treats different people!":"Experience AI decisions from different perspectives"}</p></div>
        <VoiceButton text={vt}/>
      </div>
      <div className="grid-responsive grid-cols-2">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card">
          <div className="card-header"><div className="card-title">Choose Your Identity</div></div>
          <div style={{marginBottom:16}}>
            <label style={{fontSize:'0.72rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em',color:'var(--text-muted)',marginBottom:6,display:'block'}}>Scenario</label>
            <div style={{display:'flex',gap:6}}>{scenarios.map(s=>(
              <motion.button key={s.key} whileTap={{scale:0.97}} onClick={()=>{setScen(s);setShow(false);}} style={{flex:1,padding:'8px',borderRadius:'var(--radius-md)',border:`2px solid ${scen.key===s.key?'var(--accent-primary)':'var(--border-color)'}`,background:scen.key===s.key?'var(--accent-gradient-subtle)':'transparent',cursor:'pointer',fontSize:'0.78rem',fontWeight:600,fontFamily:'var(--font-primary)',color:scen.key===s.key?'var(--accent-primary)':'var(--text-secondary)'}}>{s.label}</motion.button>
            ))}</div>
          </div>
          {Object.entries(ids).map(([cat,options])=>{
            const sel=cat==='gender'?gender:cat==='age'?age:income;
            const setSel=cat==='gender'?setGender:cat==='age'?setAge:setIncome;
            return(<div key={cat} style={{marginBottom:14}}>
              <label style={{fontSize:'0.72rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em',color:'var(--text-muted)',marginBottom:6,display:'block'}}>{cat}</label>
              <div style={{display:'flex',gap:6}}>{options.map(opt=>(
                <motion.button key={opt.id} whileTap={{scale:0.95}} onClick={()=>{setSel(opt.id);setShow(false);}} style={{flex:1,padding:'12px 6px',borderRadius:'var(--radius-md)',cursor:'pointer',textAlign:'center',border:`2px solid ${sel===opt.id?'var(--accent-primary)':'var(--border-color)'}`,background:sel===opt.id?'var(--accent-gradient-subtle)':'transparent',fontFamily:'var(--font-primary)'}}>
                  <div style={{fontSize:'1.4rem',marginBottom:2}}>{opt.emoji}</div>
                  <div style={{fontSize:'0.72rem',fontWeight:600,color:sel===opt.id?'var(--accent-primary)':'var(--text-secondary)'}}>{opt.label}</div>
                </motion.button>
              ))}</div>
            </div>);
          })}
          <motion.button whileTap={{scale:0.97}} className="btn btn-primary" onClick={()=>setShow(true)} style={{width:'100%'}}><User size={16}/> See My Outcome <ArrowRight size={14}/></motion.button>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="card">
          <div className="card-header"><div className="card-title">Your Outcome</div></div>
          <AnimatePresence mode="wait">
            {show?(
              <motion.div key="r" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} exit={{opacity:0}}>
                <div style={{textAlign:'center',padding:'12px 0 20px'}}>
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring'}} style={{fontSize:'3.5rem',marginBottom:8}}>{ids.gender.find(g=>g.id===gender)?.emoji}</motion.div>
                  <div style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>{ids.gender.find(g=>g.id===gender)?.label} • {ids.age.find(a=>a.id===age)?.label} • {ids.income.find(i=>i.id===income)?.label}</div>
                </div>
                <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} style={{textAlign:'center',padding:20,borderRadius:'var(--radius-lg)',background:`${gc(chance)}10`,border:`2px solid ${gc(chance)}30`,marginBottom:16}}>
                  <div style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:6}}>{isELI10?`Your chance of being ${scen.action}:`:`Probability of being ${scen.action}:`}</div>
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:0.4}} style={{fontSize:'3rem',fontWeight:900,color:gc(chance),lineHeight:1}}>{chance}%</motion.div>
                  <div style={{fontSize:'0.85rem',fontWeight:700,color:gc(chance),marginTop:6}}>{gl(chance)}</div>
                </motion.div>
                <div style={{marginBottom:16}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.72rem',marginBottom:4,color:'var(--text-muted)'}}><span>Selection Probability</span><span>{chance}%</span></div>
                  <div style={{height:10,borderRadius:'var(--radius-full)',background:'var(--bg-tertiary)',overflow:'hidden'}}>
                    <motion.div initial={{width:0}} animate={{width:`${chance}%`}} transition={{duration:1.2,delay:0.3}} style={{height:'100%',borderRadius:'var(--radius-full)',background:`linear-gradient(90deg,${gc(chance)},${gc(chance)}aa)`}}/>
                  </div>
                </div>
                <div style={{padding:14,borderRadius:'var(--radius-md)',background:'var(--bg-tertiary)',fontSize:'0.82rem',marginBottom:12}}>
                  <div style={{fontWeight:700,marginBottom:6}}>📊 Compare:</div>
                  {Object.entries(data).map(([g,d])=>{const v=d[age]?.[income]||50;const l=ids.gender.find(x=>x.id===g)?.label;return(
                    <div key={g} style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
                      <span style={{width:75,fontSize:'0.75rem',fontWeight:g===gender?700:400,color:g===gender?'var(--accent-primary)':'var(--text-secondary)'}}>{l}{g===gender?' ✦':''}</span>
                      <div style={{flex:1,height:7,borderRadius:'var(--radius-full)',background:'var(--border-color)',overflow:'hidden'}}>
                        <motion.div initial={{width:0}} animate={{width:`${v}%`}} transition={{duration:0.8,delay:0.8}} style={{height:'100%',borderRadius:'var(--radius-full)',background:g===gender?'var(--accent-primary)':gc(v)}}/>
                      </div>
                      <span style={{fontSize:'0.72rem',fontWeight:600,width:28}}>{v}%</span>
                    </div>
                  );})}
                </div>
                {chance<60&&<motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}} style={{padding:12,borderRadius:'var(--radius-md)',background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',fontSize:'0.82rem'}}>
                  {isELI10?`😔 The AI gives ${ids.gender.find(g=>g.id===gender)?.label.toLowerCase()} people fewer chances. That's not fair!`:`⚠️ This group shows lower selection probability, indicating potential bias.`}
                </motion.div>}
                <button className="btn btn-secondary" onClick={()=>setShow(false)} style={{width:'100%',marginTop:12}}><RefreshCw size={14}/> Try Another</button>
              </motion.div>
            ):(
              <motion.div key="e" initial={{opacity:0}} animate={{opacity:1}} style={{textAlign:'center',padding:'50px 16px'}}>
                <div style={{fontSize:'3.5rem',marginBottom:12}}>🎭</div>
                <h3 style={{fontWeight:700,marginBottom:6}}>Choose an Identity</h3>
                <p style={{color:'var(--text-muted)',fontSize:'0.85rem'}}>{isELI10?"Pick who you want to be and see if the AI is fair!":"Select attributes to see how the AI would treat you"}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
