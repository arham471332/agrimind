import { useState } from 'react'
import { UploadCloud, ScanLine, Sprout, CloudSun, TrendingUp, MessageCircle, Send, Leaf, CheckCircle2 } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const tabs = [
  ['Disease', UploadCloud], ['Fertilizer', Sprout], ['Irrigation', CloudSun], ['Market & Yield', TrendingUp], ['AI Assistant', MessageCircle]
]

const market = [
  { name:'Wheat', price:3200, yield:3.8 }, { name:'Rice', price:4100, yield:4.4 }, { name:'Cotton', price:8600, yield:2.6 },
]

function DiseaseModule(){
 const [scanning,setScanning]=useState(false); const [done,setDone]=useState(false)
 const scan=()=>{setScanning(true);setDone(false);setTimeout(()=>{setScanning(false);setDone(true)},1400)}
 return <div className="module-grid"><div className={scanning?'dropzone scanning':'dropzone'} onClick={scan}><UploadCloud size={34}/><strong>{done?'wheat-leaf-01.jpg':'Drop a leaf image here'}</strong><span>or click to choose a sample image</span>{scanning&&<div className="scan-line"/>}</div>
 <div className="result-card"><div className="result-head"><span className="danger-dot"/><div><small>AI diagnosis</small><strong>Wheat Leaf Rust</strong></div><b>94%</b></div><p><CheckCircle2 size={16}/> High confidence detection</p><h4>Recommended treatment</h4><ul><li>Apply Propiconazole fungicide</li><li>Remove severely infected leaves</li><li>Re-check field in 7 days</li></ul></div></div>
}

function FertilizerModule(){
 const [crop,setCrop]=useState('Wheat'); const [soil,setSoil]=useState('Loamy'); const [n,setN]=useState(32); const [generated,setGenerated]=useState(false)
 return <div className="module-grid"><div className="form-card"><label>Crop type<select value={crop} onChange={e=>setCrop(e.target.value)}><option>Wheat</option><option>Rice</option><option>Cotton</option></select></label><label>Soil type<select value={soil} onChange={e=>setSoil(e.target.value)}><option>Loamy</option><option>Sandy</option><option>Clay</option></select></label><label>N-P-K nitrogen level <b>{n}</b><input type="range" min="10" max="80" value={n} onChange={e=>setN(e.target.value)}/></label><button className="primary-btn" onClick={()=>setGenerated(true)}>Generate recommendation</button></div>
 <div className="fertilizer-result"><small>{crop} · {soil} soil</small><h3>{generated?'Recommended dosage':'Smart fertilizer plan'}</h3><div className="npk"><div><b>N</b><strong>{generated?`${Math.round(120-n/3)} kg/ha`:'120 kg/ha'}</strong></div><div><b>P</b><strong>60 kg/ha</strong></div><div><b>K</b><strong>40 kg/ha</strong></div></div><p>{generated?'Split nitrogen: 50% at sowing, 30% at first irrigation, 20% before heading.':'Soil metrics ready for analysis.'}</p></div></div>
}

function IrrigationModule(){
 return <div className="weather-layout"><div className="weather-card"><div><small>Live forecast · Lahore</small><h3>32°<span>Clear</span></h3></div><div className="forecast">{[['Now','32°','☀'],['4 PM','30°','☀'],['Tomorrow','29°','◌'],['Thu','27°','☁']].map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[2]}</b><strong>{x[1]}</strong></div>)}</div></div><div className="schedule-card"><span className="schedule-icon"><CloudSun/></span><small>Smart irrigation plan</small><h3>Irrigate 25mm tomorrow morning</h3><p>Low humidity and clear weather detected. Optimal window: 6:00–8:00 AM.</p><div className="progress"><span style={{width:'72%'}}/></div><small>Water efficiency: 72% optimal</small></div></div>
}

function MarketModule(){
 const [acres,setAcres]=useState(10)
 return <div className="market-layout"><div className="chart-card"><div className="chart-head"><div><small>Punjab mandi trend</small><h3>Commodity prices</h3></div><span>Today</span></div><ResponsiveContainer width="100%" height={220}><BarChart data={market}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="price" fill="#10b981" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div><div className="yield-card"><small>Yield estimator</small><h3>{acres} acres</h3><input type="range" min="1" max="50" value={acres} onChange={e=>setAcres(e.target.value)}/><div className="yield-number"><strong>{(acres*3.8).toFixed(1)} t</strong><span>estimated wheat yield</span></div><button className="primary-btn"><TrendingUp size={16}/> View projection</button></div></div>
}

function ChatModule(){
 const [messages,setMessages]=useState([{from:'bot',text:'Assalam-o-Alaikum! I’m AgriMind. Ask me about crops, weather, diseases, or mandi prices.'}]); const [text,setText]=useState('')
 const send=(value=text)=>{if(!value.trim())return;setMessages(m=>[...m,{from:'user',text:value},{from:'bot',text:'Routing through Weather & Irrigation agents: for your Lahore wheat field, check soil moisture and irrigate early tomorrow if the top 5 cm remains dry.'}]);setText('')}
 return <div className="chat-layout"><div className="chat-window">{messages.map((m,i)=><div key={i} className={`message ${m.from}`}>{m.text}</div>)}</div><div className="chat-side"><small>Quick prompts</small>{['When should I irrigate?','Wheat disease symptoms','Today’s mandi prices'].map(p=><button key={p} onClick={()=>send(p)}>{p}</button>)}</div><div className="chat-input"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask AgriMind anything…"/><button onClick={()=>send()}><Send size={17}/></button></div></div>
}

export default function DashboardDemo(){
 const [active,setActive]=useState(0)
 return <><div className="demo-tabs" role="tablist">{tabs.map(([name,Icon],i)=><button key={name} className={active===i?'active':''} onClick={()=>setActive(i)}><Icon size={18}/>{name}</button>)}</div><div className="demo-content">{active===0&&<DiseaseModule/>}{active===1&&<FertilizerModule/>}{active===2&&<IrrigationModule/>}{active===3&&<MarketModule/>}{active===4&&<ChatModule/>}</div></>
}
