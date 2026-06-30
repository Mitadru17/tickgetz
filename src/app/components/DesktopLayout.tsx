import { Outlet, useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import {
  Home, ShoppingCart, TrendingUp, User,
  Package, Gem, History, Truck,
  ArrowDownCircle, ArrowUpCircle, Bell, ChevronRight,
} from 'lucide-react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30', blue: '#0A84FF', purple: '#BF5AF2',
};

// Dashboard IS the gold dashboard — only one entry, no duplicate
const NAV = [
  { icon: Home,            label: 'Dashboard',    path: '/d/gold' },
  { icon: TrendingUp,      label: 'Market',       path: '/d/market' },
  { icon: ArrowDownCircle, label: 'Buy Gold',     path: '/d/buy' },
  { icon: ArrowUpCircle,   label: 'Sell Gold',    path: '/d/sell' },
  { icon: Package,         label: 'Products',     path: '/d/product' },
  { icon: Gem,             label: 'Jewellery',    path: '/d/jewellery' },
  { icon: History,         label: 'Transactions', path: '/d/transactions' },
  { icon: Truck,           label: 'Delivery',     path: '/d/delivery' },
];

const TICKER_ITEMS = [
  { label: 'GOLD 24K',    buy: '₹15,743', sell: '₹14,755', chg: '+1.34%', up: true },
  { label: 'SILVER 999',  buy: '₹266',    sell: '₹243',    chg: '+0.82%', up: true },
  { label: 'MCX GOLD',    buy: '₹73,240', sell: '',         chg: '+1.2%',  up: true },
  { label: 'MCX SILVER',  buy: '₹93,840', sell: '',         chg: '+0.9%',  up: true },
  { label: 'USD/INR',     buy: '₹83.42',  sell: '',         chg: '-0.1%',  up: false },
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]; // duplicate for seamless loop
  return (
    <div style={{ background: '#0D0D10', borderBottom: `1px solid ${C.border}`, height: 30, overflow: 'hidden', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(to right,#0D0D10,transparent)', zIndex: 1, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(to left,#0D0D10,transparent)', zIndex: 1, pointerEvents: 'none' }} />
      <div className="ticker-track" style={{ display: 'flex', alignItems: 'center', gap: 32, paddingLeft: 24 }}>
        {items.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, whiteSpace: 'nowrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.label.includes('GOLD') ? C.gold : item.label.includes('SILVER') ? '#C0C0C8' : C.muted }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: item.label.includes('GOLD') ? C.gold : item.label.includes('SILVER') ? '#C0C0C8' : C.muted }}>{item.label}</span>
            </div>
            {item.buy && <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>{item.buy}</span>}
            {item.sell && <><span style={{ fontSize: 9, color: C.red, fontWeight: 700 }}>SELL</span><span style={{ fontSize: 11, fontWeight: 600, color: C.text }}>{item.sell}</span></>}
            <span style={{ fontSize: 10, fontWeight: 700, color: item.up ? C.green : C.red }}>{item.chg}</span>
            <div style={{ width: 1, height: 12, background: C.border }} />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes ticker-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .ticker-track { animation: ticker-scroll 26s linear infinite; width: max-content; }
        .ticker-track:hover { animation-play-state: paused; }
        @keyframes pulse-dot { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        .live-dot { animation: pulse-dot 1.8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export function DesktopLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div style={{ display: 'flex', height: '100vh', background: C.bg, fontFamily: "'Inter', sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside className="d-sidebar">

        {/* Logo */}
        <div style={{ padding: '18px 18px 14px', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 21, fontWeight: 800, color: C.gold, letterSpacing: -0.5 }}>Ticgetz</span>
            <div style={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 6, padding: '3px 7px' }}>
              <span style={{ fontSize: 7, fontWeight: 800, color: C.text, letterSpacing: 1 }}>AUGMONT</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div className="live-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: C.green }} />
            <span style={{ fontSize: 10, color: C.muted }}>Markets Live · 14:32</span>
          </div>
        </div>

        {/* Portfolio mini card */}
        <div onClick={() => navigate('/d/gold')}
          style={{ padding: '14px 18px', borderBottom: `1px solid ${C.border}`, cursor: 'pointer', transition: 'background 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(201,168,76,0.05)')}
          onMouseLeave={e => (e.currentTarget.style.background = '')}>
          <div style={{ fontSize: 8, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 6 }}>PORTFOLIO VALUE</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 4, letterSpacing: -0.5 }}>₹2,45,819</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
            <TrendingUp size={11} color={C.green} />
            <span style={{ fontSize: 11, fontWeight: 600, color: C.green }}>+₹3,241 (1.34%) today</span>
          </div>
          <div style={{ display: 'flex', gap: 7 }}>
            <div style={{ flex: 1, background: 'rgba(201,168,76,0.08)', borderRadius: 7, padding: '6px 8px', border: '1px solid rgba(201,168,76,0.12)' }}>
              <div style={{ fontSize: 8, color: C.muted, marginBottom: 2 }}>Gold 24K</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.gold }}>2.48 gm</div>
            </div>
            <div style={{ flex: 1, background: C.elevated, borderRadius: 7, padding: '6px 8px', border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 8, color: C.muted, marginBottom: 2 }}>Silver 999</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#C0C0C8' }}>18 gm</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '8px 10px', overflowY: 'auto', scrollbarWidth: 'none' }}>
          {NAV.map(item => {
            const active = pathname === item.path;
            return (
              <motion.button
                key={item.path}
                whileHover={{ x: 2, background: active ? 'rgba(201,168,76,0.12)' : 'rgba(255,255,255,0.03)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(item.path)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 12px', borderRadius: 9, border: 'none', cursor: 'pointer', marginBottom: 1,
                  background: active ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0)',
                  textAlign: 'left',
                  transition: 'background 0.12s',
                }}
              >
                <div style={{ width: 28, height: 28, borderRadius: 8, background: active ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <item.icon size={15} color={active ? C.gold : C.dim} />
                </div>
                <span style={{ fontSize: 13, fontWeight: active ? 700 : 400, color: active ? C.gold : C.muted }}>
                  {item.label}
                </span>
                {active && <div style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: C.gold, flexShrink: 0 }} />}
              </motion.button>
            );
          })}
        </nav>

        {/* Quick CTAs */}
        <div style={{ padding: '10px 12px', borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, display: 'flex', gap: 7 }}>
          <motion.button whileTap={{ scale: 0.95 }} whileHover={{ boxShadow: '0 4px 16px rgba(201,168,76,0.3)' }} onClick={() => navigate('/d/buy')}
            style={{ flex: 1, height: 36, borderRadius: 9, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            ↓ Buy
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/d/sell')}
            style={{ flex: 1, height: 36, borderRadius: 9, border: `1px solid rgba(52,199,89,0.3)`, background: 'rgba(52,199,89,0.08)', color: C.green, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            ↑ Sell
          </motion.button>
        </div>

        {/* Profile */}
        <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', transition: 'background 0.15s' }} onClick={() => navigate('/d/profile')}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
          onMouseLeave={e => (e.currentTarget.style.background = '')}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#0A0A0B' }}>M</span>
            </div>
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderRadius: 5, background: C.green, border: '2px solid #141416' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Meera Sharma</div>
            <div style={{ fontSize: 10, color: C.muted }}>KYC Verified ✓</div>
          </div>
          <Bell size={14} color={C.dim} />
        </div>
      </aside>

      {/* ── Main area ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar with ticker */}
        <Ticker />

        {/* Scrollable content */}
        <main style={{ flex: 1, overflowY: 'auto', minHeight: 0, scrollbarWidth: 'none' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
