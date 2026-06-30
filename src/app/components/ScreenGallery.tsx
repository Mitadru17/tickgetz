import { useNavigate } from 'react-router';

const SCREENS = [
  { id: 'main',         label: 'Main Dashboard', route: '/screen/main',         number: '01' },
  { id: 'gold',         label: 'Gold Dashboard', route: '/screen/gold',         number: '02' },
  { id: 'buy',          label: 'Buy Gold',        route: '/screen/buy',          number: '03' },
  { id: 'sell',         label: 'Sell Gold',       route: '/screen/sell',         number: '04' },
  { id: 'buy-success',  label: 'Buy Success',     route: '/screen/buy-success',  number: '05' },
  { id: 'sell-success', label: 'Sell Success',    route: '/screen/sell-success', number: '06' },
];

const COLORS: Record<string, string> = {
  main: '#FF6B35',
  gold: '#C9A84C',
  buy: '#C9A84C',
  sell: '#34C759',
  'buy-success': '#C9A84C',
  'sell-success': '#34C759',
};

const DESCRIPTIONS: Record<string, string> = {
  main: 'Entry point · Gold tab',
  gold: 'Portfolio · Rates · Actions',
  buy: 'Metal selector · Order · Pay',
  sell: 'Holdings · Quantity · Payout',
  'buy-success': 'Confirmation · Holdings',
  'sell-success': 'Payout · Settlement · Confirm',
};

export default function ScreenGallery() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#050507',
        overflowX: 'auto',
        overflowY: 'auto',
        padding: '48px 56px 72px',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 52 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 26, fontWeight: 900, color: '#C9A84C', letterSpacing: -0.5 }}>Ticgetz Gold</span>
          <div style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 6, padding: '3px 10px' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#C9A84C', letterSpacing: 1 }}>REDESIGN</span>
          </div>
        </div>
        <div style={{ fontSize: 13, color: '#555560' }}>
          6 screens — click any card to open full screen
        </div>
        <button
          onClick={() => navigate('/flow')}
          style={{
            marginTop: 16,
            background: 'rgba(74,158,255,0.1)',
            border: '1px solid rgba(74,158,255,0.3)',
            borderRadius: 10, padding: '8px 18px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
          }}
        >
          <span style={{ fontSize: 14 }}>🗺️</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#4A9EFF' }}>View User Flow Board →</span>
        </button>
      </div>

      {/* Screen grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
        {SCREENS.map((screen) => {
          const accent = COLORS[screen.id];
          return (
            <div
              key={screen.id}
              onClick={() => navigate(screen.route)}
              style={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
              }}
            >
              {/* Phone card */}
              <div
                style={{
                  width: 220,
                  height: 477,
                  borderRadius: 28,
                  background: '#0A0A0B',
                  border: '1px solid #2A2A30',
                  boxShadow: `0 0 0 6px #0A0A0B, 0 20px 60px rgba(0,0,0,0.8)`,
                  overflow: 'hidden',
                  position: 'relative',
                  transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 6px #0A0A0B, 0 0 0 7px ${accent}40, 0 28px 70px rgba(0,0,0,0.9)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 6px #0A0A0B, 0 20px 60px rgba(0,0,0,0.8)`;
                }}
              >
                {/* Scaled screen preview */}
                <div style={{
                  width: 390,
                  height: 844,
                  transform: 'scale(0.5641)',
                  transformOrigin: 'top left',
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}>
                  <ScreenPreview screenId={screen.id} />
                </div>

                {/* Hover overlay with open indicator */}
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: 28,
                  background: 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.18s',
                }}
                  className="card-overlay"
                />
              </div>

              {/* Label below card */}
              <div style={{ padding: '14px 4px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 1 }}>{screen.number}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#F5F5F0' }}>{screen.label}</span>
                </div>
                <span style={{ fontSize: 11, color: '#555560' }}>{DESCRIPTIONS[screen.id]}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer flow */}
      <div style={{ marginTop: 64, paddingTop: 32, borderTop: '1px solid #1A1A1E' }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#555560', letterSpacing: 1, marginBottom: 16 }}>PROTOTYPE FLOW</div>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          {[
            'Main Dashboard', '→', 'Gold Dashboard', '→', 'Buy Gold', '→', 'Buy Success', '→', 'Gold Dashboard',
          ].map((item, i) => (
            <span key={i} style={{
              fontSize: 12,
              color: item === '→' ? '#2A2A30' : '#9999A0',
              fontWeight: item === '→' ? 400 : 500,
            }}>
              {item}
            </span>
          ))}
          <span style={{ fontSize: 12, color: '#2A2A30', margin: '0 8px' }}>·</span>
          {[
            'Gold Dashboard', '→', 'Sell Gold', '→', 'Sell Success', '→', 'Gold Dashboard',
          ].map((item, i) => (
            <span key={`b${i}`} style={{
              fontSize: 12,
              color: item === '→' ? '#2A2A30' : '#9999A0',
              fontWeight: item === '→' ? 400 : 500,
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenPreview({ screenId }: { screenId: string }) {
  const bg = screenId === 'main' ? '#FFFFFF' : '#0A0A0B';

  const previews: Record<string, React.ReactNode> = {
    main: <MainPreview />,
    gold: <GoldPreview />,
    buy: <BuyPreview />,
    sell: <SellPreview />,
    'buy-success': <BuySuccessPreview />,
    'sell-success': <SellSuccessPreview />,
  };

  return (
    <div style={{ width: 390, height: 844, background: bg, overflow: 'hidden', position: 'relative' }}>
      {previews[screenId]}
    </div>
  );
}

/* ─── Lightweight static previews of each screen ─── */

function MainPreview() {
  return (
    <div style={{ width: '100%', height: '100%', background: '#FFFFFF', fontFamily: 'Inter, sans-serif' }}>
      {/* Top nav */}
      <div style={{ padding: '52px 16px 12px', borderBottom: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: '#FF6B35' }} />
          <span style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>Bengaluru, India</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#1A1A1A' }}>Hi, Mitadrul</span>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: '#FF6B35', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 13, color: '#FFF', fontWeight: 700 }}>M</span>
          </div>
        </div>
      </div>
      {/* Search */}
      <div style={{ padding: '12px 16px' }}>
        <div style={{ background: '#F5F5F5', borderRadius: 22, height: 44, display: 'flex', alignItems: 'center', padding: '0 14px' }}>
          <span style={{ fontSize: 14, color: '#9999A0' }}>Search events</span>
        </div>
      </div>
      {/* Chips */}
      <div style={{ padding: '0 16px', display: 'flex', gap: 8, marginBottom: 12 }}>
        {['All', 'Movie', 'Concert', 'Theatre'].map((c, i) => (
          <div key={c} style={{ height: 32, padding: '0 14px', borderRadius: 16, background: i === 0 ? '#FF6B35' : 'transparent', border: i === 0 ? 'none' : '1px solid #E0E0E0', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: i === 0 ? '#FFF' : '#1A1A1A' }}>{c}</span>
          </div>
        ))}
      </div>
      {/* Gold Banner */}
      <div style={{ margin: '0 16px', borderRadius: 16, background: 'linear-gradient(135deg, #0A0A0B, #1A1408)', padding: 16, minHeight: 110, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97A, transparent)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#C9A84C', marginBottom: 4 }}>Ticgetz</div>
            <div style={{ fontSize: 11, color: '#E8C97A' }}>Invest Smart, Save in Gold.</div>
            <div style={{ fontSize: 10, color: '#9999A0', marginTop: 2 }}>Build India's Future.</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, background: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 22 }}>₹</span>
            </div>
            <div style={{ background: '#C9A84C', borderRadius: 8, padding: '7px 14px' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#0A0A0B' }}>Buy Gold</span>
            </div>
          </div>
        </div>
      </div>
      {/* Movies */}
      <div style={{ padding: '20px 16px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A1A' }}>Coming Soon</span>
        <span style={{ fontSize: 12, color: '#9999A0' }}>Releasing soon</span>
      </div>
      <div style={{ padding: '0 16px', display: 'flex', gap: 12 }}>
        {[['#E8340A', 'Peddi'], ['#1A1A2E', 'Toxic'], ['#1E3A5F', 'Spider-Man']].map(([color, title]) => (
          <div key={title} style={{ width: 120, height: 170, borderRadius: 12, background: color, position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', top: 8, left: 8, background: '#FF6B35', borderRadius: 4, padding: '2px 6px' }}>
              <span style={{ fontSize: 8, color: '#FFF', fontWeight: 700 }}>COMING SOON</span>
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 8px 8px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', borderRadius: '0 0 12px 12px' }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#FFF' }}>{title}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Tab bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 83, background: '#FFF', borderTop: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-around', paddingTop: 8, alignItems: 'flex-start' }}>
        {['Bookings', 'Home', 'Gold'].map((t, i) => (
          <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 24, height: 24, borderRadius: i === 2 ? 6 : 12, background: i === 2 ? 'linear-gradient(135deg, #C9A84C, #E8C97A)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {i === 2 && <span style={{ fontSize: 12, fontWeight: 800, color: '#0A0A0B' }}>G</span>}
              {i === 1 && <span style={{ fontSize: 18 }}>🏠</span>}
              {i === 0 && <span style={{ fontSize: 18 }}>🎟️</span>}
            </div>
            <span style={{ fontSize: 10, color: i === 2 ? '#C9A84C' : i === 1 ? '#FF6B35' : '#9999A0' }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoldPreview() {
  const C = { card: '#141416', gold: '#C9A84C', goldLight: '#E8C97A', text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30', green: '#34C759', red: '#FF3B30', elevated: '#1C1C1F' };
  return (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0B', fontFamily: 'Inter, sans-serif', overflowY: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '52px 20px 12px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>Ticgetz</span>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: '5px 10px' }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: C.text, letterSpacing: 1 }}>AUGMONT</span>
        </div>
        <div style={{ width: 34, height: 34, borderRadius: 17, background: C.elevated, border: `1.5px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>M</span>
        </div>
      </div>
      {/* Portfolio Hero */}
      <div style={{ margin: '16px 20px 0', background: 'linear-gradient(135deg, #141416, #1A1610)', borderRadius: 20, border: `1px solid ${C.border}`, padding: 18, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, ${C.goldLight}, transparent)` }} />
        <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1, marginBottom: 4 }}>TOTAL PORTFOLIO VALUE</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: C.text, marginBottom: 4 }}>₹2,45,819.40</div>
        <div style={{ fontSize: 13, color: C.green, marginBottom: 12 }}>↑ +₹3,241.20 (1.34%) today</div>
        <div style={{ height: 1, background: C.border, marginBottom: 12 }} />
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, background: 'rgba(201,168,76,0.06)', borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 9, color: C.muted, marginBottom: 4 }}>GOLD</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>2.4800 gm</div>
          </div>
          <div style={{ flex: 1, background: C.elevated, borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 9, color: C.muted, marginBottom: 4 }}>SILVER</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>18.0000 gm</div>
          </div>
        </div>
      </div>
      {/* Live rates */}
      <div style={{ margin: '14px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <div style={{ width: 7, height: 7, borderRadius: 4, background: C.green }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>LIVE MARKET RATES</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[{ metal: 'GOLD', buy: '₹15,743.86', sell: '₹14,755.95', border: 'rgba(201,168,76,0.3)' }, { metal: 'SILVER', buy: '₹266.27', sell: '₹243.45', border: 'rgba(192,192,200,0.2)' }].map(r => (
            <div key={r.metal} style={{ flex: 1, background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${r.border}` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: r.metal === 'GOLD' ? C.gold : '#C0C0C8', marginBottom: 6 }}>{r.metal}</div>
              <div style={{ fontSize: 9, color: C.green, marginBottom: 2 }}>BUY</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: C.text, marginBottom: 6 }}>{r.buy}</div>
              <div style={{ height: 1, background: C.border, marginBottom: 6 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 9, color: C.red }}>SELL</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{r.sell}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick actions */}
      <div style={{ margin: '14px 20px 0' }}>
        <div style={{ fontSize: 9, color: C.dim, letterSpacing: 1, marginBottom: 8 }}>QUICK ACTIONS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: 'Buy Gold', sub: 'Invest now', iconBg: 'rgba(201,168,76,0.1)', border: 'rgba(201,168,76,0.3)', emoji: '↓' },
            { label: 'Sell Gold', sub: 'Instant payout', iconBg: 'rgba(52,199,89,0.1)', border: 'rgba(52,199,89,0.2)', emoji: '↑' },
            { label: 'Delivery', sub: '7–10 days', iconBg: 'rgba(153,153,160,0.1)', border: C.border, emoji: '📦' },
            { label: 'History', sub: 'View all', iconBg: 'rgba(153,153,160,0.1)', border: C.border, emoji: '📋' },
          ].map(a => (
            <div key={a.label} style={{ background: C.card, borderRadius: 14, padding: '14px 12px', border: `1px solid ${a.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: a.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, marginBottom: 8 }}>{a.emoji}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{a.label}</div>
              <div style={{ fontSize: 10, color: C.muted }}>{a.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyPreview() {
  const C = { card: '#141416', gold: '#C9A84C', text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30', green: '#34C759', elevated: '#1C1C1F' };
  return (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0B', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div style={{ padding: '52px 16px 12px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🛒</div>
          <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>Buy Gold</span>
        </div>
        <div style={{ background: C.elevated, borderRadius: 16, padding: '6px 12px', border: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 12, color: C.muted }}>Refresh</span>
        </div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        {/* Metal selector */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex', marginBottom: 14 }}>
          <div style={{ flex: 1, borderRadius: 10, padding: '10px 8px', background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: 'radial-gradient(circle at 35% 35%, #E8C97A, #8A6D2F)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0A0A0B' }}>Gold · ₹15,744/g</span>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: 'radial-gradient(circle at 35% 35%, #E0E0E8, #808090)' }} />
            <span style={{ fontSize: 13, color: C.dim }}>Silver · ₹266/g</span>
          </div>
        </div>
        {/* Rate */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 9, color: C.muted, letterSpacing: 1, marginBottom: 3 }}>LIVE BUY RATE</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>₹15,743.86</div>
            <div style={{ fontSize: 10, color: C.dim }}>per gram · incl. 3% GST</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginBottom: 3 }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: C.green }} />
              <span style={{ fontSize: 9, color: C.green, fontWeight: 700 }}>LIVE</span>
            </div>
            <span style={{ fontSize: 10, color: C.muted }}>Valid 14:32</span>
          </div>
        </div>
        {/* Input */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.gold}`, height: 60, display: 'flex', alignItems: 'center', padding: '0 16px', marginBottom: 12, gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: C.muted }}>gm</span>
          <span style={{ flex: 1, textAlign: 'right', fontSize: 26, fontWeight: 800, color: C.text }}>1.0000</span>
        </div>
        {/* Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
          {['0.1gm', '0.5gm', '1gm', '5gm', '10gm'].map((c, i) => (
            <div key={c} style={{ padding: '7px 12px', borderRadius: 20, background: i === 2 ? 'rgba(201,168,76,0.12)' : C.elevated, border: `1px solid ${i === 2 ? C.gold : C.border}` }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: i === 2 ? C.gold : C.muted }}>{c}</span>
            </div>
          ))}
        </div>
        {/* Order Summary */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 12 }}>🧾 Order Summary</div>
          {[['Rate', '₹15,743.86/gm'], ['Amount', '₹15,743.86'], ['GST (3%)', '₹472.32']].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
              <span style={{ fontSize: 11, color: C.text }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Total</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: C.gold }}>₹16,216.18</span>
          </div>
        </div>
        {/* CTA */}
        <div style={{ background: C.gold, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Proceed to Pay · ₹16,216.18 →</span>
        </div>
      </div>
    </div>
  );
}

function SellPreview() {
  const C = { card: '#141416', gold: '#C9A84C', text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30', green: '#34C759', red: '#FF3B30', elevated: '#1C1C1F' };
  return (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0B', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ padding: '52px 16px 12px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(52,199,89,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 14, color: C.green }}>↑</span>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>Sell Gold</span>
        </div>
        <div style={{ background: C.elevated, borderRadius: 16, padding: '6px 12px', border: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 12, color: C.muted }}>Refresh</span>
        </div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        {/* Holdings card */}
        <div style={{ background: 'rgba(13,26,13,0.6)', borderRadius: 16, border: '1px solid rgba(52,199,89,0.3)', padding: 16, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #34C759, transparent)' }} />
          <div style={{ fontSize: 9, color: C.green, letterSpacing: 1, marginBottom: 6 }}>AVAILABLE TO SELL</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.text, marginBottom: 4 }}>2.4800 gm</div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>≈ ₹36,594 at current rates</div>
          <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', marginBottom: 8 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: C.muted }}>Current Sell Rate</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>₹14,755.95/gm</span>
          </div>
        </div>
        {/* Input */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.green}`, height: 60, display: 'flex', alignItems: 'center', padding: '0 16px', marginBottom: 10, gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: C.muted }}>gm</span>
          <span style={{ flex: 1, textAlign: 'right', fontSize: 26, fontWeight: 800, color: C.text }}>1.0000</span>
        </div>
        {/* Progress bar */}
        <div style={{ height: 4, background: C.border, borderRadius: 2, marginBottom: 12, overflow: 'hidden' }}>
          <div style={{ width: '40%', height: '100%', background: C.green, borderRadius: 2 }} />
        </div>
        {/* Chips */}
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 14 }}>
          {['0.1gm', '0.5gm', '1gm', '2gm', 'All (2.48gm)'].map((c, i) => (
            <div key={c} style={{ padding: '7px 12px', borderRadius: 20, background: i === 2 ? 'rgba(52,199,89,0.1)' : C.elevated, border: `1px solid ${i === 2 ? C.green : C.border}` }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: i === 2 ? C.green : C.muted }}>{c}</span>
            </div>
          ))}
        </div>
        {/* Summary */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 12 }}>📋 Sell Summary</div>
          {[['Sell Rate', '₹14,755.95/gm'], ['Gross Amount', '₹14,755.95'], ['TDS (1%)', '– ₹147.56']].map(([l, v], i) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
              <span style={{ fontSize: 11, color: i === 2 ? C.red : C.text }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>You Receive</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: C.green }}>₹14,608.39</span>
          </div>
        </div>
        {/* CTA */}
        <div style={{ background: C.green, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Proceed to Sell · ₹14,608.39 →</span>
        </div>
      </div>
    </div>
  );
}

function BuySuccessPreview() {
  const C = { card: '#141416', gold: '#C9A84C', goldLight: '#E8C97A', text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30', green: '#34C759', elevated: '#1C1C1F' };
  return (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0B', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 20px 20px' }}>
      {/* Success ring */}
      <div style={{ width: 120, height: 120, borderRadius: 60, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 60, border: '1.5px solid rgba(201,168,76,0.2)' }} />
        <div style={{ position: 'absolute', inset: 12, borderRadius: 60, border: '1.5px solid rgba(201,168,76,0.35)' }} />
        <div style={{ width: 68, height: 68, borderRadius: 34, background: `radial-gradient(circle at 35% 30%, ${C.goldLight}, ${C.gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(201,168,76,0.4)' }}>
          <span style={{ fontSize: 30, color: '#0A0A0B', fontWeight: 900 }}>✓</span>
        </div>
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: C.text, textAlign: 'center', marginBottom: 6 }}>Gold Added to Your Portfolio</div>
      <div style={{ fontSize: 13, color: C.muted, textAlign: 'center', marginBottom: 24 }}>₹16,216.18 invested successfully</div>
      {/* Card */}
      <div style={{ width: '100%', background: 'linear-gradient(135deg, #141416, #1A1610)', borderRadius: 20, border: '1px solid rgba(201,168,76,0.3)', padding: 18, marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97A, transparent)' }} />
        <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 6 }}>YOU NOW OWN</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: C.gold, textAlign: 'center', marginBottom: 4 }}>3.4800 gm</div>
        <div style={{ fontSize: 12, color: C.dim, textAlign: 'center', marginBottom: 14 }}>24K 999 Purity Gold · Augmont Vault</div>
        <div style={{ height: 1, background: C.border, marginBottom: 12 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: C.muted }}>Total Portfolio Value</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>₹2,61,827.40</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: C.muted }}>Today's Change</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>↑ +₹4,848 (+1.89%)</span>
        </div>
      </div>
      {/* CTA */}
      <div style={{ width: '100%', background: C.gold, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Back to Portfolio →</span>
      </div>
    </div>
  );
}

function SellSuccessPreview() {
  const C = { card: '#141416', text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30', green: '#34C759', elevated: '#1C1C1F' };
  return (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0B', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 20px 20px' }}>
      {/* Success ring */}
      <div style={{ width: 120, height: 120, borderRadius: 60, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 60, border: '1.5px solid rgba(52,199,89,0.2)' }} />
        <div style={{ position: 'absolute', inset: 12, borderRadius: 60, border: '1.5px solid rgba(52,199,89,0.35)' }} />
        <div style={{ width: 68, height: 68, borderRadius: 34, background: 'radial-gradient(circle at 35% 30%, #5EDB7A, #34C759)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(52,199,89,0.35)' }}>
          <span style={{ fontSize: 28, color: '#0A0A0B', fontWeight: 900 }}>₹</span>
        </div>
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: C.text, textAlign: 'center', marginBottom: 6 }}>Sell Order Placed</div>
      <div style={{ fontSize: 13, color: C.muted, textAlign: 'center', marginBottom: 24 }}>₹14,608.39 will be credited to your account</div>
      {/* Payout card */}
      <div style={{ width: '100%', background: 'linear-gradient(135deg, #0D1A0D, #141416)', borderRadius: 20, border: '1px solid rgba(52,199,89,0.25)', padding: 18, marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #34C759, #5EDB7A, transparent)' }} />
        <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 6 }}>AMOUNT CREDITED</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: C.green, textAlign: 'center', marginBottom: 4 }}>₹14,608.39</div>
        <div style={{ fontSize: 12, color: C.dim, textAlign: 'center', marginBottom: 14 }}>After 1% TDS deduction</div>
        <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', marginBottom: 12 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: C.muted }}>Remaining Holdings</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>1.4800 gm</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: C.muted }}>Portfolio Value</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>₹2,30,837.40</span>
        </div>
      </div>
      {/* CTA */}
      <div style={{ width: '100%', background: C.green, borderRadius: 14, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#0A0A0B' }}>Back to Portfolio →</span>
      </div>
    </div>
  );
}
