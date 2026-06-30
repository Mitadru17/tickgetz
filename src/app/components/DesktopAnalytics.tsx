/**
 * Desktop: Market, Portfolio, Transactions
 */
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, TrendingUp, TrendingDown, Search, Download, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const SPRING = { type: 'spring', stiffness: 380, damping: 28 } as const;

function BackHeader({ title, to }: { title: string; to: string }) {
  const nav = useNavigate();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => nav(to)} style={{ width: 36, height: 36, borderRadius: 10, background: C.card, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <ChevronLeft size={18} color={C.text} />
      </motion.button>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>{title}</h1>
    </div>
  );
}

// ─── MARKET ──────────────────────────────────────────────────
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

type Range = '1D'|'1W'|'1M'|'6M'|'1Y';
type Metal = 'gold'|'silver';

const RANGE_META: Record<Range, { label: string; points: number; tickEvery: number; tickFmt: (i:number)=>string; change: {gold:number;silver:number} }> = {
  '1D': { label:'Today',      points:24, tickEvery:4, tickFmt:i=>`${i}:00`,   change:{gold:+1.34,silver:+0.82} },
  '1W': { label:'This Week',  points:7,  tickEvery:1, tickFmt:i=>DAYS[i]??'', change:{gold:+2.18,silver:+1.57} },
  '1M': { label:'This Month', points:30, tickEvery:5, tickFmt:i=>`${i+1}`,    change:{gold:+4.72,silver:+3.29} },
  '6M': { label:'6 Months',   points:24, tickEvery:4, tickFmt:i=>MONTHS[(new Date().getMonth()-5+Math.floor(i/4)+12)%12], change:{gold:+9.41,silver:+7.14} },
  '1Y': { label:'1 Year',     points:12, tickEvery:1, tickFmt:i=>MONTHS[(new Date().getMonth()-11+i+12)%12], change:{gold:+17.83,silver:+12.36} },
};

function genData(base:number, points:number, vol:number, trend:number) {
  let p=base*(1-trend);
  return Array.from({length:points},(_,i)=>{p=p+(Math.random()-0.48)*vol+(trend*base)/points; return {idx:i,label:RANGE_META['1D'].tickFmt(i),price:Math.round(p*100)/100};});
}

function buildData(base:number,range:Range,vol:number) {
  const meta=RANGE_META[range];
  const trend=range==='1D'?0.013:range==='1W'?0.02:range==='1M'?0.047:range==='6M'?0.09:0.18;
  const raw=genData(base,meta.points,vol,trend);
  return raw.map((d,i)=>({idx:i,label:meta.tickFmt(i),price:d.price}));
}

const Tip=({active,payload}:{active?:boolean;payload?:{value:number}[]})=>{
  if(!active||!payload?.length) return null;
  return <div style={{background:C.elevated,border:`1px solid ${C.border}`,borderRadius:8,padding:'5px 10px',fontSize:12,fontWeight:700,color:C.text}}>₹{payload[0].value.toLocaleString('en-IN')}</div>;
};

export function DesktopMarket() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<Metal>('gold');
  const [range, setRange] = useState<Range>('1D');

  const base  = metal==='gold'?15743.86:266.27;
  const vol   = metal==='gold'?120:4;
  const data  = buildData(base,range,vol);
  const meta  = RANGE_META[range];
  const chg   = metal==='gold'?meta.change.gold:meta.change.silver;
  const isUp  = chg>=0;
  const min   = Math.min(...data.map(d=>d.price));
  const max   = Math.max(...data.map(d=>d.price));
  const start = data[0]?.price||base;
  const RANGES:Range[]=['1D','1W','1M','6M','1Y'];

  return (
    <div className="market-page-root">
      <BackHeader title="Market Rates" to="/d/gold" />

      {/* Metal toggle */}
      <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:4,display:'flex',width:360,marginBottom:24}}>
        {([{k:'gold',label:'Gold 24K',price:'₹15,743.86'},{k:'silver',label:'Silver 999',price:'₹266.27'}] as const).map(m=>(
          <button key={m.k} onClick={()=>setMetal(m.k)} style={{flex:1,borderRadius:10,padding:'11px 10px',background:metal===m.k?(m.k==='gold'?'rgba(201,168,76,0.12)':'rgba(192,192,200,0.08)'):'transparent',border:`1px solid ${metal===m.k?(m.k==='gold'?'rgba(201,168,76,0.35)':'rgba(192,192,200,0.2)'):'transparent'}`,cursor:'pointer',display:'flex',alignItems:'center',gap:8}}>
            <div style={{width:18,height:18,borderRadius:9,background:m.k==='gold'?'radial-gradient(circle at 35% 35%,#E8C97A,#C9A84C)':'radial-gradient(circle at 35% 35%,#E0E0E8,#C0C0C8)',flexShrink:0}} />
            <div style={{textAlign:'left'}}>
              <div style={{fontSize:12,fontWeight:700,color:metal===m.k?(m.k==='gold'?C.gold:'#C0C0C8'):C.dim}}>{m.label}</div>
              <div style={{fontSize:11,color:metal===m.k?C.text:C.dim}}>{m.price}</div>
            </div>
          </button>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:20}}>

        {/* ── Left: Price hero + chart ── */}
        <div style={{display:'flex',flexDirection:'column',gap:16}}>

          {/* Price hero */}
          <div style={{background:'linear-gradient(135deg,#141416,#1A1610)',borderRadius:18,border:`1px solid ${C.border}`,padding:'22px 24px',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${metal==='gold'?C.gold:'#C0C0C8'},transparent)`}} />
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16}}>
              <div>
                <div style={{fontSize:11,fontWeight:600,color:C.muted,letterSpacing:1,marginBottom:8}}>CURRENT RATE / GRAM</div>
                <div style={{fontSize:44,fontWeight:900,color:C.text,letterSpacing:-2}}>₹{base.toLocaleString('en-IN',{minimumFractionDigits:2})}</div>
                <div style={{fontSize:12,color:C.dim,marginTop:4}}>{meta.label} performance · incl. GST</div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:8,background:isUp?'rgba(52,199,89,0.1)':'rgba(255,59,48,0.1)',borderRadius:10,padding:'8px 14px',border:`1px solid ${isUp?'rgba(52,199,89,0.25)':'rgba(255,59,48,0.25)'}`}}>
                {isUp?<TrendingUp size={16} color={C.green}/>:<TrendingDown size={16} color={C.red}/>}
                <span style={{fontSize:14,fontWeight:700,color:isUp?C.green:C.red}}>{isUp?'+':''}{chg}%</span>
              </div>
            </div>
            <div style={{height:1,background:C.border,margin:'16px 0'}} />
            <div style={{display:'flex',gap:0}}>
              {[['Buy Rate',`₹${base.toLocaleString('en-IN',{minimumFractionDigits:0})}`,C.green],['Sell Rate',`₹${(metal==='gold'?14755.95:243.45).toLocaleString('en-IN',{minimumFractionDigits:0})}`,C.red],['52W High',`₹${(base*1.22).toFixed(0)}`,C.muted],['52W Low',`₹${(base*0.81).toFixed(0)}`,C.muted]].map(([l,v,col],i)=>(
                <div key={l} style={{flex:1,textAlign:'center',borderLeft:i>0?`1px solid ${C.border}`:'none'}}>
                  <div style={{fontSize:9,fontWeight:600,color:C.dim,letterSpacing:0.6,marginBottom:4}}>{l}</div>
                  <div style={{fontSize:15,fontWeight:700,color:col as string}}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Range + chart */}
          <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:'20px 16px 14px'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,padding:'0 4px'}}>
              <span style={{fontSize:14,fontWeight:700,color:C.text}}>{metal==='gold'?'Gold':'Silver'} Price Chart · {range}</span>
              <div style={{display:'flex',gap:4,background:C.elevated,borderRadius:24,padding:3}}>
                {RANGES.map(r=>(
                  <button key={r} onClick={()=>setRange(r)} style={{position:'relative',padding:'5px 12px',borderRadius:20,border:'none',background:'transparent',cursor:'pointer',fontSize:11,fontWeight:700,color:range===r?'#0A0A0B':C.dim,zIndex:1}}>
                    {range===r&&<motion.div layoutId="mkt-pill" style={{position:'absolute',inset:0,borderRadius:20,background:metal==='gold'?C.gold:'#C0C0C8',zIndex:-1}} transition={SPRING}/>}
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={`${metal}-${range}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.22}}>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={data} margin={{top:5,right:10,left:5,bottom:5}}>
                    <defs>
                      <linearGradient id="mktLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={metal==='gold'?C.gold:'#C0C0C8'} stopOpacity={0.6}/>
                        <stop offset="100%" stopColor={metal==='gold'?C.goldLight:'#E0E0E8'}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="idx" tick={{fill:C.dim,fontSize:10}} axisLine={false} tickLine={false} interval={meta.tickEvery-1} tickFormatter={i=>data[i as number]?.label??''}/>
                    <YAxis domain={['auto','auto']} tick={{fill:C.dim,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`₹${(v/1000).toFixed(0)}k`} width={44}/>
                    <Tooltip content={<Tip/>}/>
                    <ReferenceLine y={start} stroke={C.border} strokeDasharray="3 3"/>
                    <Line type="monotone" dataKey="price" stroke="url(#mktLine)" strokeWidth={2.5} dot={false} activeDot={{r:6,fill:metal==='gold'?C.gold:'#C0C0C8',stroke:C.bg,strokeWidth:2}}/>
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            </AnimatePresence>
            <div style={{display:'flex',justifyContent:'space-between',padding:'10px 8px 0',borderTop:`1px solid ${C.border}`}}>
              <div><div style={{fontSize:9,color:C.dim,marginBottom:2}}>PERIOD HIGH</div><div style={{fontSize:13,fontWeight:700,color:C.green}}>₹{max.toLocaleString('en-IN')}</div></div>
              <div style={{textAlign:'right'}}><div style={{fontSize:9,color:C.dim,marginBottom:2}}>PERIOD LOW</div><div style={{fontSize:13,fontWeight:700,color:C.red}}>₹{min.toLocaleString('en-IN')}</div></div>
            </div>
          </div>

          {/* CTAs */}
          <div style={{display:'flex',gap:12}}>
            <motion.button whileTap={{scale:0.97}} onClick={()=>navigate('/d/sell')} style={{flex:1,height:50,borderRadius:14,border:`1px solid rgba(255,59,48,0.3)`,background:'rgba(255,59,48,0.08)',color:C.red,fontSize:14,fontWeight:700,cursor:'pointer'}}>Sell ↑</motion.button>
            <motion.button whileTap={{scale:0.97}} whileHover={{boxShadow:'0 6px 20px rgba(201,168,76,0.3)'}} onClick={()=>navigate('/d/buy')} style={{flex:2,height:50,borderRadius:14,border:'none',background:C.gold,color:'#0A0A0B',fontSize:14,fontWeight:700,cursor:'pointer'}}>Buy Now →</motion.button>
          </div>
        </div>

        {/* ── Right: Stats + Historical returns ── */}
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:18}}>
            <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:14}}>Market Info</div>
            {[
              ['MCX Spot Price',`₹${base.toLocaleString('en-IN',{minimumFractionDigits:2})}/gm`],
              ['International',metal==='gold'?'$2,387/oz':'$29.42/oz'],
              ['Making Charge','Zero (digital)'],
              ['GST','3% inclusive'],
              ['Updated','18 Jun 2026, 14:32'],
            ].map(([l,v])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                <span style={{fontSize:12,color:C.muted}}>{l}</span>
                <span style={{fontSize:12,fontWeight:600,color:C.text}}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:18}}>
            <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:14}}>Historical Returns</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
              {[
                {p:'1 Day',  r:metal==='gold'?'+1.34%':'+0.82%'},
                {p:'1 Week', r:metal==='gold'?'+2.18%':'+1.57%'},
                {p:'1 Month',r:metal==='gold'?'+4.72%':'+3.29%'},
                {p:'3 Month',r:metal==='gold'?'+6.91%':'+5.44%'},
                {p:'6 Month',r:metal==='gold'?'+9.41%':'+7.14%'},
                {p:'1 Year', r:metal==='gold'?'+17.83%':'+12.36%'},
              ].map(s=>(
                <div key={s.p} style={{background:C.elevated,borderRadius:10,padding:'10px 12px',textAlign:'center'}}>
                  <div style={{fontSize:10,color:C.dim,marginBottom:5}}>{s.p}</div>
                  <div style={{fontSize:14,fontWeight:700,color:C.green}}>{s.r}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PORTFOLIO ────────────────────────────────────────────────
const PH = [{idx:0,m:'Jan',v:198000},{idx:1,m:'Feb',v:210000},{idx:2,m:'Mar',v:205000},{idx:3,m:'Apr',v:218000},{idx:4,m:'May',v:228000},{idx:5,m:'Jun',v:245819}];
const PIE=[{name:'Gold',value:241437,color:C.gold},{name:'Silver',value:4382,color:'#C0C0C8'}];
const ATip=({active,payload}:{active?:boolean;payload?:{value:number}[]})=>{if(!active||!payload?.length)return null;return <div style={{background:C.elevated,border:`1px solid ${C.border}`,borderRadius:8,padding:'5px 10px',fontSize:12,fontWeight:700,color:C.text}}>₹{payload[0].value.toLocaleString('en-IN')}</div>;};

export function DesktopPortfolio() {
  const navigate=useNavigate();
  const [range,setRange]=useState('6M');

  const holdings=[
    {metal:'Gold 24K',gm:2.48,value:241437,cost:229018,color:C.gold,circle:'radial-gradient(circle at 35% 35%,#E8C97A,#C9A84C)',change:+5.42,txCount:6},
    {metal:'Silver 999',gm:18,value:4382,cost:4200,color:'#C0C0C8',circle:'radial-gradient(circle at 35% 35%,#E0E0E8,#C0C0C8)',change:+4.33,txCount:1},
  ];

  return (
    <div className="market-page-root">
      <BackHeader title="Portfolio Details" to="/d/gold" />

      {/* Stats row */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:24}}>
        {[
          {l:'Total Value',    v:'₹2,45,819', sub:'+5.3% all time',  color:C.gold},
          {l:'Total Invested', v:'₹2,33,218', sub:'Across 12 orders',color:C.text},
          {l:"Today's P&L",   v:'+₹3,241',   sub:'+1.34%',          color:C.green},
          {l:'XIRR',           v:'14.2%',      sub:'Annualized return',color:C.green},
        ].map(s=>(
          <div key={s.l} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'16px 18px'}}>
            <div style={{fontSize:10,color:C.muted,marginBottom:8,fontWeight:600}}>{s.l}</div>
            <div style={{fontSize:22,fontWeight:800,color:s.color,marginBottom:3}}>{s.v}</div>
            <div style={{fontSize:11,color:C.dim}}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20,marginBottom:20}}>

        {/* Chart */}
        <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:'20px 16px 14px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14,padding:'0 4px'}}>
            <span style={{fontSize:14,fontWeight:700,color:C.text}}>Portfolio Growth</span>
            <div style={{display:'flex',gap:4,background:C.elevated,borderRadius:20,padding:3}}>
              {['3M','6M','1Y'].map(r=>(
                <button key={r} onClick={()=>setRange(r)} style={{position:'relative',padding:'4px 12px',borderRadius:18,border:'none',background:'transparent',cursor:'pointer',fontSize:11,fontWeight:700,color:range===r?'#0A0A0B':C.dim,zIndex:1}}>
                  {range===r&&<motion.div layoutId="port-pill" style={{position:'absolute',inset:0,borderRadius:18,background:C.gold,zIndex:-1}} transition={SPRING}/>}
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={PH} margin={{top:4,right:8,left:0,bottom:0}}>
              <defs><linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.gold} stopOpacity={0.3}/><stop offset="95%" stopColor={C.gold} stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="idx" tick={{fill:C.dim,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={i=>PH[i as number]?.m??''}/>
              <YAxis hide domain={['auto','auto']}/>
              <Tooltip content={<ATip/>}/>
              <Area type="monotone" dataKey="v" stroke={C.gold} strokeWidth={2} fill="url(#portGrad)" dot={false} activeDot={{r:5,fill:C.gold,stroke:C.bg,strokeWidth:2}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Allocation */}
        <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:14}}>Allocation</div>
          <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:16}}>
            <PieChart width={100} height={100}>
              <Pie data={PIE} cx={50} cy={50} innerRadius={28} outerRadius={46} dataKey="value" strokeWidth={0}>
                {PIE.map(e=><Cell key={e.name} fill={e.color}/>)}
              </Pie>
            </PieChart>
            <div style={{flex:1}}>
              {PIE.map(d=>(
                <div key={d.name} style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
                  <div style={{display:'flex',alignItems:'center',gap:7}}>
                    <div style={{width:9,height:9,borderRadius:'50%',background:d.color}}/>
                    <span style={{fontSize:12,color:C.muted}}>{d.name}</span>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontSize:12,fontWeight:700,color:C.text}}>₹{d.value.toLocaleString('en-IN')}</div>
                    <div style={{fontSize:10,color:C.dim}}>{((d.value/245819)*100).toFixed(1)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* SIP */}
          <div style={{background:'rgba(52,199,89,0.06)',borderRadius:10,border:'1px solid rgba(52,199,89,0.2)',padding:'10px 12px'}}>
            <div style={{fontSize:11,fontWeight:700,color:C.green,marginBottom:2}}>SIP Active</div>
            <div style={{fontSize:12,color:C.muted}}>₹500/month · Next: 1 Jul 2026</div>
          </div>
        </div>
      </div>

      {/* Holdings table */}
      <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:22,marginBottom:20}}>
        <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:16}}>Holdings</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:14}}>
          {holdings.map(h=>(
            <div key={h.metal} style={{background:C.elevated,borderRadius:14,border:`1px solid ${C.border}`,padding:18}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{width:36,height:36,borderRadius:10,background:h.circle}}/>
                  <div>
                    <div style={{fontSize:14,fontWeight:700,color:C.text}}>{h.metal}</div>
                    <div style={{fontSize:12,color:C.muted}}>{h.gm} gm · {h.txCount} transactions</div>
                  </div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontSize:18,fontWeight:800,color:C.text}}>₹{h.value.toLocaleString('en-IN')}</div>
                  <div style={{fontSize:12,fontWeight:600,color:C.green}}>+{h.change}%</div>
                </div>
              </div>
              <div style={{height:1,background:C.border,marginBottom:12}}/>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                {[['Avg Buy',`₹${Math.round(h.cost/h.gm).toLocaleString('en-IN')}/g`],['Invested',`₹${h.cost.toLocaleString('en-IN')}`],['P&L',`+₹${(h.value-h.cost).toLocaleString('en-IN')}`]].map(([l,v],i)=>(
                  <div key={l} style={{textAlign:i===2?'right':i===1?'center':'left'}}>
                    <div style={{fontSize:9,color:C.dim,marginBottom:3}}>{l}</div>
                    <div style={{fontSize:13,fontWeight:700,color:i===2?C.green:C.text}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{display:'flex',gap:12}}>
        <motion.button whileTap={{scale:0.96}} onClick={()=>navigate('/d/buy')} style={{flex:1,height:46,borderRadius:13,background:'rgba(201,168,76,0.12)',border:'1px solid rgba(201,168,76,0.3)',color:C.gold,fontSize:13,fontWeight:700,cursor:'pointer'}}>Buy More</motion.button>
        <motion.button whileTap={{scale:0.96}} onClick={()=>navigate('/d/sell')} style={{flex:1,height:46,borderRadius:13,background:'rgba(52,199,89,0.1)',border:'1px solid rgba(52,199,89,0.25)',color:C.green,fontSize:13,fontWeight:700,cursor:'pointer'}}>Sell</motion.button>
        <motion.button whileTap={{scale:0.96}} onClick={()=>navigate('/d/delivery')} style={{flex:1,height:46,borderRadius:13,background:C.elevated,border:`1px solid ${C.border}`,color:C.muted,fontSize:13,fontWeight:700,cursor:'pointer'}}>Deliver</motion.button>
        <motion.button whileTap={{scale:0.96}} onClick={()=>navigate('/d/transactions')} style={{flex:1,height:46,borderRadius:13,background:C.elevated,border:`1px solid ${C.border}`,color:C.muted,fontSize:13,fontWeight:700,cursor:'pointer'}}>History</motion.button>
      </div>
    </div>
  );
}

// ─── TRANSACTIONS ─────────────────────────────────────────────
const TX=[
  {id:'TXN2406181432',type:'buy', metal:'Gold',  gm:1.0, amount:16216,rate:15744,date:'18 Jun 2026',time:'14:32'},
  {id:'SLL2406141435',type:'sell',metal:'Gold',  gm:1.0, amount:14608,rate:14755,date:'14 Jun 2026',time:'14:35'},
  {id:'TXN2406101210',type:'buy', metal:'Silver',gm:18.0,amount:4914, rate:266,  date:'10 Jun 2026',time:'12:10'},
  {id:'TXN2405281844',type:'buy', metal:'Gold',  gm:0.5, amount:7872, rate:15460,date:'28 May 2026',time:'18:44'},
  {id:'TXN2405150930',type:'buy', metal:'Gold',  gm:0.5, amount:7800, rate:15300,date:'15 May 2026',time:'09:30'},
  {id:'SLL2405020715',type:'sell',metal:'Gold',  gm:0.5, amount:7350, rate:14900,date:'02 May 2026',time:'07:15'},
  {id:'TXN2404201100',type:'buy', metal:'Gold',  gm:1.0, amount:15120,rate:14968,date:'20 Apr 2026',time:'11:00'},
  {id:'TXN2403151530',type:'buy', metal:'Gold',  gm:0.1, amount:1480, rate:14450,date:'15 Mar 2026',time:'15:30'},
  {id:'SLL2402280900',type:'sell',metal:'Silver',gm:10.0,amount:2430, rate:243,  date:'28 Feb 2026',time:'09:00'},
  {id:'TXN2402100800',type:'buy', metal:'Gold',  gm:0.5, amount:7200, rate:14100,date:'10 Feb 2026',time:'08:00'},
  {id:'TXN2401151200',type:'buy', metal:'Silver',gm:28.0,amount:7280, rate:260,  date:'15 Jan 2026',time:'12:00'},
  {id:'TXN2312201430',type:'buy', metal:'Gold',  gm:0.1, amount:1390, rate:13900,date:'20 Dec 2025',time:'14:30'},
];

function dlCSV(){const h='ID,Type,Metal,Grams,Amount,Rate,Date,Status\n';const r=TX.map(t=>`${t.id},${t.type},${t.metal},${t.gm},${t.amount},${t.rate},${t.date},success`).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h+r],{type:'text/csv'}));a.download='Gold_Statement.csv';a.click();}

export function DesktopTransactions() {
  const [filter,setFilter]=useState<'all'|'buy'|'sell'>('all');
  const [search,setSearch]=useState('');
  const [expanded,setExpanded]=useState<string|null>(null);

  const filtered=TX.filter(t=>(filter==='all'||t.type===filter)&&(search===''||t.metal.toLowerCase().includes(search.toLowerCase())||t.id.toLowerCase().includes(search.toLowerCase())));
  const totalBought=TX.filter(t=>t.type==='buy').reduce((s,t)=>s+t.amount,0);
  const totalSold=TX.filter(t=>t.type==='sell').reduce((s,t)=>s+t.amount,0);

  return (
    <div className="tx-page-root">
      <BackHeader title="All Transactions" to="/d/gold"/>

      {/* Summary + Search in same row */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 340px',gap:14,marginBottom:24}}>
        <div style={{background:'rgba(52,199,89,0.08)',borderRadius:14,border:'1px solid rgba(52,199,89,0.2)',padding:'14px 18px'}}>
          <div style={{fontSize:9,fontWeight:700,color:C.dim,letterSpacing:0.8,marginBottom:6}}>TOTAL BOUGHT</div>
          <div style={{fontSize:22,fontWeight:800,color:C.green}}>₹{totalBought.toLocaleString('en-IN')}</div>
          <div style={{fontSize:11,color:C.dim}}>{TX.filter(t=>t.type==='buy').length} orders</div>
        </div>
        <div style={{background:'rgba(255,59,48,0.07)',borderRadius:14,border:'1px solid rgba(255,59,48,0.18)',padding:'14px 18px'}}>
          <div style={{fontSize:9,fontWeight:700,color:C.dim,letterSpacing:0.8,marginBottom:6}}>TOTAL SOLD</div>
          <div style={{fontSize:22,fontWeight:800,color:C.red}}>₹{totalSold.toLocaleString('en-IN')}</div>
          <div style={{fontSize:11,color:C.dim}}>{TX.filter(t=>t.type==='sell').length} orders</div>
        </div>
        <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'14px 18px'}}>
          <div style={{fontSize:9,fontWeight:700,color:C.dim,letterSpacing:0.8,marginBottom:6}}>NET P&L</div>
          <div style={{fontSize:22,fontWeight:800,color:C.green}}>+₹12,419</div>
          <div style={{fontSize:11,color:C.dim}}>5.3% returns</div>
        </div>
        <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'14px 18px',display:'flex',flexDirection:'column',gap:8}}>
          <div style={{background:C.elevated,borderRadius:9,border:`1px solid ${C.border}`,height:36,display:'flex',alignItems:'center',padding:'0 10px',gap:7}}>
            <Search size={13} color={C.dim}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" style={{flex:1,background:'transparent',border:'none',outline:'none',fontSize:13,color:C.text,fontFamily:'inherit'}}/>
            {search&&<button onClick={()=>setSearch('')} style={{background:'none',border:'none',cursor:'pointer',padding:0}}><X size={12} color={C.dim}/></button>}
          </div>
          <motion.button whileTap={{scale:0.97}} onClick={dlCSV} style={{height:34,borderRadius:9,background:C.elevated,border:`1px solid ${C.border}`,color:C.muted,fontSize:12,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
            <Download size={13} color={C.muted}/> Download CSV
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <div style={{display:'flex',gap:8,marginBottom:16}}>
        {(['all','buy','sell'] as const).map(f=>(
          <motion.button key={f} whileTap={{scale:0.92}} onClick={()=>setFilter(f)}
            style={{padding:'7px 18px',borderRadius:20,background:filter===f?(f==='sell'?'rgba(255,59,48,0.1)':f==='buy'?'rgba(52,199,89,0.1)':'rgba(201,168,76,0.1)'):C.elevated,border:`1px solid ${filter===f?(f==='sell'?'rgba(255,59,48,0.3)':f==='buy'?'rgba(52,199,89,0.3)':'rgba(201,168,76,0.3)'):C.border}`,cursor:'pointer',fontSize:12,fontWeight:700,color:filter===f?(f==='sell'?C.red:f==='buy'?C.green:C.gold):C.dim}}>
            {f==='all'?`All (${TX.length})`:f==='buy'?`↓ Buy (${TX.filter(t=>t.type==='buy').length})`:`↑ Sell (${TX.filter(t=>t.type==='sell').length})`}
          </motion.button>
        ))}
        <span style={{marginLeft:'auto',fontSize:11,color:C.dim,alignSelf:'center'}}>{filtered.length} records</span>
      </div>

      {/* Table header */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 80px 100px 120px 80px 80px 80px',gap:0,padding:'8px 16px',background:C.elevated,borderRadius:'10px 10px 0 0',border:`1px solid ${C.border}`,borderBottom:'none'}}>
        {['Transaction','Type','Metal','Amount','Quantity','Rate','Status'].map(h=>(
          <div key={h} style={{fontSize:10,fontWeight:700,color:C.dim,letterSpacing:0.8}}>{h}</div>
        ))}
      </div>

      {/* Rows */}
      <div style={{border:`1px solid ${C.border}`,borderRadius:'0 0 12px 12px',overflow:'hidden'}}>
        {filtered.map((tx,i)=>(
          <div key={tx.id}>
            <div onClick={()=>setExpanded(expanded===tx.id?null:tx.id)} style={{display:'grid',gridTemplateColumns:'1fr 80px 100px 120px 80px 80px 80px',gap:0,padding:'13px 16px',background:expanded===tx.id?'rgba(201,168,76,0.04)':i%2===0?C.card:'rgba(20,20,22,0.5)',borderBottom:`1px solid ${C.border}`,cursor:'pointer',transition:'background 0.15s'}}>
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{tx.date}</div>
                <div style={{fontSize:10,color:C.dim}}>{tx.id}</div>
              </div>
              <div><div style={{display:'inline-block',background:tx.type==='buy'?'rgba(52,199,89,0.1)':'rgba(255,59,48,0.1)',borderRadius:5,padding:'2px 8px'}}><span style={{fontSize:10,fontWeight:700,color:tx.type==='buy'?C.green:C.red}}>{tx.type==='buy'?'↓ BUY':'↑ SELL'}</span></div></div>
              <div style={{fontSize:13,fontWeight:600,color:C.text}}>{tx.metal}</div>
              <div style={{fontSize:13,fontWeight:700,color:tx.type==='sell'?C.green:C.text}}>{tx.type==='buy'?'-':'+'}₹{tx.amount.toLocaleString('en-IN')}</div>
              <div style={{fontSize:12,color:C.muted}}>{tx.gm}g</div>
              <div style={{fontSize:12,color:C.muted}}>₹{tx.rate.toLocaleString('en-IN')}</div>
              <div style={{display:'flex',alignItems:'center',gap:4}}><div style={{width:6,height:6,borderRadius:3,background:C.green}}/><span style={{fontSize:10,color:C.green}}>Success</span></div>
            </div>
            <AnimatePresence>
              {expanded===tx.id&&(
                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} style={{overflow:'hidden',background:'rgba(201,168,76,0.03)',borderBottom:`1px solid ${C.border}`}}>
                  <div style={{padding:'10px 16px',display:'flex',gap:20}}>
                    {[['Full ID',tx.id],['Date & Time',`${tx.date} · ${tx.time}`],['Quantity',`${tx.gm} gm`],['Rate',`₹${tx.rate}/g`],['Status','✓ Success']].map(([l,v])=>(
                      <div key={l}><div style={{fontSize:9,color:C.dim,marginBottom:2}}>{l}</div><div style={{fontSize:12,fontWeight:600,color:C.text}}>{v}</div></div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        {filtered.length===0&&<div style={{padding:'40px',textAlign:'center',color:C.dim,fontSize:13}}>No transactions found</div>}
      </div>
    </div>
  );
}
