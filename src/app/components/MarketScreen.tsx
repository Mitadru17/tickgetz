import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { ChevronLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

const SPRING = { type: 'spring', stiffness: 380, damping: 26 } as const;

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

type Range = '1D' | '1W' | '1M' | '6M' | '1Y';
type Metal = 'gold' | 'silver';

function generateData(basePrice: number, points: number, volatility: number, trend: number) {
  let price = basePrice * (1 - trend);
  return Array.from({ length: points }, (_, i) => {
    price = price + (Math.random() - 0.48) * volatility + (trend * basePrice) / points;
    return { i, price: Math.round(price * 100) / 100 };
  });
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const RANGE_META: Record<Range, { label: string; points: number; tickFmt: (i: number) => string; tickEvery: number; change: { gold: number; silver: number } }> = {
  '1D': { label: 'Today',      points: 24, tickEvery: 4,  tickFmt: i => `${i}:00`, change: { gold: +1.34, silver: +0.82 } },
  '1W': { label: 'This Week',  points: 7,  tickEvery: 1,  tickFmt: i => DAYS[i] ?? '', change: { gold: +2.18, silver: +1.57 } },
  '1M': { label: 'This Month', points: 30, tickEvery: 5,  tickFmt: i => `${i+1}`, change: { gold: +4.72, silver: +3.29 } },
  '6M': { label: '6 Months',   points: 24, tickEvery: 4,  tickFmt: i => MONTHS[(new Date().getMonth() - 5 + Math.floor(i / 4) + 12) % 12], change: { gold: +9.41, silver: +7.14 } },
  '1Y': { label: '1 Year',     points: 12, tickEvery: 1,  tickFmt: i => MONTHS[(new Date().getMonth() - 11 + i + 12) % 12], change: { gold: +17.83, silver: +12.36 } },
};

// Each data point uses a numeric `idx` as key — avoids Recharts duplicate-key warning
// when label strings repeat (e.g. month abbreviations in 6M/1Y ranges).
function buildChartData(basePrice: number, range: Range, vol: number): { idx: number; label: string; price: number }[] {
  const meta  = RANGE_META[range];
  const trend = range === '1D' ? 0.013 : range === '1W' ? 0.02 : range === '1M' ? 0.047 : range === '6M' ? 0.09 : 0.18;
  const raw   = generateData(basePrice, meta.points, vol, trend);
  return raw.map((d, i) => ({ idx: i, label: meta.tickFmt(i), price: d.price }));
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number }[] }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#1C1C1F', border: `1px solid #2A2A30`, borderRadius: 8, padding: '6px 10px' }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#F5F5F0' }}>₹{payload[0].value.toLocaleString('en-IN')}</div>
    </div>
  );
};

export default function MarketScreen() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<Metal>('gold');
  const [range, setRange] = useState<Range>('1D');

  const basePrice  = metal === 'gold' ? 15743.86 : 266.27;
  const vol        = metal === 'gold' ? 120 : 4;
  const data       = buildChartData(basePrice, range, vol);
  const meta       = RANGE_META[range];
  const change     = metal === 'gold' ? meta.change.gold : meta.change.silver;
  const isUp       = change >= 0;
  const startPrice = data[0]?.price || basePrice;
  const minPrice  = Math.min(...data.map(d => d.price));
  const maxPrice  = Math.max(...data.map(d => d.price));

  const RANGES: Range[] = ['1D', '1W', '1M', '6M', '1Y'];

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Header */}
      <div style={{ height: 56, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.bg }}>
        <button onClick={() => navigate('/screen/gold')} style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ChevronLeft size={20} color={C.text} />
        </button>
        <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>Market Rates</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
          <div className="animate-pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: C.green }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: C.green }}>LIVE</span>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '16px 20px 100px' }}>

        {/* Metal Toggle */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex', marginBottom: 20 }}>
          {([
            { key: 'gold',   label: 'Gold 24K',   price: '₹15,743.86', circle: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)' },
            { key: 'silver', label: 'Silver 999',  price: '₹266.27',    circle: 'radial-gradient(circle at 35% 35%, #E0E0E8, #C0C0C8)' },
          ] as const).map(m => (
            <button key={m.key} onClick={() => setMetal(m.key)} style={{ flex: 1, borderRadius: 10, padding: '11px 10px', background: metal === m.key ? (m.key === 'gold' ? 'rgba(201,168,76,0.12)' : 'rgba(192,192,200,0.08)') : 'transparent', border: `1px solid ${metal === m.key ? (m.key === 'gold' ? 'rgba(201,168,76,0.35)' : 'rgba(192,192,200,0.2)') : 'transparent'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: m.circle }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: metal === m.key ? (m.key === 'gold' ? C.gold : '#C0C0C8') : C.dim }}>{m.label}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: metal === m.key ? C.text : C.dim }}>{m.price}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Current Price Hero */}
        <div style={{ background: 'linear-gradient(135deg, #141416 0%, #1A1610 100%)', borderRadius: 18, border: `1px solid ${C.border}`, padding: '18px 20px', marginBottom: 6, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${metal === 'gold' ? C.gold : '#C0C0C8'}, transparent)` }} />
          <div style={{ fontSize: 10, fontWeight: 600, color: C.muted, letterSpacing: 1, marginBottom: 6 }}>CURRENT RATE / GRAM</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 8 }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.text, letterSpacing: -1 }}>
              ₹{basePrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5, background: isUp ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)', borderRadius: 8, padding: '3px 9px', border: `1px solid ${isUp ? 'rgba(52,199,89,0.25)' : 'rgba(255,59,48,0.25)'}` }}>
              {isUp ? <TrendingUp size={13} color={C.green} /> : <TrendingDown size={13} color={C.red} />}
              <span style={{ fontSize: 12, fontWeight: 700, color: isUp ? C.green : C.red }}>{isUp ? '+' : ''}{change}%</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.dim }}>{meta.label} performance · incl. GST</div>

          <div style={{ height: 1, background: C.border, margin: '14px 0' }} />
          <div style={{ display: 'flex', gap: 0 }}>
            {[
              { label: 'Buy Rate',  value: `₹${basePrice.toLocaleString('en-IN', { minimumFractionDigits: 0 })}`, color: C.green },
              { label: 'Sell Rate', value: `₹${(metal === 'gold' ? 14755.95 : 243.45).toLocaleString('en-IN', { minimumFractionDigits: 0 })}`, color: C.red },
              { label: '52W High',  value: `₹${(basePrice * 1.22).toFixed(0)}`, color: C.muted },
              { label: '52W Low',   value: `₹${(basePrice * 0.81).toFixed(0)}`, color: C.muted },
            ].map((item, i) => (
              <div key={item.label} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                <div style={{ fontSize: 9, fontWeight: 600, color: C.dim, letterSpacing: 0.6, marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Range Selector – sliding pill */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 12, justifyContent: 'flex-end', background: C.elevated, borderRadius: 24, padding: 3, alignSelf: 'flex-end', width: 'fit-content', marginLeft: 'auto' }}>
          {RANGES.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{ position: 'relative', padding: '5px 12px', borderRadius: 20, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 11, fontWeight: 700, color: range === r ? (metal === 'gold' ? '#0A0A0B' : '#0A0A0B') : C.dim, zIndex: 1, transition: 'color 0.2s' }}
            >
              {range === r && (
                <motion.div
                  layoutId="range-pill"
                  style={{ position: 'absolute', inset: 0, borderRadius: 20, background: metal === 'gold' ? C.gold : '#C0C0C8', zIndex: -1 }}
                  transition={SPRING}
                />
              )}
              {r}
            </button>
          ))}
        </div>

        {/* Chart – fades on range/metal change */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '16px 8px 12px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 10px', marginBottom: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{metal === 'gold' ? 'Gold' : 'Silver'} Price Chart · {range}</span>
            <span style={{ fontSize: 10, color: C.dim }}>₹/gram</span>
          </div>
          <AnimatePresence mode="wait">
          <motion.div key={`${metal}-${range}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={metal === 'gold' ? C.gold : '#C0C0C8'} stopOpacity={0.6} />
                  <stop offset="100%" stopColor={metal === 'gold' ? C.goldLight : '#E0E0E8'} />
                </linearGradient>
              </defs>
              <XAxis dataKey="idx" tick={{ fill: C.dim, fontSize: 9 }} axisLine={false} tickLine={false} interval={meta.tickEvery - 1} tickFormatter={i => data[i as number]?.label ?? ''} />
              <YAxis domain={['auto', 'auto']} tick={{ fill: C.dim, fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={36} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={startPrice} stroke={C.border} strokeDasharray="3 3" />
              <Line type="monotone" dataKey="price" stroke={`url(#lineGradient)`} strokeWidth={2} dot={false} activeDot={{ r: 5, fill: metal === 'gold' ? C.gold : '#C0C0C8', stroke: C.bg, strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px 0', borderTop: `1px solid ${C.border}` }}>
            <div>
              <div style={{ fontSize: 9, color: C.dim, marginBottom: 2 }}>PERIOD HIGH</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.green }}>₹{maxPrice.toLocaleString('en-IN')}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 9, color: C.dim, marginBottom: 2 }}>PERIOD LOW</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.red }}>₹{minPrice.toLocaleString('en-IN')}</div>
            </div>
          </div>
          </motion.div>
          </AnimatePresence>
        </div>

        {/* Market Stats */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16, marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 12 }}>Market Info</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'MCX Spot Price', value: `₹${basePrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })} /gm` },
              { label: 'International (XAU/USD)', value: metal === 'gold' ? '$2,387 /oz' : '$29.42 /oz' },
              { label: 'Making Charge', value: 'Zero (digital gold)' },
              { label: 'GST', value: '3% inclusive' },
              { label: 'Last Updated', value: '18 Jun 2026, 14:32' },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: C.muted }}>{row.label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Returns */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 12 }}>Historical Returns</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {([
              { period: '1 Day',   ret: metal === 'gold' ? '+1.34%' : '+0.82%', up: true },
              { period: '1 Week',  ret: metal === 'gold' ? '+2.18%' : '+1.57%', up: true },
              { period: '1 Month', ret: metal === 'gold' ? '+4.72%' : '+3.29%', up: true },
              { period: '3 Month', ret: metal === 'gold' ? '+6.91%' : '+5.44%', up: true },
              { period: '6 Month', ret: metal === 'gold' ? '+9.41%' : '+7.14%', up: true },
              { period: '1 Year',  ret: metal === 'gold' ? '+17.83%' : '+12.36%', up: true },
            ] as const).map(r => (
              <div key={r.period} style={{ background: C.elevated, borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: C.dim, marginBottom: 5 }}>{r.period}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: r.up ? C.green : C.red }}>{r.ret}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed CTA */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '12px 20px 24px', display: 'flex', gap: 10 }}>
        <button onClick={() => navigate('/screen/sell')} style={{ flex: 1, height: 50, borderRadius: 14, border: `1px solid rgba(255,59,48,0.3)`, background: 'rgba(255,59,48,0.08)', color: C.red, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
          Sell ↑
        </button>
        <button onClick={() => navigate('/screen/buy')} style={{ flex: 2, height: 50, borderRadius: 14, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
          Buy Now →
        </button>
      </div>
    </MobileFrame>
  );
}
