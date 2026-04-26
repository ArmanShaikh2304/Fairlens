import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Clock, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import VoiceButton from '../components/common/VoiceButton';
import { useELI10 } from '../context/ELI10Context';

const futureData = Array.from({length:12},(_,i)=>({
  month:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  genderBias:65+Math.sin(i*0.5)*8+i*1.8+Math.random()*3,
  ageBias:45+Math.cos(i*0.4)*6+i*1.2+Math.random()*3,
  raceBias:55+Math.sin(i*0.3)*10+i*1.5+Math.random()*3,
}));

const predictions = [
  {attr:'Gender',risk:78,trend:'↑ Increasing',color:'#ef4444',msg:'High risk of gender bias in future outcomes',detail:'Female candidates may face 23% lower selection rates by Q4'},
  {attr:'Age',risk:52,trend:'→ Stable',color:'#f59e0b',msg:'Moderate age bias expected to persist',detail:'Candidates over 50 show declining approval rates'},
  {attr:'Race',risk:64,trend:'↑ Increasing',color:'#f97316',msg:'Racial disparities projected to widen',detail:'Minority groups may see 15% fewer positive outcomes'},
  {attr:'Income',risk:35,trend:'↓ Improving',color:'#22c55e',msg:'Income bias trending toward fairness',detail:'Low-income approval gap narrowing with current model'},
];

export default function BiasPrediction(){
  const {isELI10}=useELI10();
  const [selected,setSelected]=useState(predictions[0]);
  const voiceText=predictions.map(p=>`${p.attr}: ${p.msg}`).join('. ');

  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="page-header">
        <div><h1>🧠 Bias Prediction Engine</h1><p>{isELI10?"We predict if the AI will be unfair in the future":"Forecast potential bias in future model decisions"}</p></div>
        <VoiceButton text={voiceText}/>
      </div>

      {/* Risk Cards */}
      <div className="grid-responsive grid-cols-4" style={{marginBottom:24}}>
        {predictions.map((p,i)=>(
          <motion.div key={i} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}
            whileHover={{y:-4,boxShadow:`0 12px 30px ${p.color}15`}}
            onClick={()=>setSelected(p)}
            className="card" style={{cursor:'pointer',borderColor:selected.attr===p.attr?p.color:'var(--border-color)',borderWidth:2}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <span style={{fontSize:'0.72rem',fontWeight:700,textTransform:'uppercase',color:'var(--text-muted)'}}>{p.attr}</span>
              <span style={{fontSize:'0.72rem',fontWeight:600,color:p.color}}>{p.trend}</span>
            </div>
            <div style={{fontSize:'2rem',fontWeight:900,color:p.color,marginBottom:4}}>{p.risk}%</div>
            <div style={{height:6,borderRadius:'var(--radius-full)',background:'var(--bg-tertiary)',overflow:'hidden',marginBottom:8}}>
              <motion.div initial={{width:0}} animate={{width:`${p.risk}%`}} transition={{duration:1,delay:i*0.15}} style={{height:'100%',borderRadius:'var(--radius-full)',background:p.color}}/>
            </div>
            <div style={{fontSize:'0.78rem',color:'var(--text-secondary)'}}>{isELI10?`The AI might be unfair about ${p.attr.toLowerCase()}`:p.msg}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid-responsive grid-cols-2">
        {/* Trend Chart */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="card">
          <div className="card-header"><div className="card-title">12-Month Bias Forecast</div></div>
          <div className="chart-container" style={{height:280}}>
            <ResponsiveContainer>
              <LineChart data={futureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)"/>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize:11}}/>
                <YAxis axisLine={false} tickLine={false} domain={[30,100]}/>
                <Tooltip contentStyle={{background:'var(--bg-secondary)',border:'1px solid var(--border-color)',borderRadius:'var(--radius-md)'}}/>
                <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="5 5" label={{value:'⚠️ High Risk',fill:'#ef4444',fontSize:11}}/>
                <Line type="monotone" dataKey="genderBias" stroke="#ef4444" strokeWidth={2.5} dot={false} name="Gender"/>
                <Line type="monotone" dataKey="ageBias" stroke="#f59e0b" strokeWidth={2.5} dot={false} name="Age"/>
                <Line type="monotone" dataKey="raceBias" stroke="#f97316" strokeWidth={2.5} dot={false} name="Race"/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Detail Panel */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="card">
          <div className="card-header"><div className="card-title">Prediction Details: {selected.attr}</div></div>
          <div style={{padding:20,borderRadius:'var(--radius-lg)',background:`${selected.color}10`,border:`1px solid ${selected.color}25`,textAlign:'center',marginBottom:16}}>
            <div style={{fontSize:'3rem',fontWeight:900,color:selected.color}}>{selected.risk}%</div>
            <div style={{fontWeight:700,color:selected.color,marginTop:4}}>{selected.risk>=70?'⚠️ High Risk':selected.risk>=50?'⚡ Medium Risk':'✅ Low Risk'}</div>
          </div>
          <div style={{fontSize:'0.9rem',color:'var(--text-secondary)',lineHeight:1.6,marginBottom:16}}>{selected.detail}</div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {[
              {icon:<Clock size={16}/>,label:'Time Horizon',value:'Next 12 months'},
              {icon:<TrendingUp size={16}/>,label:'Trend',value:selected.trend},
              {icon:<AlertTriangle size={16}/>,label:'Confidence',value:'87%'},
              {icon:<Zap size={16}/>,label:'Recommended Action',value:selected.risk>=70?'Immediate mitigation needed':'Continue monitoring'},
            ].map((r,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:10,borderRadius:'var(--radius-sm)',background:'var(--bg-tertiary)',fontSize:'0.82rem'}}>
                <span style={{color:selected.color}}>{r.icon}</span>
                <span style={{color:'var(--text-muted)',width:120}}>{r.label}</span>
                <span style={{fontWeight:600}}>{r.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
