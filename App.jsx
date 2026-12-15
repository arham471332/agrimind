import { motion } from 'framer-motion'
import { ArrowRight, Bot, BrainCircuit, CloudSun, Sprout, ShieldCheck, TrendingUp, Droplets, Mic, Radio, Globe2, Database, Layers3, CheckCircle2 } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero3D from './components/Hero3D'
import AgentNetwork3D from './components/AgentNetwork3D'
import DashboardDemo from './components/DashboardDemo'

const features = [
  { icon: ShieldCheck, title:'Disease Detection', text:'Detect crop diseases from leaf images with confidence scores.', color:'mint' },
  { icon: Sprout, title:'Precision Fertilizer', text:'Tailored N-P-K plans based on crop, soil, and field conditions.', color:'amber' },
  { icon: CloudSun, title:'Weather Intelligence', text:'Hyperlocal forecasts and climate-aware irrigation schedules.', color:'blue' },
  { icon: TrendingUp, title:'Market & Yield', text:'Track mandi prices and estimate harvest output before sowing.', color:'violet' },
]

export default function App(){
 return <><Navbar/><main>
  <section className="hero">
   <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
    <div className="eyebrow"><span/> Pakistan’s AI agriculture platform</div>
    <h1>Transforming <em>traditional farming</em> with Multi-Agent AI</h1>
    <p>One intelligent assistant for healthier crops, smarter decisions, and more profitable harvests—built for Pakistani farms.</p>
    <div className="hero-actions"><button className="primary-btn" onClick={()=>document.getElementById('live-demo')?.scrollIntoView({behavior:'smooth'})}>Explore Live Demo <ArrowRight size={18}/></button><button className="text-btn" onClick={()=>document.getElementById('architecture')?.scrollIntoView({behavior:'smooth'})}><BrainCircuit size={18}/> View AI Architecture</button></div>
    <div className="proof"><div><strong>7</strong><span>AI agents</span></div><div><strong>94%</strong><span>diagnosis accuracy</span></div><div><strong>24/7</strong><span>field support</span></div></div>
   </motion.div>
   <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8}}><Hero3D/><div className="floating-card fc1"><span><Droplets/></span><div><small>Field moisture</small><strong>Optimal · 68%</strong></div></div><div className="floating-card fc2"><span><ShieldCheck/></span><div><small>Crop health</small><strong>Healthy</strong></div></div></motion.div>
  </section>

  <section className="features section" id="features"><div className="section-heading"><div><span className="kicker">SMART FARMING SUITE</span><h2>Everything your field needs.<br/><em>One intelligent platform.</em></h2></div><p>AgriMind coordinates specialized AI agents to turn field data into practical actions.</p></div><div className="feature-grid">{features.map((f,i)=><motion.article key={f.title} className={`feature-card ${f.color}`} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="feature-icon"><f.icon/></div><h3>{f.title}</h3><p>{f.text}</p><button>Explore module <ArrowRight size={15}/></button></motion.article>)}</div></section>

  <section className="demo-section section" id="live-demo"><div className="section-heading centered"><span className="kicker">INTERACTIVE EXPERIENCE</span><h2>See AgriMind <em>in action</em></h2><p>Try realistic mock workflows powered by coordinated AI agents.</p></div><DashboardDemo/></section>

  <section className="agents-section section" id="ai-agents"><div className="section-heading"><div><span className="kicker">SPECIALIZED INTELLIGENCE</span><h2>Seven agents.<br/><em>One clear decision.</em></h2></div><p>Every agent brings field expertise, while the coordinator unifies results into a simple recommendation.</p></div><div className="agent-grid">{[
   ['Disease Detection','Image analysis','Leaf Rust · 94%'],['Fertilizer','Soil optimization','N-P-K: 120-60-40'],['Weather','Climate forecast','32°C · Low rain'],['Irrigation','Water planning','25mm tomorrow'],['Market Analysis','Mandi insights','Wheat · PKR 3,200'],['Yield Prediction','Crop forecasting','4.2 tonnes/ha'],['Farmer Assistant','Coordinator','LangGraph routing']].map(([name,role,value],i)=><motion.div key={name} className="agent-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><span className={`agent-num n${i}`}>{i+1}</span><div><small>{role}</small><h3>{name}</h3><strong>{value}</strong></div><Bot size={20}/></motion.div>)}</div></section>

  <section className="architecture section" id="architecture"><div className="arch-copy"><span className="kicker">MULTI-AGENT ARCHITECTURE</span><h2>Designed to think <em>like a farm expert</em></h2><p>LangGraph / CrewAI orchestrates inputs, routes tasks, validates outputs, and returns one farmer-first answer.</p><div className="arch-points"><div><CheckCircle2/><span><strong>Coordinator agent</strong><small>Understands intent and delegates</small></span></div><div><CheckCircle2/><span><strong>Parallel expertise</strong><small>Agents collaborate in real time</small></span></div><div><CheckCircle2/><span><strong>Explainable results</strong><small>Every recommendation stays traceable</small></span></div></div></div><AgentNetwork3D/></section>

  <section className="tech section"><div className="tech-panel"><div><span className="kicker">BUILT WITH</span><h2>Modern technology.<br/><em>Reliable at scale.</em></h2></div><div className="tech-badges"><span><Layers3/> React</span><span><Radio/> Tailwind</span><span><BrainCircuit/> FastAPI</span><span><Bot/> PyTorch</span><span><Globe2/> LangGraph</span><span><Database/> PostgreSQL</span></div></div></section>

  <section className="future section" id="future-scope"><div className="section-heading"><div><span className="kicker">FUTURE ROADMAP</span><h2>Growing beyond <em>the first harvest</em></h2></div></div><div className="roadmap"><div><span>01</span><Mic/><h3>Urdu Voice AI</h3><p>Natural voice questions and spoken field guidance.</p></div><div><span>02</span><Radio/><h3>IoT Soil Sensors</h3><p>Live moisture, pH, and nutrient telemetry.</p></div><div><span>03</span><Globe2/><h3>Satellite Insights</h3><p>Regional crop health and stress monitoring.</p></div></div></section>
 </main>
 <footer><div className="footer-brand"><div className="brand"><span className="brand-mark"><Sprout/></span><span>Agri<span>Mind</span></span></div><p>Empowering Pakistan’s farming communities through accessible, coordinated artificial intelligence.</p></div><div className="footer-links"><strong>Project</strong><button onClick={()=>document.getElementById('features')?.scrollIntoView({behavior:'smooth'})}>Features</button><button onClick={()=>document.getElementById('architecture')?.scrollIntoView({behavior:'smooth'})}>Architecture</button><button onClick={()=>document.getElementById('live-demo')?.scrollIntoView({behavior:'smooth'})}>Live Demo</button></div><div className="footer-credit"><small>FINAL YEAR PROJECT · 2026</small><p>AI-Powered Smart Agriculture Assistant</p></div></footer></>
}
