import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Award, Download, Share2, CheckCircle, Star } from 'lucide-react';
import { useELI10 } from '../context/ELI10Context';
import { showToast } from '../components/common/ToastAlerts';

export default function FairnessCertificate(){
  const {isELI10}=useELI10();
  const [generated,setGenerated]=useState(false);
  const [generating,setGenerating]=useState(false);
  const certRef = useRef(null);
  const score=82;
  const grade=score>=90?'A+':score>=80?'A':score>=70?'B':score>=60?'C':'F';
  const level=score>=80?'Fair':'Needs Improvement';
  const [certId] = useState('FL-CERT-'+Math.random().toString(36).substr(2,8).toUpperCase());

  const generate=()=>{
    setGenerating(true);
    setTimeout(()=>{
      setGenerating(false);
      setGenerated(true);
      showToast('success', 'Certificate Generated', '🏅 Your AI fairness certificate is ready!');
    },2000);
  };

  const handleDownload = () => {
    const el = certRef.current;
    if (!el) return;
    // Create a printable version
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>FairLens Certificate - ${certId}</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 40px; background: #fff; color: #1a1a2e; }
            .header { background: linear-gradient(135deg, #6366f1, #a855f7); padding: 28px 32px; text-align: center; color: white; border-radius: 12px 12px 0 0; }
            .header h1 { margin: 0; font-size: 1.8rem; font-weight: 900; }
            .header p { margin: 4px 0 0; font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.9; }
            .body { padding: 36px; border: 2px solid #6366f1; border-top: none; border-radius: 0 0 12px 12px; }
            .badges { display: flex; justify-content: center; gap: 32px; margin-bottom: 28px; }
            .badge-circle { width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
            .grade { background: linear-gradient(135deg, #6366f1, #a855f7); color: white; font-size: 2.5rem; font-weight: 900; }
            .score { border: 4px solid #22c55e; color: #22c55e; font-size: 2rem; font-weight: 900; }
            .badge-label { text-align: center; font-weight: 700; font-size: 0.85rem; margin-top: 8px; }
            .detail-row { display: flex; justify-content: space-between; padding: 10px 16px; background: #f8f9fa; border-radius: 6px; margin-bottom: 6px; font-size: 0.85rem; }
            .detail-label { color: #666; }
            .detail-value { font-weight: 700; }
            .status-fair { color: #22c55e; }
            .section-title { font-weight: 700; font-size: 0.85rem; margin: 20px 0 10px; }
            .metric { margin-bottom: 8px; }
            .metric-header { display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 4px; }
            .metric-bar { height: 6px; background: #eee; border-radius: 3px; overflow: hidden; }
            .metric-fill { height: 100%; border-radius: 3px; }
            .green { background: #22c55e; color: #22c55e; }
            .amber { background: #f59e0b; color: #f59e0b; }
            .rec { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: #555; margin-bottom: 4px; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <div class="header">
            <p>FairLens Certification</p>
            <h1>AI Fairness Certificate</h1>
          </div>
          <div class="body">
            <div class="badges">
              <div><div class="badge-circle grade">${grade}</div><div class="badge-label">Grade</div></div>
              <div><div class="badge-circle score">${score}%</div><div class="badge-label">Fairness Score</div></div>
            </div>
            <div class="detail-row"><span class="detail-label">Model</span><span class="detail-value">Loan Approval Classifier v2.1</span></div>
            <div class="detail-row"><span class="detail-label">Dataset</span><span class="detail-value">1,000 records • 8 features</span></div>
            <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value status-fair">${level}</span></div>
            <div class="detail-row"><span class="detail-label">Certified Date</span><span class="detail-value">${new Date().toLocaleDateString()}</span></div>
            <div class="detail-row"><span class="detail-label">Certificate ID</span><span class="detail-value">${certId}</span></div>
            <div class="section-title">Metric Scores</div>
            ${[{m:'Disparate Impact',v:85},{m:'Statistical Parity',v:78},{m:'Equal Opportunity',v:83}].map(m=>`
              <div class="metric">
                <div class="metric-header"><span>${m.m}</span><span class="${m.v>=80?'green':'amber'}">${m.v}%</span></div>
                <div class="metric-bar"><div class="metric-fill ${m.v>=80?'green':'amber'}" style="width:${m.v}%"></div></div>
              </div>
            `).join('')}
            <div class="section-title">Recommendations</div>
            <div class="rec">✅ Continue monitoring gender metrics quarterly</div>
            <div class="rec">✅ Consider resampling for age group balance</div>
            <div class="rec">✅ Document mitigation strategies applied</div>
          </div>
          <script>window.onload=function(){window.print();}</script>
        </body>
      </html>
    `);
    printWindow.document.close();
    showToast('success', 'Download Ready', '📄 Certificate opened for download/print');
  };

  const handleShare = async () => {
    const shareData = {
      title: 'FairLens AI Fairness Certificate',
      text: `Our AI model scored ${score}% (Grade ${grade}) on the FairLens fairness audit! Certificate ID: ${certId}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        showToast('success', 'Copied to Clipboard', '📋 Certificate details copied — share it anywhere!');
      }
    } catch (err) {
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
      showToast('success', 'Copied to Clipboard', '📋 Certificate details copied — share it anywhere!');
    }
  };

  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="page-header"><h1>🧾 Fairness Certificate</h1><p>{isELI10?"Get a report card for your AI's fairness!":"Generate a verifiable fairness certification for your model"}</p></div>

      {!generated?(
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card" style={{maxWidth:600,margin:'0 auto',textAlign:'center',padding:48}}>
          <div style={{fontSize:'5rem',marginBottom:16}}>🏅</div>
          <h2 style={{fontSize:'1.5rem',fontWeight:800,marginBottom:8}}>Generate Fairness Certificate</h2>
          <p style={{color:'var(--text-muted)',marginBottom:32,fontSize:'0.95rem'}}>Analyze your model and receive an official fairness certification with score, recommendations, and a downloadable badge.</p>
          <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}} className="btn btn-primary btn-lg" onClick={generate} disabled={generating} style={{margin:'0 auto'}}>
            {generating?<><motion.div animate={{rotate:360}} transition={{duration:1,repeat:Infinity}}><Star size={18}/></motion.div>Analyzing...</>:<><Award size={18}/> Generate Certificate</>}
          </motion.button>
        </motion.div>
      ):(
        <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}}>
          <div ref={certRef} id="certificate" style={{maxWidth:700,margin:'0 auto',background:'var(--bg-secondary)',borderRadius:'var(--radius-xl)',overflow:'hidden',border:'2px solid var(--accent-primary)',boxShadow:'0 20px 60px rgba(99,102,241,0.15)'}}>
            <div style={{background:'var(--accent-gradient)',padding:'28px 32px',textAlign:'center',color:'white'}}>
              <div style={{fontSize:'0.8rem',fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',marginBottom:4}}>FairLens Certification</div>
              <div style={{fontSize:'1.8rem',fontWeight:900,letterSpacing:'-0.02em'}}>AI Fairness Certificate</div>
            </div>

            <div style={{padding:36}}>
              <div style={{display:'flex',justifyContent:'center',gap:32,marginBottom:28}}>
                <div style={{textAlign:'center'}}>
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:0.3}}
                    style={{width:100,height:100,borderRadius:'50%',background:'var(--accent-gradient)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 8px',boxShadow:'0 8px 24px rgba(99,102,241,0.3)'}}>
                    <span style={{fontSize:'2.5rem',fontWeight:900,color:'white'}}>{grade}</span>
                  </motion.div>
                  <div style={{fontWeight:700,fontSize:'0.85rem'}}>Grade</div>
                </div>
                <div style={{textAlign:'center'}}>
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:0.4}}
                    style={{width:100,height:100,borderRadius:'50%',border:'4px solid #22c55e',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 8px'}}>
                    <span style={{fontSize:'2rem',fontWeight:900,color:'#22c55e'}}>{score}%</span>
                  </motion.div>
                  <div style={{fontWeight:700,fontSize:'0.85rem'}}>Fairness Score</div>
                </div>
              </div>

              <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:24}}>
                {[
                  {label:'Model',value:'Loan Approval Classifier v2.1'},
                  {label:'Dataset',value:'1,000 records • 8 features'},
                  {label:'Status',value:level,color:score>=80?'#22c55e':'#f59e0b'},
                  {label:'Certified Date',value:new Date().toLocaleDateString()},
                  {label:'Certificate ID',value:certId},
                ].map((r,i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 16px',borderRadius:'var(--radius-sm)',background:'var(--bg-tertiary)',fontSize:'0.85rem'}}>
                    <span style={{color:'var(--text-muted)'}}>{r.label}</span>
                    <span style={{fontWeight:700,color:r.color||'var(--text-primary)'}}>{r.value}</span>
                  </div>
                ))}
              </div>

              <div style={{padding:16,borderRadius:'var(--radius-md)',border:'1px solid var(--border-color)',marginBottom:24}}>
                <div style={{fontWeight:700,fontSize:'0.85rem',marginBottom:12}}>Metric Scores</div>
                {[{m:'Disparate Impact',v:85},{m:'Statistical Parity',v:78},{m:'Equal Opportunity',v:83}].map((m,i)=>(
                  <div key={i} style={{marginBottom:8}}>
                    <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.78rem',marginBottom:3}}>
                      <span>{m.m}</span><span style={{fontWeight:600,color:m.v>=80?'#22c55e':'#f59e0b'}}>{m.v}%</span>
                    </div>
                    <div style={{height:6,borderRadius:'var(--radius-full)',background:'var(--bg-tertiary)',overflow:'hidden'}}>
                      <motion.div initial={{width:0}} animate={{width:`${m.v}%`}} transition={{duration:1,delay:0.5+i*0.15}} style={{height:'100%',borderRadius:'var(--radius-full)',background:m.v>=80?'#22c55e':'#f59e0b'}}/>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{marginBottom:20}}>
                <div style={{fontWeight:700,fontSize:'0.85rem',marginBottom:8}}>Recommendations</div>
                {['Continue monitoring gender metrics quarterly','Consider resampling for age group balance','Document mitigation strategies applied'].map((r,i)=>(
                  <div key={i} style={{display:'flex',gap:8,alignItems:'center',fontSize:'0.82rem',color:'var(--text-secondary)',marginBottom:4}}>
                    <CheckCircle size={14} color="#22c55e"/>{r}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{display:'flex',justifyContent:'center',gap:12,marginTop:20}}>
            <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}} className="btn btn-primary" onClick={handleDownload}><Download size={16}/> Download PDF</motion.button>
            <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}} className="btn btn-secondary" onClick={handleShare}><Share2 size={16}/> Share</motion.button>
            <motion.button whileHover={{scale:1.03}} className="btn btn-ghost" onClick={()=>setGenerated(false)}>Generate New</motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
