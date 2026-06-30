import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  TrendingUp, ChevronRight, RefreshCw,
  ArrowDownCircle, ArrowUpCircle, Package, Clock, Star,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const SPRING = { type: 'spring', stiffness: 400, damping: 30 } as const;

const BANNERS = [
  { id: 0, emoji: '🎁', title: 'Zero Making Charges', sub: 'On your first physical delivery order', badge: 'LIMITED', bg: 'linear-gradient(135deg,#1A1208,#2A1F0A)', border: 'rgba(201,168,76,0.35)', badgeBg: C.gold },
  { id: 1, emoji: '📅', title: 'SIP from ₹100/month',  sub: 'Auto-invest in gold every month',        badge: 'NEW',     bg: 'linear-gradient(135deg,#081408,#0A2610)', border: 'rgba(52,199,89,0.35)',   badgeBg: C.green },
  { id: 2, emoji: '💌', title: 'Refer & Earn ₹500',    sub: 'Get ₹500 gold for every referral',       badge: 'HOT',     bg: 'linear-gradient(135deg,#18080A,#260A0F)', border: 'rgba(255,107,157,0.35)',badgeBg: '#FF6B9D' },
];

const MINI_CHART = [
  { idx: 0, m: 'Jan', v: 198000 },
  { idx: 1, m: 'Feb', v: 210000 },
  { idx: 2, m: 'Mar', v: 205000 },
  { idx: 3, m: 'Apr', v: 218000 },
  { idx: 4, m: 'May', v: 228000 },
  { idx: 5, m: 'Jun', v: 245819 },
];

const TX_RECENT = [
  { id: 'TXN2406181432', type: 'buy',  metal: 'Gold',   gm: 1.0,  amount: 16216, date: '18 Jun', time: '14:32' },
  { id: 'SLL2406141435', type: 'sell', metal: 'Gold',   gm: 1.0,  amount: 14608, date: '14 Jun', time: '14:35' },
  { id: 'TXN2406101210', type: 'buy',  metal: 'Silver', gm: 18.0, amount: 4914,  date: '10 Jun', time: '12:10' },
  { id: 'TXN2405281844', type: 'buy',  metal: 'Gold',   gm: 0.5,  amount: 7872,  date: '28 May', time: '18:44' },
  { id: 'SLL2405020715', type: 'sell', metal: 'Gold',   gm: 0.5,  amount: 7350,  date: '02 May', time: '07:15' },
];

const PRODUCTS = [
  { name: 'Augmont 5g Gold Coin',  wt: '5g · 24K',   price: '₹78,719',   emoji: '🪙', badge: 'BESTSELLER', badgeBg: C.gold,    rating: 4.9 },
  { name: 'Augmont 1g Gold Coin',  wt: '1g · 24K',   price: '₹15,744',   emoji: '🪙', badge: null,          badgeBg: '',        rating: 4.8 },
  { name: 'Augmont 10g Gold Bar',  wt: '10g · 24K',  price: '₹1,57,439', emoji: '🔶', badge: 'PREMIUM',     badgeBg: '#9B7FD4', rating: 4.8 },
  { name: 'Silver 100g Bar',       wt: '100g · 999', price: '₹26,627',   emoji: '🔘', badge: 'POPULAR',     badgeBg: C.green,   rating: 4.7 },
  { name: 'Augmont 2g Gold Coin',  wt: '2g · 24K',   price: '₹31,488',   emoji: '🪙', badge: null,          badgeBg: '',        rating: 4.7 },
  { name: 'Gold–Silver Gift Set',  wt: '1g+10g',     price: '₹18,407',   emoji: '🎁', badge: '🎁 GIFT',     badgeBg: '#FF6B9D', rating: 4.9 },
];

function useCountUp(target: number, duration = 1000) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const raf = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

const ChartTip = ({ active, payload }: { active?: boolean; payload?: { value: number }[] }) => {
  if (!active || !payload?.length) return null;
  return <div style={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, color: C.text }}>₹{payload[0].value.toLocaleString('en-IN')}</div>;
};

export default function DesktopGoldDashboard() {
  const navigate = useNavigate();
  const [bannerIdx, setBannerIdx] = useState(0);
  const portfolio = useCountUp(245819);

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i + 1) % BANNERS.length), 3800);
    return () => clearInterval(t);
  }, []);

  const b = BANNERS[bannerIdx];

  return (
    /* height:100% + overflow:hidden fills <main> exactly — no page scroll */
    <div className="dash-root">

      {/* COMPACT HEADER — flexShrink:0, never grows */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: C.text, letterSpacing: -0.5 }}>Gold Dashboard</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: C.card, border: `1px solid ${C.border}`, borderRadius: 7, padding: '3px 9px' }}>
            <div className="live-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: C.green }} />
            <span style={{ fontSize: 10, fontWeight: 600, color: C.green }}>Live · 14:32</span>
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.93 }} style={{ width: 28, height: 28, borderRadius: 8, background: C.card, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <RefreshCw size={12} color={C.muted} />
        </motion.button>
      </div>

      {/* STATS ROW — 4 cards, compact, flexShrink:0 */}
      <div className="dash-stats">
        {[
          { label: 'Portfolio Value', value: `₹${portfolio.toLocaleString('en-IN')}`, sub: '+₹3,241 today',     color: C.gold    },
          { label: 'Gold 24K',        value: '2.4800 gm',                              sub: '≈ ₹39,042',         color: C.gold    },
          { label: 'Silver 999',      value: '18.000 gm',                              sub: '≈ ₹4,382',          color: '#C0C0C8' },
          { label: 'All-time P&L',    value: '+₹12,419',                               sub: '5.3% · XIRR 14.2%', color: C.green   },
        ].map(s => (
          <div key={s.label} style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 12px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${s.color}40,${s.color}80,${s.color}40)` }} />
            <div style={{ fontSize: 8, fontWeight: 700, color: C.dim, letterSpacing: 0.7, marginBottom: 3 }}>{s.label.toUpperCase()}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: s.color, letterSpacing: -0.5, marginBottom: 2 }}>{s.value}</div>
            <div style={{ fontSize: 10, color: C.dim }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* MAIN GRID — flex:1 + min-height:0 = fills remaining space, never overflows */}
      <div className="dash-grid">

        {/* ── LEFT: Portfolio card + Chart + Banner ── */}
        <div className="dash-col">

          {/* Portfolio hero */}
          <div style={{ flexShrink: 0, background: 'linear-gradient(145deg,#141416,#1A1610)', borderRadius: 12, border: `1px solid ${C.border}`, padding: '12px 13px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.gold},${C.goldLight},${C.gold},transparent)` }} />
            <div style={{ fontSize: 8, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 5 }}>TOTAL PORTFOLIO VALUE</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.text, letterSpacing: -1, marginBottom: 3 }}>₹{portfolio.toLocaleString('en-IN')}<span style={{ fontSize: 15, fontWeight: 600 }}>.40</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
              <TrendingUp size={11} color={C.green} />
              <span style={{ fontSize: 10, fontWeight: 600, color: C.green }}>+₹3,241.20 (1.34%) today</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ flex: 1, background: 'rgba(201,168,76,0.07)', borderRadius: 7, padding: '7px 9px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 6, background: 'radial-gradient(circle at 35% 35%,#E8C97A,#C9A84C)' }} />
                  <span style={{ fontSize: 7, fontWeight: 700, color: C.muted }}>GOLD</span>
                  <div style={{ background: 'rgba(201,168,76,0.2)', borderRadius: 3, padding: '1px 3px' }}><span style={{ fontSize: 6, fontWeight: 800, color: C.gold }}>24K</span></div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>2.4800 gm</div>
                <div style={{ fontSize: 9, color: C.muted }}>₹39,042</div>
              </div>
              <div style={{ flex: 1, background: C.elevated, borderRadius: 7, padding: '7px 9px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 6, background: 'radial-gradient(circle at 35% 35%,#E0E0E8,#C0C0C8)' }} />
                  <span style={{ fontSize: 7, fontWeight: 700, color: C.muted }}>SILVER</span>
                  <div style={{ background: 'rgba(192,192,200,0.15)', borderRadius: 3, padding: '1px 3px' }}><span style={{ fontSize: 6, fontWeight: 800, color: '#C0C0C8' }}>999</span></div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>18.000 gm</div>
                <div style={{ fontSize: 9, color: C.muted }}>₹4,382</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, paddingTop: 7, borderTop: `1px solid ${C.border}` }}>
              {[['Invested','₹2,33,218',C.muted],['Returns','+₹12,419',C.green],['XIRR','14.2%',C.gold]].map(([l,v,c],i)=>(
                <div key={l} style={{ flex:1, textAlign: i===2?'right':i===1?'center':'left' }}>
                  <div style={{ fontSize:7, color:C.dim, marginBottom:1 }}>{l}</div>
                  <div style={{ fontSize:11, fontWeight:700, color:c as string }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart — flex:1 fills remaining column space */}
          <div style={{ flex: 1, minHeight: 0, background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '10px 10px 8px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexShrink: 0 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>Portfolio Growth</span>
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/d/portfolio')} style={{ display: 'flex', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: C.gold }}>Details</span>
                <ChevronRight size={10} color={C.gold} />
              </motion.button>
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MINI_CHART} margin={{ top: 2, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.gold} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={C.gold} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="idx" tick={{ fill: C.dim, fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={i => MINI_CHART[i as number]?.m ?? ''} />
                  <YAxis hide domain={['auto','auto']} />
                  <Tooltip content={<ChartTip />} />
                  <Area type="monotone" dataKey="v" stroke={C.gold} strokeWidth={2} fill="url(#dg)" dot={false} activeDot={{ r: 4, fill: C.gold, stroke: C.bg, strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Banner */}
          <AnimatePresence mode="wait">
            <motion.div key={b.id} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-10 }} transition={{ duration:0.22 }}
              style={{ flexShrink:0, background:b.bg, borderRadius:10, border:`1px solid ${b.border}`, padding:'8px 11px', display:'flex', alignItems:'center', gap:9, cursor:'pointer', position:'relative', overflow:'hidden' }}>
              <motion.span animate={{ rotate:[0,-5,5,0] }} transition={{ duration:0.4, delay:0.1 }} style={{ fontSize:18, flexShrink:0 }}>{b.emoji}</motion.span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.text }}>{b.title}</div>
                <div style={{ fontSize:9, color:C.muted }}>{b.sub}</div>
              </div>
              <div style={{ background:b.badgeBg, borderRadius:4, padding:'2px 5px', flexShrink:0 }}>
                <span style={{ fontSize:7, fontWeight:800, color:'#0A0A0B' }}>{b.badge}</span>
              </div>
              <div style={{ display:'flex', gap:4, flexShrink:0 }}>
                {BANNERS.map((_,i)=>(
                  <motion.button key={i} onClick={()=>setBannerIdx(i)} animate={{ width:i===bannerIdx?10:4, background:i===bannerIdx?C.gold:C.border }} transition={SPRING} style={{ height:3, borderRadius:2, border:'none', padding:0, cursor:'pointer' }} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── CENTER: Actions + Products + Transactions ── */}
        <div className="dash-col">

          {/* Quick Actions 2×2 */}
          <div style={{ flexShrink:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px' }}>
            <div style={{ fontSize:8, fontWeight:700, color:C.dim, letterSpacing:0.8, marginBottom:8 }}>QUICK ACTIONS</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {[
                { label:'Buy Gold',  sub:'Invest now',  path:'/d/buy',          bg:'rgba(201,168,76,0.1)',  border:'rgba(201,168,76,0.3)', icon:<ArrowDownCircle size={16} color={C.gold} /> },
                { label:'Sell Gold', sub:'Cash out',   path:'/d/sell',         bg:'rgba(52,199,89,0.1)',   border:'rgba(52,199,89,0.25)', icon:<ArrowUpCircle size={16} color={C.green} /> },
                { label:'Delivery',  sub:'7–10 days',  path:'/d/delivery',     bg:C.elevated,              border:C.border,               icon:<Package size={16} color={C.muted} /> },
                { label:'History',   sub:'All records', path:'/d/transactions', bg:C.elevated,              border:C.border,               icon:<Clock size={16} color={C.muted} /> },
              ].map((a,i)=>(
                <motion.button key={a.label} initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*0.04 }} whileHover={{ y:-1 }} whileTap={{ scale:0.93 }} onClick={()=>navigate(a.path)}
                  style={{ background:a.bg, borderRadius:9, padding:'8px 9px', border:`1px solid ${a.border}`, display:'flex', alignItems:'center', gap:8, cursor:'pointer', textAlign:'left' }}>
                  {a.icon}
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.text, lineHeight:1.2 }}>{a.label}</div>
                    <div style={{ fontSize:9, color:C.muted }}>{a.sub}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Products 3-col compact grid */}
          <div style={{ flexShrink:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <span style={{ fontSize:11, fontWeight:700, color:C.text }}>Products</span>
              <motion.button whileTap={{ scale:0.95 }} onClick={()=>navigate('/d/product')} style={{ display:'flex', alignItems:'center', gap:3, background:'none', border:'none', cursor:'pointer', padding:0 }}>
                <span style={{ fontSize:10, fontWeight:600, color:C.gold }}>View All</span>
                <ChevronRight size={10} color={C.gold} />
              </motion.button>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:6 }}>
              {PRODUCTS.slice(0,6).map(p=>(
                <motion.button key={p.name} whileHover={{ y:-2 }} whileTap={{ scale:0.97 }} onClick={()=>navigate('/d/product')}
                  style={{ background:C.elevated, borderRadius:9, padding:'7px 8px', border:`1px solid ${C.border}`, display:'flex', flexDirection:'column', alignItems:'flex-start', gap:4, cursor:'pointer', textAlign:'left' }}>
                  <div style={{ width:26, height:26, borderRadius:7, background:'linear-gradient(135deg,#1A1208,#2A1F0A)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, flexShrink:0, position:'relative' }}>
                    {p.emoji}
                    {p.badge && <div style={{ position:'absolute', top:-2, right:-2, background:p.badgeBg, borderRadius:3, padding:'1px 3px' }}><span style={{ fontSize:5, fontWeight:800, color:'#0A0A0B' }}>{p.badge}</span></div>}
                  </div>
                  <div style={{ minWidth:0, width:'100%' }}>
                    <div style={{ fontSize:9, fontWeight:600, color:C.text, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginBottom:1 }}>{p.name}</div>
                    <div style={{ fontSize:10, fontWeight:700, color:C.gold }}>{p.price}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Transactions — flex:1, show all entries */}
          <div style={{ flex:1, minHeight:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px', display:'flex', flexDirection:'column' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8, flexShrink:0 }}>
              <span style={{ fontSize:11, fontWeight:700, color:C.text }}>Recent Transactions</span>
              <motion.button whileTap={{ scale:0.95 }} onClick={()=>navigate('/d/transactions')} style={{ display:'flex', alignItems:'center', gap:2, background:'none', border:'none', cursor:'pointer', padding:0 }}>
                <span style={{ fontSize:10, color:C.gold }}>View All</span>
                <ChevronRight size={9} color={C.gold} />
              </motion.button>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 60px 100px 60px 50px', gap:0, padding:'4px 8px', background:C.elevated, borderRadius:7, marginBottom:4, flexShrink:0 }}>
              {['Metal','Grams','Amount','Type','Date'].map(h=><div key={h} style={{ fontSize:8, fontWeight:700, color:C.dim, letterSpacing:0.5 }}>{h}</div>)}
            </div>
            <div style={{ flex:1, minHeight:0, overflowY:'auto', scrollbarWidth:'none' }}>
              {TX_RECENT.map(tx=>(
                <div key={tx.id} style={{ display:'grid', gridTemplateColumns:'1fr 60px 100px 60px 50px', gap:0, padding:'6px 8px', borderBottom:`1px solid ${C.border}`, alignItems:'center' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                    <div style={{ width:20, height:20, borderRadius:6, background:tx.type==='buy'?'rgba(52,199,89,0.1)':'rgba(255,59,48,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, flexShrink:0 }}>
                      {tx.metal==='Gold'?'🪙':'🔘'}
                    </div>
                    <span style={{ fontSize:11, fontWeight:600, color:C.text }}>{tx.metal}</span>
                  </div>
                  <div style={{ fontSize:10, color:C.muted }}>{tx.gm}g</div>
                  <div style={{ fontSize:11, fontWeight:700, color:tx.type==='sell'?C.green:C.text }}>{tx.type==='buy'?'-':'+'}₹{tx.amount.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize:9, fontWeight:600, color:tx.type==='buy'?C.green:C.red, background:tx.type==='buy'?'rgba(52,199,89,0.1)':'rgba(255,59,48,0.1)', borderRadius:4, padding:'1px 5px', width:'fit-content' }}>{tx.type.toUpperCase()}</div>
                  <div style={{ fontSize:10, color:C.dim }}>{tx.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: Rates + Redeem + Trust ── */}
        <div className="dash-col">

          {/* Live Rates */}
          <div style={{ flexShrink:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                <div className="live-dot" style={{ width:5, height:5, borderRadius:'50%', background:C.green }} />
                <span style={{ fontSize:11, fontWeight:700, color:C.text }}>Live Rates</span>
              </div>
              <motion.button whileTap={{ scale:0.95 }} onClick={()=>navigate('/d/market')} style={{ display:'flex', alignItems:'center', gap:3, background:'none', border:'none', cursor:'pointer', padding:0 }}>
                <span style={{ fontSize:10, fontWeight:600, color:C.gold }}>Charts</span>
                <ChevronRight size={10} color={C.gold} />
              </motion.button>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {[
                { metal:'GOLD 24K',   buy:'₹15,743', sell:'₹14,755', chg:'+1.34%', color:C.gold,    circle:'radial-gradient(circle at 35% 35%,#E8C97A,#C9A84C)', border:'rgba(201,168,76,0.2)' },
                { metal:'SILVER 999', buy:'₹266',    sell:'₹243',    chg:'+0.82%', color:'#C0C0C8', circle:'radial-gradient(circle at 35% 35%,#E0E0E8,#C0C0C8)', border:'rgba(192,192,200,0.12)' },
              ].map(r=>(
                <motion.div key={r.metal} whileHover={{ scale:1.01 }} onClick={()=>navigate('/d/market')}
                  style={{ background:C.elevated, borderRadius:9, border:`1px solid ${r.border}`, padding:'9px 10px', cursor:'pointer' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:5, marginBottom:6 }}>
                    <div style={{ width:13, height:13, borderRadius:7, background:r.circle }} />
                    <span style={{ fontSize:9, fontWeight:700, color:r.color }}>{r.metal}</span>
                    <div style={{ marginLeft:'auto', background:'rgba(52,199,89,0.1)', borderRadius:4, padding:'1px 5px' }}>
                      <span style={{ fontSize:9, fontWeight:700, color:C.green }}>{r.chg}</span>
                    </div>
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div>
                      <div style={{ fontSize:7, fontWeight:700, color:C.green, letterSpacing:0.6 }}>BUY</div>
                      <div style={{ fontSize:15, fontWeight:800, color:C.text }}>{r.buy}</div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:7, fontWeight:700, color:C.red, letterSpacing:0.6 }}>SELL</div>
                      <div style={{ fontSize:12, fontWeight:700, color:C.text }}>{r.sell}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Redeem */}
          <div style={{ flexShrink:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px' }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.text, marginBottom:8 }}>Redeem Gold</div>
            <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
              {[
                { label:'Sell for Cash',     sub:'1–2 days to bank',   path:'/d/sell',      bg:'linear-gradient(135deg,#091408,#0C2010)', border:'rgba(52,199,89,0.28)',   icon:'₹', iconColor:C.green,   badge:'INSTANT' },
                { label:'Physical Delivery', sub:'7–10 days delivery', path:'/d/delivery',  bg:'linear-gradient(135deg,#14100A,#201608)', border:'rgba(201,168,76,0.25)',  icon:'🚚', iconColor:C.gold,    badge:'7-10d' },
                { label:'Jewellery Exchange',sub:'Partner jewellers',  path:'/d/jewellery', bg:'linear-gradient(135deg,#12091A,#1A0D24)', border:'rgba(191,90,242,0.18)', icon:'💎', iconColor:'#BF5AF2', badge:'BETA' },
              ].map(opt=>(
                <motion.button key={opt.label} whileHover={{ x:2 }} whileTap={{ scale:0.97 }} onClick={()=>navigate(opt.path)}
                  style={{ background:opt.bg, borderRadius:9, padding:'8px 10px', border:`1px solid ${opt.border}`, display:'flex', alignItems:'center', gap:9, cursor:'pointer', textAlign:'left' }}>
                  <div style={{ width:26, height:26, borderRadius:7, background:`${opt.iconColor}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, flexShrink:0 }}>
                    <span style={{ color:opt.iconColor, fontWeight:700 }}>{opt.icon}</span>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:11, fontWeight:700, color:C.text }}>{opt.label}</div>
                    <div style={{ fontSize:9, color:C.muted }}>{opt.sub}</div>
                  </div>
                  <div style={{ background:`${opt.iconColor}18`, borderRadius:4, padding:'2px 5px', border:`1px solid ${opt.iconColor}30`, flexShrink:0 }}>
                    <span style={{ fontSize:7, fontWeight:700, color:opt.iconColor }}>{opt.badge}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Trust + Augmont — flex:1 */}
          <div style={{ flex:1, minHeight:0, background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:'10px 12px', overflow:'hidden' }}>
            <div style={{ fontSize:9, fontWeight:700, color:C.dim, letterSpacing:0.8, marginBottom:7 }}>WHY TICGETZ</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:5, marginBottom:10 }}>
              {['✓ BIS-certified 24K','🔒 Insured Vault','⚡ Instant Sell','🏛 SEBI Regulated','📋 Transparent','🚚 Free Delivery'].map(p=>(
                <div key={p} style={{ background:C.elevated, borderRadius:6, padding:'4px 7px', border:`1px solid ${C.border}` }}>
                  <span style={{ fontSize:9, color:C.muted }}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{ paddingTop:8, borderTop:`1px solid ${C.border}` }}>
              <div style={{ fontSize:8, color:C.dim, marginBottom:2 }}>AUGMONT · GOLD FOR ALL</div>
              <div style={{ fontSize:9, color:C.muted }}>SEBI Registered · PMLA Compliant · BIS Certified</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
