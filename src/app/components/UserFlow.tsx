import { useNavigate } from 'react-router';

/* ─────────────────────────────────────────────
   Colour palette
───────────────────────────────────────────── */
const C = {
  canvas:  '#050507',
  surface: '#0A0A0B',
  card:    '#141416',
  border:  '#2A2A30',
  gold:    '#C9A84C',
  goldDim: '#8A6D2F',
  green:   '#34C759',
  blue:    '#4A9EFF',
  text:    '#F5F5F0',
  muted:   '#9999A0',
  dim:     '#555560',
};

/* ─────────────────────────────────────────────
   Layout constants
───────────────────────────────────────────── */
const SW   = 160;  // screen card width
const SH   = 346;  // screen card height (SW / 390 * 844)
const SCALE = SW / 390;

/* ─────────────────────────────────────────────
   Arrow helpers
───────────────────────────────────────────── */
function HArrow({ x1, y1, x2, y2, color, label, labelSide = 'top' }: {
  x1: number; y1: number; x2: number; y2: number;
  color: string; label: string; labelSide?: 'top' | 'bottom';
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <defs>
        <marker id={`arrow-${color.replace('#', '')}-${label.replace(/\s/g,'-')}`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1} y1={y1} x2={x2 - 8} y2={y2}
        stroke={color} strokeWidth="2" opacity="0.9"
        markerEnd={`url(#arrow-${color.replace('#', '')}-${label.replace(/\s/g,'-')})`}
        strokeDasharray={label.includes('Back') ? '6 3' : undefined}
      />
      {/* Label pill */}
      <foreignObject x={mx - 60} y={labelSide === 'top' ? my - 28 : my + 8} width="120" height="24">
        <div style={{
          background: `${color}18`, border: `1px solid ${color}50`,
          borderRadius: 12, padding: '3px 8px', textAlign: 'center',
          fontSize: 9, fontWeight: 700, color, letterSpacing: 0.3,
          fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
          overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {label}
        </div>
      </foreignObject>
    </g>
  );
}

function CurvedReturnArrow({ startX, startY, endX, endY, color, label }: {
  startX: number; startY: number; endX: number; endY: number;
  color: string; label: string;
}) {
  const cpY = startY + 60;
  const d = `M ${startX} ${startY} C ${startX} ${cpY}, ${endX} ${cpY}, ${endX} ${endY}`;
  const lx = (startX + endX) / 2;
  const ly = cpY + 12;
  return (
    <g>
      <defs>
        <marker id={`arrow-ret-${color.replace('#','')}`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
      </defs>
      <path d={d} stroke={color} strokeWidth="2" fill="none" opacity="0.75"
        markerEnd={`url(#arrow-ret-${color.replace('#','')})`}
        strokeDasharray="6 3"
      />
      <foreignObject x={lx - 55} y={ly} width="110" height="22">
        <div style={{
          background: `${color}18`, border: `1px solid ${color}50`,
          borderRadius: 12, padding: '2px 8px', textAlign: 'center',
          fontSize: 9, fontWeight: 700, color, letterSpacing: 0.3,
          fontFamily: 'Inter, sans-serif',
        }}>
          {label}
        </div>
      </foreignObject>
    </g>
  );
}

function VArrow({ x, y1, y2, color, label }: { x: number; y1: number; y2: number; color: string; label: string }) {
  const my = (y1 + y2) / 2;
  return (
    <g>
      <defs>
        <marker id={`varrow-${label.replace(/\s/g,'-')}`} markerWidth="8" markerHeight="8" refX="3" refY="7" orient="auto">
          <path d="M0,0 L6,0 L3,8 z" fill={color} />
        </marker>
      </defs>
      <line x1={x} y1={y1} x2={x} y2={y2 - 8} stroke={color} strokeWidth="2" opacity="0.9"
        markerEnd={`url(#varrow-${label.replace(/\s/g,'-')})`} />
      <foreignObject x={x + 8} y={my - 12} width="100" height="22">
        <div style={{
          background: `${color}18`, border: `1px solid ${color}50`,
          borderRadius: 12, padding: '2px 8px',
          fontSize: 9, fontWeight: 700, color, letterSpacing: 0.3,
          fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
        }}>
          {label}
        </div>
      </foreignObject>
    </g>
  );
}

/* ─────────────────────────────────────────────
   Static mini screen previews
───────────────────────────────────────────── */
function ScreenCard({ id, label, route, navigate }: {
  id: string; label: string; route: string;
  navigate: (r: string) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div
        onClick={() => navigate(route)}
        title={`Open ${label}`}
        style={{
          width: SW, height: SH, borderRadius: 20,
          background: C.card, border: `1px solid ${C.border}`,
          boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          overflow: 'hidden', position: 'relative', cursor: 'pointer',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.8)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.6)'; }}
      >
        {/* Scaled preview */}
        <div style={{ width: 390, height: 844, transform: `scale(${SCALE})`, transformOrigin: 'top left', pointerEvents: 'none' }}>
          <MiniPreview id={id} />
        </div>
        {/* Hover overlay */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.15s', background: 'rgba(0,0,0,0.4)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0'; }}
        >
          <span style={{ fontSize: 11, fontWeight: 700, color: '#FFF', background: 'rgba(0,0,0,0.6)', borderRadius: 8, padding: '4px 10px' }}>Open →</span>
        </div>
      </div>
      {/* Label */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{label}</div>
        <div style={{ fontSize: 10, color: C.dim, marginTop: 2 }}>Click to open</div>
      </div>
    </div>
  );
}

function SmallDestCard({ icon, label, route, color, navigate }: {
  icon: string; label: string; route: string; color: string; navigate: (r: string) => void;
}) {
  return (
    <div
      onClick={() => navigate(route)}
      style={{
        width: 100, background: C.card, border: `1px solid ${color}30`,
        borderRadius: 12, padding: '14px 10px', textAlign: 'center',
        cursor: 'pointer', transition: 'all 0.15s',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${color}70`; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = `${color}30`; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
    >
      <div style={{ width: 38, height: 38, borderRadius: 19, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{icon}</div>
      <span style={{ fontSize: 10, fontWeight: 600, color: C.muted, lineHeight: 1.3 }}>{label}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Lightweight screen content previews
───────────────────────────────────────────── */
function MiniPreview({ id }: { id: string }) {
  const previews: Record<string, React.ReactNode> = {
    main:         <MainMini />,
    gold:         <GoldMini />,
    buy:          <BuyMini />,
    sell:         <SellMini />,
    'buy-success': <BuySuccessMini />,
    'sell-success': <SellSuccessMini />,
  };
  return <>{previews[id] ?? <div style={{ width: 390, height: 844, background: '#141416' }} />}</>;
}

function MainMini() {
  return (
    <div style={{ width: 390, height: 844, background: '#FFF', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      <div style={{ height: 44, background: '#FFF' }} />
      <div style={{ padding: '8px 16px 12px', borderBottom: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: '#1A1A1A' }}>📍 Bengaluru, India</span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#1A1A1A' }}>Hi, Mitadrul</span>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: '#FF6B35', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 13, color: '#FFF', fontWeight: 700 }}>M</span></div>
        </div>
      </div>
      <div style={{ padding: '12px 16px' }}>
        <div style={{ background: '#F5F5F5', borderRadius: 22, height: 44, display: 'flex', alignItems: 'center', padding: '0 14px' }}><span style={{ fontSize: 14, color: '#9999A0' }}>Search events</span></div>
      </div>
      <div style={{ padding: '0 16px', display: 'flex', gap: 8, marginBottom: 16 }}>
        {['All', 'Movie', 'Concert', 'Theatre'].map((c, i) => (
          <div key={c} style={{ height: 32, padding: '0 14px', borderRadius: 16, background: i === 0 ? '#FF6B35' : 'transparent', border: i === 0 ? 'none' : '1px solid #E0E0E0', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: i === 0 ? '#FFF' : '#1A1A1A' }}>{c}</span>
          </div>
        ))}
      </div>
      <div style={{ margin: '0 16px', borderRadius: 16, background: 'linear-gradient(135deg, #0A0A0B, #1A1408)', padding: 16, minHeight: 100, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97A, transparent)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#C9A84C' }}>Ticgetz</div>
            <div style={{ fontSize: 11, color: '#E8C97A', marginTop: 4 }}>Invest Smart, Save in Gold.</div>
            <div style={{ fontSize: 10, color: '#9999A0', marginTop: 2 }}>Build India's Future.</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <div style={{ width: 48, height: 48, borderRadius: 24, background: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 20 }}>₹</span></div>
            <div style={{ background: '#C9A84C', borderRadius: 8, padding: '7px 12px' }}><span style={{ fontSize: 12, fontWeight: 700, color: '#0A0A0B' }}>Buy Gold</span></div>
          </div>
        </div>
      </div>
      <div style={{ padding: '18px 16px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A1A' }}>Coming Soon</span>
        <span style={{ fontSize: 12, color: '#9999A0' }}>Releasing soon</span>
      </div>
      <div style={{ padding: '0 16px', display: 'flex', gap: 12 }}>
        {[['#E8340A', 'Peddi'], ['#1A1A2E', 'Toxic'], ['#1E3A5F', 'Spider-Man']].map(([color, t]) => (
          <div key={t} style={{ width: 110, height: 160, borderRadius: 10, background: color, position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', top: 8, left: 8, background: '#FF6B35', borderRadius: 4, padding: '2px 6px' }}><span style={{ fontSize: 8, color: '#FFF', fontWeight: 700 }}>SOON</span></div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 8px 8px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', borderRadius: '0 0 10px 10px' }}><span style={{ fontSize: 12, fontWeight: 700, color: '#FFF' }}>{t}</span></div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFF', borderTop: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-around', paddingTop: 10, alignItems: 'flex-start' }}>
        {[['🎟️', 'Bookings', '#9999A0'], ['🏠', 'Home', '#FF6B35'], ['G', 'Gold', '#C9A84C']].map(([icon, lbl, col]) => (
          <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: icon === 'G' ? 0 : 22 }}>{icon !== 'G' ? icon : ''}</span>
            {icon === 'G' && <div style={{ width: 26, height: 26, borderRadius: 6, background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 13, fontWeight: 800, color: '#0A0A0B' }}>G</span></div>}
            <span style={{ fontSize: 10, color: col }}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoldMini() {
  const card = '#141416', border = '#2A2A30', gold = '#C9A84C', text = '#F5F5F0', muted = '#9999A0', dim = '#555560', green = '#34C759', red = '#FF3B30', elevated = '#1C1C1F';
  return (
    <div style={{ width: 390, height: 844, background: '#0A0A0B', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      <div style={{ height: 44 }} />
      <div style={{ padding: '0 20px', height: 56, borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: gold }}>Ticgetz</span>
        <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 8, padding: '5px 10px' }}><span style={{ fontSize: 9, fontWeight: 800, color: text, letterSpacing: 1 }}>AUGMONT</span></div>
        <div style={{ width: 34, height: 34, borderRadius: 17, background: elevated, border: `1.5px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 13, fontWeight: 700, color: gold }}>M</span></div>
      </div>
      <div style={{ padding: '14px 20px' }}>
        <div style={{ background: 'linear-gradient(135deg, #141416, #1A1610)', borderRadius: 20, border: `1px solid ${border}`, padding: 18, position: 'relative', overflow: 'hidden', marginBottom: 14 }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${gold}, #E8C97A, transparent)` }} />
          <div style={{ fontSize: 10, color: muted, letterSpacing: 1, marginBottom: 4 }}>TOTAL PORTFOLIO VALUE</div>
          <div style={{ fontSize: 30, fontWeight: 800, color: text, marginBottom: 4 }}>₹2,45,819.40</div>
          <div style={{ fontSize: 13, color: green, marginBottom: 12 }}>↑ +₹3,241.20 (1.34%)</div>
          <div style={{ height: 1, background: border, marginBottom: 12 }} />
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, background: 'rgba(201,168,76,0.06)', borderRadius: 10, padding: 10 }}>
              <div style={{ fontSize: 9, color: muted, marginBottom: 4 }}>GOLD</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: text }}>2.4800 gm</div>
            </div>
            <div style={{ flex: 1, background: elevated, borderRadius: 10, padding: 10 }}>
              <div style={{ fontSize: 9, color: muted, marginBottom: 4 }}>SILVER</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: text }}>18.0000 gm</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <div style={{ width: 7, height: 7, borderRadius: 4, background: green }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: text }}>LIVE MARKET RATES</span>
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          {[{ m: 'GOLD', buy: '₹15,743.86', sell: '₹14,755.95', border: 'rgba(201,168,76,0.3)', col: gold }, { m: 'SILVER', buy: '₹266.27', sell: '₹243.45', border: 'rgba(192,192,200,0.2)', col: '#C0C0C8' }].map(r => (
            <div key={r.m} style={{ flex: 1, background: card, borderRadius: 14, padding: 12, border: `1px solid ${r.border}` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: r.col, marginBottom: 6 }}>{r.m}</div>
              <div style={{ fontSize: 9, color: green, marginBottom: 2 }}>BUY</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: text, marginBottom: 6 }}>{r.buy}</div>
              <div style={{ height: 1, background: border, marginBottom: 6 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 9, color: red }}>SELL</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: text }}>{r.sell}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 9, color: dim, letterSpacing: 1, marginBottom: 10 }}>QUICK ACTIONS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[{ l: 'Buy Gold', e: '↓', ib: 'rgba(201,168,76,0.1)', ic: gold, b: 'rgba(201,168,76,0.3)' }, { l: 'Sell Gold', e: '↑', ib: 'rgba(52,199,89,0.1)', ic: green, b: 'rgba(52,199,89,0.2)' }, { l: 'Delivery', e: '📦', ib: 'rgba(153,153,160,0.1)', ic: muted, b: border }, { l: 'History', e: '📋', ib: 'rgba(153,153,160,0.1)', ic: muted, b: border }].map(a => (
            <div key={a.l} style={{ background: card, borderRadius: 14, padding: '14px 12px', border: `1px solid ${a.b}` }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: a.ib, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, marginBottom: 8 }}><span style={{ color: a.ic, fontWeight: 700 }}>{a.e}</span></div>
              <div style={{ fontSize: 12, fontWeight: 700, color: text }}>{a.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyMini() {
  const card = '#141416', border = '#2A2A30', gold = '#C9A84C', text = '#F5F5F0', muted = '#9999A0', dim = '#555560', green = '#34C759', elevated = '#1C1C1F';
  return (
    <div style={{ width: 390, height: 844, background: '#0A0A0B', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      <div style={{ height: 44 }} />
      <div style={{ padding: '0 16px', height: 56, borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, background: elevated, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: gold, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🛒</div>
          <span style={{ fontSize: 17, fontWeight: 700, color: text }}>Buy Gold</span>
        </div>
        <div style={{ background: elevated, borderRadius: 16, padding: '6px 12px', border: `1px solid ${border}` }}><span style={{ fontSize: 12, color: muted }}>Refresh</span></div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${border}`, padding: 4, display: 'flex', marginBottom: 14 }}>
          <div style={{ flex: 1, borderRadius: 10, padding: '10px 8px', background: gold, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: 'radial-gradient(circle at 35% 35%, #E8C97A, #8A6D2F)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0A0A0B' }}>Gold · ₹15,744/g</span>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 13, color: dim }}>Silver · ₹266/g</span></div>
        </div>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${border}`, padding: 14, marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 9, color: muted, letterSpacing: 1, marginBottom: 3 }}>LIVE BUY RATE</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: text }}>₹15,743.86</div>
            <div style={{ fontSize: 10, color: dim }}>per gram · incl. 3% GST</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginBottom: 3 }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: green }} />
              <span style={{ fontSize: 9, color: green, fontWeight: 700 }}>LIVE</span>
            </div>
            <span style={{ fontSize: 10, color: muted }}>Valid 14:32</span>
          </div>
        </div>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${gold}`, height: 60, display: 'flex', alignItems: 'center', padding: '0 16px', marginBottom: 12, gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: muted }}>gm</span>
          <span style={{ flex: 1, textAlign: 'right', fontSize: 26, fontWeight: 800, color: text }}>1.0000</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
          {['0.1gm', '0.5gm', '1gm', '5gm', '10gm'].map((c, i) => (
            <div key={c} style={{ padding: '7px 12px', borderRadius: 20, background: i === 2 ? 'rgba(201,168,76,0.12)' : elevated, border: `1px solid ${i === 2 ? gold : border}` }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: i === 2 ? gold : muted }}>{c}</span>
            </div>
          ))}
        </div>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${border}`, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: text, marginBottom: 12 }}>🧾 Order Summary</div>
          {[['Rate', '₹15,743.86/gm'], ['Amount', '₹15,743.86'], ['GST (3%)', '₹472.32']].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: muted }}>{l}</span>
              <span style={{ fontSize: 11, color: text }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: text }}>Total</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: gold }}>₹16,216.18</span>
          </div>
        </div>
        <div style={{ background: gold, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Proceed to Pay · ₹16,216.18 →</span>
        </div>
      </div>
    </div>
  );
}

function SellMini() {
  const card = '#141416', border = '#2A2A30', text = '#F5F5F0', muted = '#9999A0', dim = '#555560', green = '#34C759', red = '#FF3B30', elevated = '#1C1C1F';
  return (
    <div style={{ width: 390, height: 844, background: '#0A0A0B', fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      <div style={{ height: 44 }} />
      <div style={{ padding: '0 16px', height: 56, borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, background: elevated, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(52,199,89,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: green }}>↑</span></div>
          <span style={{ fontSize: 17, fontWeight: 700, color: text }}>Sell Gold</span>
        </div>
        <div style={{ background: elevated, borderRadius: 16, padding: '6px 12px', border: `1px solid ${border}` }}><span style={{ fontSize: 12, color: muted }}>Refresh</span></div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: 'rgba(13,26,13,0.6)', borderRadius: 16, border: '1px solid rgba(52,199,89,0.3)', padding: 14, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #34C759, transparent)' }} />
          <div style={{ fontSize: 9, color: green, letterSpacing: 1, marginBottom: 6 }}>AVAILABLE TO SELL</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: text, marginBottom: 4 }}>2.4800 gm</div>
          <div style={{ fontSize: 12, color: muted }}>≈ ₹36,594 at current rates</div>
        </div>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${green}`, height: 60, display: 'flex', alignItems: 'center', padding: '0 16px', marginBottom: 10, gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: muted }}>gm</span>
          <span style={{ flex: 1, textAlign: 'right', fontSize: 26, fontWeight: 800, color: text }}>1.0000</span>
        </div>
        <div style={{ height: 4, background: border, borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
          <div style={{ width: '40%', height: '100%', background: green, borderRadius: 2 }} />
        </div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 14 }}>
          {['0.1gm', '0.5gm', '1gm', '2gm', 'All'].map((c, i) => (
            <div key={c} style={{ padding: '7px 12px', borderRadius: 20, background: i === 2 ? 'rgba(52,199,89,0.1)' : elevated, border: `1px solid ${i === 2 ? green : border}` }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: i === 2 ? green : muted }}>{c}</span>
            </div>
          ))}
        </div>
        <div style={{ background: card, borderRadius: 14, border: `1px solid ${border}`, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: text, marginBottom: 12 }}>📋 Sell Summary</div>
          {[['Sell Rate', '₹14,755.95/gm'], ['Gross Amount', '₹14,755.95'], ['TDS (1%)', '– ₹147.56']].map(([l, v], i) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: muted }}>{l}</span>
              <span style={{ fontSize: 11, color: i === 2 ? red : text }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: text }}>You Receive</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: green }}>₹14,608.39</span>
          </div>
        </div>
        <div style={{ background: green, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Proceed to Sell · ₹14,608.39 →</span>
        </div>
      </div>
    </div>
  );
}

function BuySuccessMini() {
  const gold = '#C9A84C', goldLight = '#E8C97A', text = '#F5F5F0', muted = '#9999A0', dim = '#555560', border = '#2A2A30', green = '#34C759', card = '#141416';
  return (
    <div style={{ width: 390, height: 844, background: '#0A0A0B', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '76px 20px 20px', overflow: 'hidden' }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 60, border: '1.5px solid rgba(201,168,76,0.2)' }} />
        <div style={{ position: 'absolute', inset: 12, borderRadius: 60, border: '1.5px solid rgba(201,168,76,0.35)' }} />
        <div style={{ width: 68, height: 68, borderRadius: 34, background: `radial-gradient(circle at 35% 30%, ${goldLight}, ${gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(201,168,76,0.4)' }}>
          <span style={{ fontSize: 30, color: '#0A0A0B', fontWeight: 900 }}>✓</span>
        </div>
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, color: text, textAlign: 'center', marginBottom: 6 }}>Gold Added to Portfolio</div>
      <div style={{ fontSize: 13, color: muted, textAlign: 'center', marginBottom: 20 }}>₹16,216.18 invested</div>
      <div style={{ width: '100%', background: 'linear-gradient(135deg, #141416, #1A1610)', borderRadius: 20, border: '1px solid rgba(201,168,76,0.3)', padding: 16, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97A, transparent)' }} />
        <div style={{ fontSize: 10, color: muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 6 }}>YOU NOW OWN</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: gold, textAlign: 'center', marginBottom: 4 }}>3.4800 gm</div>
        <div style={{ fontSize: 12, color: dim, textAlign: 'center', marginBottom: 12 }}>24K 999 Purity · Augmont Vault</div>
        <div style={{ height: 1, background: border, marginBottom: 10 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: muted }}>Portfolio Value</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: text }}>₹2,61,827.40</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: muted }}>Today's Change</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: green }}>↑ +₹4,848 (+1.89%)</span>
        </div>
      </div>
      <div style={{ width: '100%', background: gold, borderRadius: 14, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Back to Portfolio →</span>
      </div>
    </div>
  );
}

function SellSuccessMini() {
  const text = '#F5F5F0', muted = '#9999A0', dim = '#555560', border = '#2A2A30', green = '#34C759';
  return (
    <div style={{ width: 390, height: 844, background: '#0A0A0B', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '76px 20px 20px', overflow: 'hidden' }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 60, border: '1.5px solid rgba(52,199,89,0.2)' }} />
        <div style={{ position: 'absolute', inset: 12, borderRadius: 60, border: '1.5px solid rgba(52,199,89,0.35)' }} />
        <div style={{ width: 68, height: 68, borderRadius: 34, background: 'radial-gradient(circle at 35% 30%, #5EDB7A, #34C759)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(52,199,89,0.35)' }}>
          <span style={{ fontSize: 28, color: '#0A0A0B', fontWeight: 900 }}>₹</span>
        </div>
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, color: text, textAlign: 'center', marginBottom: 6 }}>Sell Order Placed</div>
      <div style={{ fontSize: 13, color: muted, textAlign: 'center', marginBottom: 20 }}>₹14,608.39 will be credited</div>
      <div style={{ width: '100%', background: 'linear-gradient(135deg, #0D1A0D, #141416)', borderRadius: 20, border: '1px solid rgba(52,199,89,0.25)', padding: 16, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #34C759, #5EDB7A, transparent)' }} />
        <div style={{ fontSize: 10, color: muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 6 }}>AMOUNT CREDITED</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: green, textAlign: 'center', marginBottom: 4 }}>₹14,608.39</div>
        <div style={{ fontSize: 12, color: dim, textAlign: 'center', marginBottom: 12 }}>After 1% TDS deduction</div>
        <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', marginBottom: 10 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: muted }}>Remaining Holdings</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: text }}>1.4800 gm</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: muted }}>Portfolio Value</span>
          <span style={{ fontSize: 13, color: text }}>₹2,30,837.40</span>
        </div>
      </div>
      <div style={{ width: '100%', background: green, borderRadius: 14, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Back to Portfolio →</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section header
───────────────────────────────────────────── */
function SectionHeader({ label, color, sub }: { label: string; color: string; sub?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
      <div style={{ width: 4, height: 32, borderRadius: 2, background: color }} />
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color, letterSpacing: 2 }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: C.dim, marginTop: 2 }}>{sub}</div>}
      </div>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${color}30, transparent)` }} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Inline arrow between two cards (horizontal)
───────────────────────────────────────────── */
function FlowArrow({ label, color }: { label: string; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, paddingBottom: SH * 0.08 }}>
      {/* Arrow line */}
      <div style={{ position: 'relative', width: 80, display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1, height: 2, background: color, opacity: 0.8 }} />
        <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: `10px solid ${color}`, opacity: 0.8, flexShrink: 0 }} />
      </div>
      {/* Label pill */}
      <div style={{ background: `${color}15`, border: `1px solid ${color}40`, borderRadius: 20, padding: '4px 10px', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: 0.3 }}>{label}</span>
      </div>
    </div>
  );
}

function ReturnArrow({ label, color }: { label: string; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, paddingBottom: SH * 0.08 }}>
      <div style={{ position: 'relative', width: 80, display: 'flex', alignItems: 'center' }}>
        <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderRight: `10px solid ${color}`, opacity: 0.6, flexShrink: 0 }} />
        <div style={{ flex: 1, height: 2, background: color, opacity: 0.6 }} />
      </div>
      <div style={{ background: `${color}10`, border: `1px solid ${color}30`, borderRadius: 20, padding: '4px 10px', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: `${color}AA`, letterSpacing: 0.3 }}>{label}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main UserFlow page
───────────────────────────────────────────── */
export default function UserFlow() {
  const navigate = useNavigate();

  const card = (id: string, label: string, route: string) => (
    <ScreenCard key={id} id={id} label={label} route={route} navigate={navigate} />
  );

  return (
    <div style={{ minHeight: '100vh', background: C.canvas, fontFamily: 'Inter, sans-serif', overflowX: 'auto', overflowY: 'auto' }}>

      {/* Top bar */}
      <div style={{ padding: '24px 60px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${C.border}`, paddingBottom: 20, marginBottom: 48 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: C.gold }}>Ticgetz Gold</span>
            <div style={{ background: `${C.gold}18`, border: `1px solid ${C.gold}40`, borderRadius: 6, padding: '2px 8px' }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: C.gold, letterSpacing: 1 }}>USER FLOW</span>
            </div>
          </div>
          <div style={{ fontSize: 13, color: C.dim }}>Complete product journey · 6 screens · 3 user flows · 14 destinations</div>
        </div>
        <button
          onClick={() => navigate('/')}
          style={{ background: `${C.gold}12`, border: `1px solid ${C.gold}30`, borderRadius: 20, padding: '8px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <span style={{ fontSize: 12, color: C.gold }}>← All Screens</span>
        </button>
      </div>

      {/* Legend */}
      <div style={{ padding: '0 60px 40px', display: 'flex', gap: 24 }}>
        {[
          { color: C.blue,  label: 'Navigation Flow' },
          { color: C.gold,  label: 'Buy Flow' },
          { color: C.green, label: 'Sell Flow' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 3, borderRadius: 2, background: color }} />
            <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `7px solid ${color}` }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: C.muted }}>{label}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 2, background: C.muted, backgroundImage: 'repeating-linear-gradient(90deg, #9999A0 0, #9999A0 5px, transparent 5px, transparent 10px)' }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: C.muted }}>Return / Back</span>
        </div>
      </div>

      <div style={{ padding: '0 60px 80px' }}>

        {/* ══════════════════════════════════════
            SECTION 1 — ENTRY FLOW
        ══════════════════════════════════════ */}
        <SectionHeader label="ENTRY FLOW" color={C.blue} sub="User discovers and enters the Gold ecosystem" />
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 64 }}>
          {card('main', 'Main Dashboard', '/screen/main')}
          <FlowArrow label="Tap Gold Tab / Banner" color={C.blue} />
          {card('gold', 'Gold Dashboard', '/screen/gold')}
          <div style={{ marginLeft: 40, padding: '16px 20px', background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, maxWidth: 200 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.blue, letterSpacing: 1, marginBottom: 8 }}>ENTRY TRIGGERS</div>
            {['Tap Gold tab in bottom nav', 'Tap Ticgetz Gold banner', 'Tap "Buy Gold" CTA on banner'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginBottom: 6 }}>
                <div style={{ width: 5, height: 5, borderRadius: 3, background: C.blue, marginTop: 5, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: C.muted, lineHeight: 1.4 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            SECTION 2 — BUY FLOW
        ══════════════════════════════════════ */}
        <SectionHeader label="BUY FLOW" color={C.gold} sub="User invests in gold — from tap to confirmation" />
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          {card('gold', 'Gold Dashboard', '/screen/gold')}
          <FlowArrow label="Tap Buy Gold" color={C.gold} />
          {card('buy', 'Buy Gold', '/screen/buy')}
          <FlowArrow label="Proceed to Pay" color={C.gold} />
          {card('buy-success', 'Buy Success', '/screen/buy-success')}
          <ReturnArrow label="Back to Portfolio" color={C.gold} />
          <div style={{ width: SW, height: SH, borderRadius: 20, border: `2px dashed ${C.gold}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🔁</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.gold }}>Gold Dashboard</div>
              <div style={{ fontSize: 10, color: C.dim, marginTop: 4 }}>Returns to hub</div>
            </div>
          </div>
        </div>
        {/* Buy flow sub-labels */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 60, paddingLeft: SW + 80 }}>
          {[
            { step: '1', text: 'Select gold/silver', color: C.gold },
            { step: '2', text: 'Enter amount or pick chip', color: C.gold },
            { step: '3', text: 'Review order summary', color: C.gold },
            { step: '4', text: 'Confirm and pay', color: C.gold },
            { step: '5', text: 'View holdings update', color: C.gold },
          ].map(s => (
            <div key={s.step} style={{ background: `${s.color}10`, border: `1px solid ${s.color}30`, borderRadius: 8, padding: '6px 10px', display: 'flex', gap: 6, alignItems: 'center' }}>
              <div style={{ width: 16, height: 16, borderRadius: 8, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 800, color: '#0A0A0B' }}>{s.step}</span>
              </div>
              <span style={{ fontSize: 10, color: C.muted, whiteSpace: 'nowrap' }}>{s.text}</span>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════
            SECTION 3 — SELL FLOW
        ══════════════════════════════════════ */}
        <SectionHeader label="SELL FLOW" color={C.green} sub="User liquidates holdings — from tap to payout confirmation" />
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          {card('gold', 'Gold Dashboard', '/screen/gold')}
          <FlowArrow label="Tap Sell Gold" color={C.green} />
          {card('sell', 'Sell Gold', '/screen/sell')}
          <FlowArrow label="Confirm Sell" color={C.green} />
          {card('sell-success', 'Sell Success', '/screen/sell-success')}
          <ReturnArrow label="Back to Portfolio" color={C.green} />
          <div style={{ width: SW, height: SH, borderRadius: 20, border: `2px dashed ${C.green}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🔁</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.green }}>Gold Dashboard</div>
              <div style={{ fontSize: 10, color: C.dim, marginTop: 4 }}>Returns to hub</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 60, paddingLeft: SW + 80 }}>
          {[
            { step: '1', text: 'View available holdings', color: C.green },
            { step: '2', text: 'Select quantity to sell', color: C.green },
            { step: '3', text: 'Review payout + TDS', color: C.green },
            { step: '4', text: 'Confirm sell order', color: C.green },
            { step: '5', text: 'Track settlement status', color: C.green },
          ].map(s => (
            <div key={s.step} style={{ background: `${s.color}10`, border: `1px solid ${s.color}30`, borderRadius: 8, padding: '6px 10px', display: 'flex', gap: 6, alignItems: 'center' }}>
              <div style={{ width: 16, height: 16, borderRadius: 8, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 800, color: '#0A0A0B' }}>{s.step}</span>
              </div>
              <span style={{ fontSize: 10, color: C.muted, whiteSpace: 'nowrap' }}>{s.text}</span>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════
            SECTION 4 — SECONDARY DESTINATIONS
        ══════════════════════════════════════ */}
        <SectionHeader label="SECONDARY FLOWS" color={C.blue} sub="Supporting destinations accessible from the Gold Dashboard hub" />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 40 }}>
          {/* Hub */}
          <div style={{ flexShrink: 0 }}>
            {card('gold', 'Gold Dashboard\n(Hub)', '/screen/gold')}
          </div>

          {/* Fan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: SH * 0.1 }}>
            {/* Row: Financial */}
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>FINANCIAL</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 40, height: 2, background: `${C.blue}60` }} />
                  <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `7px solid ${C.blue}60` }} />
                </div>
                {[
                  { icon: '📊', label: 'Portfolio\nDetails', route: '/screen/portfolio' },
                  { icon: '📈', label: 'Market\nRates', route: '/screen/market' },
                  { icon: '🧾', label: 'Transactions', route: '/screen/transactions' },
                ].map(d => <SmallDestCard key={d.label} icon={d.icon} label={d.label} route={d.route} color={C.blue} navigate={navigate} />)}
              </div>
            </div>

            {/* Row: Products */}
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>PRODUCTS & REDEEM</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 40, height: 2, background: `${C.gold}60` }} />
                  <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `7px solid ${C.gold}60` }} />
                </div>
                {[
                  { icon: '🪙', label: 'Product\nDetails', route: '/screen/product' },
                  { icon: '📦', label: 'Physical\nDelivery', route: '/screen/delivery' },
                  { icon: '💎', label: 'Jewellery\nExchange', route: '/screen/jewellery' },
                ].map(d => <SmallDestCard key={d.label} icon={d.icon} label={d.label} route={d.route} color={C.gold} navigate={navigate} />)}
              </div>
            </div>

            {/* Row: Account */}
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>ACCOUNT</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 40, height: 2, background: '#9999A060' }} />
                  <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '7px solid #9999A060' }} />
                </div>
                {[
                  { icon: '👤', label: 'Account\nInfo', route: '/screen/account' },
                  { icon: '🔐', label: 'Profile', route: '/screen/profile' },
                ].map(d => <SmallDestCard key={d.label} icon={d.icon} label={d.label} route={d.route} color={C.muted} navigate={navigate} />)}
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            SUMMARY STATS
        ══════════════════════════════════════ */}
        <div style={{ marginTop: 72, paddingTop: 40, borderTop: `1px solid ${C.border}`, display: 'flex', gap: 16 }}>
          {[
            { label: 'Total Screens',       value: '14',      color: C.text },
            { label: 'Core Screens',         value: '6',       color: C.gold },
            { label: 'User Flows',           value: '3',       color: C.blue },
            { label: 'Interactive Elements', value: '50+',     color: C.green },
            { label: 'Dead Ends',            value: '0',       color: C.green },
            { label: 'Navigation Paths',     value: '14',      color: C.muted },
          ].map(stat => (
            <div key={stat.label} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: '16px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: stat.color, marginBottom: 6 }}>{stat.value}</div>
              <div style={{ fontSize: 10, color: C.dim, lineHeight: 1.3 }}>{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
