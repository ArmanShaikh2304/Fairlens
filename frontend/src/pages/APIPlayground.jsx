import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Play, Copy, Check, Zap, ArrowRight } from 'lucide-react';
import { useELI10 } from '../context/ELI10Context';

const sampleCode=`import requests

# FairLens API - Bias Detection
response = requests.post(
  "https://api.fairlens.ai/v1/detect",
  json={
    "data": your_dataset,
    "sensitive_attributes": ["gender", "age"],
    "target": "approved"
  }
)

result = response.json()
print(f"Risk Score: {result['risk_score']}")
print(f"Disparate Impact: {result['metrics']['gender']['di']}")`;

const endpoints=[
  {method:'POST',path:'/v1/detect',desc:'Run bias detection on your dataset',color:'#22c55e'},
  {method:'POST',path:'/v1/mitigate',desc:'Apply fairness mitigation strategy',color:'#6366f1'},
  {method:'POST',path:'/v1/explain',desc:'Get SHAP/LIME explanations',color:'#f59e0b'},
  {method:'GET',path:'/v1/certificate',desc:'Generate fairness certificate',color:'#a855f7'},
];

export default function APIPlayground(){
  const {isELI10}=useELI10();
  const [input,setInput]=useState('{\n  "data": [\n    {"gender":"M","age":35,"income":55000,"approved":1},\n    {"gender":"F","age":28,"income":62000,"approved":0}\n  ],\n  "sensitive_attributes": ["gender"],\n  "target": "approved"\n}');
  const [output,setOutput]=useState('');
  const [running,setRunning]=useState(false);
  const [copied,setCopied]=useState(false);

  const runAPI=()=>{
    setRunning(true);
    setTimeout(()=>{
      setOutput(JSON.stringify({status:"success",risk_score:68,risk_category:"Medium",metrics:{gender:{disparate_impact:0.72,statistical_parity:-0.18,equal_opportunity:-0.12}},recommendations:["Apply re-weighting to address gender bias","Monitor disparate impact quarterly"],processing_time:"0.34s"},null,2));
      setRunning(false);
    },1500);
  };

  const copyCode=()=>{navigator.clipboard.writeText(sampleCode);setCopied(true);setTimeout(()=>setCopied(false),2000);};

  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="page-header"><h1>🧩 Fairness API Playground</h1><p>{isELI10?"Try connecting your own AI model to check for fairness!":"Simulate connecting your model to the FairLens API"}</p></div>

      <div className="grid-responsive grid-cols-2" style={{marginBottom:24}}>
        {/* Endpoints */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card">
          <div className="card-header"><div className="card-title">API Endpoints</div></div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {endpoints.map((e,i)=>(
              <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                style={{display:'flex',alignItems:'center',gap:10,padding:12,borderRadius:'var(--radius-md)',border:'1px solid var(--border-color)'}}>
                <span style={{padding:'3px 8px',borderRadius:'var(--radius-sm)',background:`${e.color}18`,color:e.color,fontSize:'0.7rem',fontWeight:800,fontFamily:'monospace'}}>{e.method}</span>
                <code style={{fontSize:'0.8rem',fontWeight:600,flex:1}}>{e.path}</code>
                <span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{e.desc}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sample Code */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="card">
          <div className="card-header">
            <div className="card-title">Python Example</div>
            <button className="btn btn-ghost btn-sm" onClick={copyCode}>{copied?<><Check size={14} color="#22c55e"/>Copied!</>:<><Copy size={14}/>Copy</>}</button>
          </div>
          <pre style={{background:'var(--bg-tertiary)',borderRadius:'var(--radius-md)',padding:16,fontSize:'0.78rem',lineHeight:1.6,overflow:'auto',maxHeight:260,fontFamily:'monospace',color:'var(--text-primary)'}}>{sampleCode}</pre>
        </motion.div>
      </div>

      {/* Interactive Playground */}
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="card">
        <div className="card-header"><div className="card-title">🔬 Live Playground</div></div>
        <div className="grid-responsive grid-cols-2" style={{gap:16}}>
          <div>
            <label style={{fontSize:'0.75rem',fontWeight:700,textTransform:'uppercase',color:'var(--text-muted)',marginBottom:6,display:'block'}}>Request Body</label>
            <textarea className="input" value={input} onChange={e=>setInput(e.target.value)} style={{height:200,fontFamily:'monospace',fontSize:'0.78rem',resize:'none'}}/>
            <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} className="btn btn-primary" onClick={runAPI} disabled={running} style={{width:'100%',marginTop:10}}>
              {running?<><motion.div animate={{rotate:360}} transition={{duration:0.8,repeat:Infinity}}><Zap size={16}/></motion.div>Processing...</>:<><Play size={16}/>Run Detection<ArrowRight size={14}/></>}
            </motion.button>
          </div>
          <div>
            <label style={{fontSize:'0.75rem',fontWeight:700,textTransform:'uppercase',color:'var(--text-muted)',marginBottom:6,display:'block'}}>Response</label>
            <pre style={{background:'var(--bg-tertiary)',borderRadius:'var(--radius-md)',padding:16,fontSize:'0.78rem',lineHeight:1.5,height:200,overflow:'auto',fontFamily:'monospace',color:output?'#22c55e':'var(--text-muted)'}}>{output||'// Response will appear here...'}</pre>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
