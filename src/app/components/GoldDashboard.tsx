import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { Bell, ChevronRight, TrendingUp, ChevronLeft, ChevronRight as ChevronRightIcon, ArrowDownCircle, ArrowUpCircle, Package, Clock } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'motion/react';

// Ease curves
const SPRING = { type: 'spring', stiffness: 380, damping: 28 } as const;
const EASE_OUT = { duration: 0.38, ease: [0.22, 1, 0.36, 1] } as const;

function useCountUp(target: number, duration = 1100) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const raf = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const BANNERS = [
  { id: 0, emoji: '🎁', title: 'Zero Making Charges', sub: 'On your first physical delivery order', badge: 'LIMITED', badgeBg: C.gold, bg: 'linear-gradient(135deg, #1A1208 0%, #2A1F0A 100%)', border: 'rgba(201,168,76,0.35)' },
  { id: 1, emoji: '📅', title: 'SIP from ₹100/month', sub: 'Auto-invest in gold every month', badge: 'NEW', badgeBg: C.green, bg: 'linear-gradient(135deg, #081408 0%, #0A2610 100%)', border: 'rgba(52,199,89,0.35)' },
  { id: 2, emoji: '💌', title: 'Refer & Earn Gold', sub: 'Get ₹500 gold for every friend you refer', badge: 'HOT', badgeBg: '#FF6B9D', bg: 'linear-gradient(135deg, #18080A 0%, #260A0F 100%)', border: 'rgba(255,107,157,0.35)' },
];

export default function GoldDashboard() {
  const navigate = useNavigate();
  const [txTab, setTxTab] = useState<'buy' | 'sell'>('buy');
  const [infoTab, setInfoTab] = useState<'transactions' | 'account'>('transactions');
  const [bannerIdx, setBannerIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: false });
  const portfolioVal = useCountUp(245819);

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i + 1) % BANNERS.length), 3500);
    return () => clearInterval(t);
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  const b = BANNERS[bannerIdx];

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Header */}
      <div style={{ height: 56, padding: '0 20px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.bg }}>
        <button className="pressable" onClick={() => navigate('/screen/main')} style={{ background: 'none', border: 'none', padding: 0 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: C.gold, letterSpacing: -0.5 }}>Ticgetz</span>
        </button>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: '5px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: C.text, letterSpacing: 1 }}>AUGMONT</span>
          <span style={{ fontSize: 7, color: C.muted, letterSpacing: 0.5 }}>GOLD FOR ALL</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="icon-btn" style={{ background: 'none', border: 'none', padding: 4 }}>
            <Bell size={20} color={C.muted} />
          </button>
          <button className="pressable" onClick={() => navigate('/screen/profile')} style={{ width: 34, height: 34, borderRadius: 17, background: C.elevated, border: `1.5px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>M</span>
          </button>
        </div>
      </div>

      {/* ── Buy / Sell Price Ticker Strip – infinite loop ── */}
      <div style={{ background: '#0D0D10', borderBottom: `1px solid ${C.border}`, overflow: 'hidden', height: 26, display: 'flex', alignItems: 'center', position: 'relative' }}>
        {/* fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 24, background: 'linear-gradient(to right, #0D0D10, transparent)', zIndex: 1, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 24, background: 'linear-gradient(to left, #0D0D10, transparent)', zIndex: 1, pointerEvents: 'none' }} />

        {/* Render the row twice — second copy makes the loop seamless */}
        <div className="ticker-track">
          {[0, 1].map(copy => (
            <div key={copy} style={{ display: 'flex', alignItems: 'center', gap: 16, paddingRight: 40 }}>
              {/* GOLD */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.gold }} />
                <span style={{ fontSize: 9, fontWeight: 700, color: C.gold, letterSpacing: 0.8, whiteSpace: 'nowrap' }}>GOLD 24K</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: C.green }}>BUY</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>₹15,743</span>
                <span style={{ fontSize: 8, color: C.dim }}>/g</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: C.red }}>SELL</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>₹14,755</span>
                <span style={{ fontSize: 8, color: C.dim }}>/g</span>
              </div>
              <div style={{ width: 1, height: 11, background: C.border, flexShrink: 0 }} />

              {/* SILVER */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C0C0C8' }} />
                <span style={{ fontSize: 9, fontWeight: 700, color: '#C0C0C8', letterSpacing: 0.8, whiteSpace: 'nowrap' }}>SILVER 999</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: C.green }}>BUY</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>₹266</span>
                <span style={{ fontSize: 8, color: C.dim }}>/g</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: C.red }}>SELL</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>₹243</span>
                <span style={{ fontSize: 8, color: C.dim }}>/g</span>
              </div>
              <div style={{ width: 1, height: 11, background: C.border, flexShrink: 0 }} />

              {/* MCX GOLD */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap' }}>MCX GOLD</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.text }}>₹73,240</span>
                <span style={{ fontSize: 9, fontWeight: 600, color: C.green }}>▲ 1.34%</span>
              </div>
              <div style={{ width: 1, height: 11, background: C.border, flexShrink: 0 }} />

              {/* MCX SILVER */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap' }}>MCX SILVER</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.text }}>₹93,840</span>
                <span style={{ fontSize: 9, fontWeight: 600, color: C.green }}>▲ 0.82%</span>
              </div>
              <div style={{ width: 1, height: 11, background: C.border, flexShrink: 0 }} />

              {/* LIVE dot */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <div className="animate-pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: C.green }} />
                <span style={{ fontSize: 8, color: C.dim, whiteSpace: 'nowrap' }}>LIVE</span>
              </div>
              <div style={{ width: 32, flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: '8px 20px 0' }}>
        <button className="pressable" onClick={() => navigate('/screen/main')} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', padding: 0 }}>
          <ChevronLeft size={14} color={C.dim} />
          <span style={{ fontSize: 12, color: C.dim }}>Main Dashboard</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '10px 20px 100px' }}>

        {/* ── Quick Actions – at top, no scroll needed ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...EASE_OUT, delay: 0.05 }}
          style={{ marginBottom: 16 }}
        >
          <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: '1.2px', marginBottom: 10 }}>QUICK ACTIONS</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
            {([
              { label: 'Buy',      sub: 'Gold/Silver', path: '/screen/buy',          bg: 'rgba(201,168,76,0.1)',   border: 'rgba(201,168,76,0.3)', icon: <ArrowDownCircle size={22} color={C.gold} />   },
              { label: 'Sell',     sub: 'Instant',     path: '/screen/sell',         bg: 'rgba(52,199,89,0.1)',    border: 'rgba(52,199,89,0.25)', icon: <ArrowUpCircle size={22} color={C.green} />   },
              { label: 'Delivery', sub: '7–10 days',   path: '/screen/delivery',     bg: 'rgba(153,153,160,0.08)', border: C.border,               icon: <Package size={22} color={C.muted} />        },
              { label: 'History',  sub: 'View all',    path: '/screen/transactions', bg: 'rgba(153,153,160,0.08)', border: C.border,               icon: <Clock size={22} color={C.muted} />           },
            ] as const).map((a, i) => (
              <motion.button
                key={a.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...SPRING, delay: 0.08 + i * 0.06 }}
                whileTap={{ scale: 0.9 }}
                whileHover={{ y: -2 }}
                onClick={() => navigate(a.path)}
                style={{ background: a.bg, borderRadius: 14, padding: '12px 6px', border: `1px solid ${a.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                {a.icon}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.text }}>{a.label}</div>
                  <div style={{ fontSize: 9, color: C.muted, marginTop: 1 }}>{a.sub}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Rotating Offer Banners – cross-fade ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...EASE_OUT, delay: 0.18 }}
          style={{ marginBottom: 16 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={b.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: b.bg, borderRadius: 14, border: `1px solid ${b.border}`, padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${b.badgeBg}60, transparent)` }} />
              <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 0.5, delay: 0.2 }} style={{ fontSize: 28, flexShrink: 0, display: 'block' }}>{b.emoji}</motion.span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>{b.title}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{b.sub}</div>
              </div>
              <div style={{ background: b.badgeBg, borderRadius: 5, padding: '3px 7px', flexShrink: 0 }}>
                <span style={{ fontSize: 8, fontWeight: 800, color: '#0A0A0B', letterSpacing: 0.8 }}>{b.badge}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: 7 }}>
            {BANNERS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setBannerIdx(i)}
                animate={{ width: i === bannerIdx ? 16 : 5, background: i === bannerIdx ? C.gold : C.border }}
                transition={SPRING}
                style={{ height: 5, borderRadius: 3, border: 'none', padding: 0, cursor: 'pointer' }}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Portfolio Hero Card ── */}
        <motion.button
          className="card-press"
          onClick={() => navigate('/screen/portfolio')}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...EASE_OUT, delay: 0.28 }}
          whileHover={{ y: -3, transition: { duration: 0.2 } }}
          whileTap={{ scale: 0.98 }}
          style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none', padding: 0, background: 'transparent', marginBottom: 16 }}>
          <div style={{ background: 'linear-gradient(135deg, #141416 0%, #1A1610 100%)', borderRadius: 20, border: `1px solid ${C.border}`, padding: 18, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, ${C.goldLight}, ${C.gold}, transparent)`, borderRadius: '20px 20px 0 0' }} />
            <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: C.muted, letterSpacing: '1px' }}>TOTAL PORTFOLIO VALUE</span>
              <div style={{ background: 'rgba(52,199,89,0.12)', borderRadius: 12, padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: C.green }} />
                <span style={{ fontSize: 10, fontWeight: 600, color: C.green }}>Active</span>
              </div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: C.text, letterSpacing: -1, margin: '6px 0' }}>
              ₹{portfolioVal.toLocaleString('en-IN')}<span style={{ fontSize: 20, fontWeight: 600 }}>.40</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <TrendingUp size={14} color={C.green} />
              <span style={{ fontSize: 13, fontWeight: 500, color: C.green }}>+₹3,241.20 (1.34%) today</span>
            </div>
            <div style={{ height: 1, background: C.border, margin: '14px 0' }} />
            <div style={{ display: 'flex', gap: 10 }}>
              {/* Gold */}
              <div style={{ flex: 1, background: 'rgba(201,168,76,0.06)', borderRadius: 12, padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 9, background: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)' }} />
                  <span style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 0.8 }}>GOLD</span>
                  <div style={{ background: 'rgba(201,168,76,0.2)', borderRadius: 3, padding: '1px 4px', border: `1px solid rgba(201,168,76,0.4)` }}>
                    <span style={{ fontSize: 8, fontWeight: 800, color: C.gold }}>24K</span>
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>2.4800 gm</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>₹39,042</div>
              </div>
              {/* Silver */}
              <div style={{ flex: 1, background: C.elevated, borderRadius: 12, padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 9, background: 'radial-gradient(circle at 35% 35%, #E0E0E8, #C0C0C8)' }} />
                  <span style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 0.8 }}>SILVER</span>
                  <div style={{ background: 'rgba(192,192,200,0.15)', borderRadius: 3, padding: '1px 4px', border: `1px solid rgba(192,192,200,0.25)` }}>
                    <span style={{ fontSize: 8, fontWeight: 800, color: '#C0C0C8' }}>999</span>
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>18.0000 gm</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>₹4,382</div>
              </div>
            </div>
            <div style={{ height: 1, background: C.border, margin: '12px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>Lifetime Returns</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.green }}>↑ ₹12,419 (5.3%)</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>Last Updated</div>
                <div style={{ fontSize: 12, fontWeight: 500, color: C.text }}>14:32</div>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: 10, right: 14, fontSize: 10, color: C.dim }}>Details →</div>
          </div>
        </motion.button>

        {/* ── Live Market Rates ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...EASE_OUT, delay: 0.36 }}
          style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div className="animate-pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: C.green }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>LIVE MARKET RATES</span>
            </div>
            <button className="pressable" onClick={() => navigate('/screen/market')} style={{ display: 'flex', alignItems: 'center', gap: 3, background: 'none', border: 'none', padding: 0 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: C.gold }}>Charts</span>
              <ChevronRight size={13} color={C.gold} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {([
              { metal: 'GOLD', purity: '24K 999', buy: '₹15,743', sell: '₹14,755', chg: '+1.2%', border: 'rgba(201,168,76,0.3)', color: C.gold, sub: '₹15,285 + ₹459 GST', circle: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)' },
              { metal: 'SILVER', purity: '999 Fine', buy: '₹266', sell: '₹243', chg: '+0.8%', border: 'rgba(192,192,200,0.2)', color: '#C0C0C8', sub: '₹259 + ₹8 GST', circle: 'radial-gradient(circle at 35% 35%, #E0E0E8, #C0C0C8)' },
            ] as const).map(r => (
              <button key={r.metal} className="card-press" onClick={() => navigate('/screen/market')} style={{ flex: 1, background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${r.border}`, position: 'relative', overflow: 'hidden', textAlign: 'left' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${r.color}60, transparent)` }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 9, background: r.circle }} />
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: r.color, letterSpacing: 0.8 }}>{r.metal}</div>
                    <div style={{ fontSize: 8, color: C.dim }}>{r.purity}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', background: 'rgba(52,199,89,0.1)', borderRadius: 4, padding: '2px 5px' }}>
                    <span style={{ fontSize: 9, fontWeight: 700, color: C.green }}>{r.chg}</span>
                  </div>
                </div>
                <div style={{ fontSize: 8, fontWeight: 700, color: C.green, letterSpacing: 0.8, marginBottom: 1 }}>BUY</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: C.text, marginBottom: 1 }}>{r.buy}</div>
                <div style={{ fontSize: 9, color: C.dim, marginBottom: 8 }}>{r.sub}</div>
                <div style={{ height: 1, background: C.border, marginBottom: 7 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 8, fontWeight: 700, color: C.red, letterSpacing: 0.8 }}>SELL</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{r.sell}</span>
                </div>
              </button>
            ))}
          </div>
          <motion.button whileTap={{ scale: 0.97 }} className="pressable" onClick={() => navigate('/screen/market')} style={{ width: '100%', marginTop: 8, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 10, padding: '7px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, cursor: 'pointer' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.muted }}>View Rate Charts  1D · 1W · 1M · 6M · 1Y</span>
            <ChevronRight size={13} color={C.muted} />
          </motion.button>
        </motion.div>

        {/* ── Trust Pills ── */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 16, paddingBottom: 2 }}>
          {['✓ 24K 999 Purity', '🔒 Insured Vault', '⚡ Instant Liquidity', '📋 Transparent Pricing', '🏛 SEBI Regulated'].map(p => (
            <div key={p} style={{ flexShrink: 0, background: C.elevated, borderRadius: 20, padding: '5px 10px', border: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: C.muted, whiteSpace: 'nowrap' }}>{p}</span>
            </div>
          ))}
        </div>

        {/* ── Gold & Silver Products – swipeable carousel ── */}
        {(() => {
          const products = [
            { name: 'Augmont 5g Gold Coin',    wt: '5g · 24K',   price: '₹78,719',    emoji: '🪙', badge: 'BESTSELLER', badgeBg: C.gold },
            { name: 'Augmont 2g Gold Coin',    wt: '2g · 24K',   price: '₹31,488',    emoji: '🪙', badge: null,          badgeBg: '' },
            { name: 'Augmont 20g Gold Bar',    wt: '20g · 24K',  price: '₹3,14,878',  emoji: '🏅', badge: 'PREMIUM',     badgeBg: '#9B7FD4' },
            { name: 'Augmont 100g Silver Bar', wt: '100g · 999', price: '₹26,627',    emoji: '🔘', badge: null,          badgeBg: '' },
            { name: 'Augmont 1g Gold Coin',    wt: '1g · 24K',   price: '₹15,744',    emoji: '🪙', badge: 'POPULAR',     badgeBg: C.green },
            { name: 'Gold–Silver Gift Set',    wt: '1g + 10g',   price: '₹18,407',    emoji: '🎁', badge: '🎁 GIFT',     badgeBg: '#FF6B9D' },
          ];
          return (
            <div style={{ marginBottom: 16 }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>Gold & Silver Products</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {/* Prev / Next arrows */}
                  <button onClick={() => emblaApi?.scrollPrev()} style={{ width: 26, height: 26, borderRadius: 13, background: C.elevated, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ChevronLeft size={14} color={C.muted} />
                  </button>
                  <button onClick={() => emblaApi?.scrollNext()} style={{ width: 26, height: 26, borderRadius: 13, background: C.elevated, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ChevronRightIcon size={14} color={C.muted} />
                  </button>
                  <button className="pressable" onClick={() => navigate('/screen/product')} style={{ display: 'flex', alignItems: 'center', gap: 2, background: 'none', border: 'none', padding: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.gold }}>View All</span>
                    <ChevronRight size={13} color={C.gold} />
                  </button>
                </div>
              </div>

              {/* Embla viewport */}
              <div ref={emblaRef} style={{ overflow: 'hidden', marginLeft: -20, marginRight: -20 }}>
                <div style={{ display: 'flex', gap: 10, paddingLeft: 20, paddingRight: 20 }}>
                  {products.map(p => (
                    <button
                      key={p.name}
                      className="card-press"
                      onClick={() => navigate('/screen/product')}
                      style={{ flex: '0 0 136px', minWidth: 0, background: C.card, borderRadius: 14, padding: 12, border: `1px solid ${C.border}`, textAlign: 'left' }}
                    >
                      <div style={{ width: '100%', height: 80, background: 'linear-gradient(135deg,#1A1208,#221A0A)', borderRadius: 9, marginBottom: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, position: 'relative' }}>
                        {p.emoji}
                        {p.badge && (
                          <div style={{ position: 'absolute', top: 5, left: 5, background: p.badgeBg, borderRadius: 4, padding: '2px 5px' }}>
                            <span style={{ fontSize: 7, fontWeight: 800, color: '#0A0A0B' }}>{p.badge}</span>
                          </div>
                        )}
                      </div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: C.text, lineHeight: 1.35, marginBottom: 5 }}>{p.name}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{p.price}</div>
                      <div style={{ display: 'inline-block', background: 'rgba(201,168,76,0.1)', borderRadius: 4, padding: '2px 6px', border: '1px solid rgba(201,168,76,0.2)' }}>
                        <span style={{ fontSize: 9, fontWeight: 700, color: C.gold }}>{p.wt}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dot indicators */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: 10 }}>
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <button
                    key={i}
                    onClick={() => emblaApi?.scrollTo(i)}
                    style={{ width: i === activeSlide ? 18 : 6, height: 6, borderRadius: 3, background: i === activeSlide ? C.gold : C.border, border: 'none', padding: 0, cursor: 'pointer', transition: 'all 0.25s' }}
                  />
                ))}
              </div>
            </div>
          );
        })()}

        {/* ── Redeem Your Gold – redesigned ── */}
        <div style={{ marginBottom: 18 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.text, display: 'block', marginBottom: 12 }}>Redeem Your Gold</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>

            {/* Sell for Cash */}
            <button className="card-press" onClick={() => navigate('/screen/sell')} style={{ background: 'linear-gradient(135deg,#091408 0%,#0C2010 100%)', borderRadius: 16, padding: '15px 16px', border: '1px solid rgba(52,199,89,0.35)', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(52,199,89,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: C.green }}>₹</span>
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 3 }}>Sell for Cash</div>
                <div style={{ fontSize: 11, color: C.muted }}>Instant payout · Credited in 1–2 days</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
                <div style={{ background: 'rgba(52,199,89,0.15)', borderRadius: 5, padding: '2px 7px', border: '1px solid rgba(52,199,89,0.3)' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: C.green }}>INSTANT</span>
                </div>
                <ChevronRight size={15} color={C.green} />
              </div>
            </button>

            {/* Physical Delivery */}
            <button className="card-press" onClick={() => navigate('/screen/delivery')} style={{ background: 'linear-gradient(135deg,#14100A 0%,#201608 100%)', borderRadius: 16, padding: '15px 16px', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🚚</div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 3 }}>Physical Delivery</div>
                <div style={{ fontSize: 11, color: C.muted }}>Coins & bars to your door · Min 0.5g</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
                <div style={{ background: 'rgba(201,168,76,0.1)', borderRadius: 5, padding: '2px 7px', border: '1px solid rgba(201,168,76,0.25)' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: C.gold }}>7–10 DAYS</span>
                </div>
                <ChevronRight size={15} color={C.gold} />
              </div>
            </button>

            {/* Jewellery Exchange */}
            <button className="card-press" onClick={() => navigate('/screen/jewellery')} style={{ background: 'linear-gradient(135deg,#12091A 0%,#1A0D24 100%)', borderRadius: 16, padding: '15px 16px', border: '1px solid rgba(191,90,242,0.25)', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(191,90,242,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>💎</div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 3 }}>Jewellery Exchange</div>
                <div style={{ fontSize: 11, color: C.muted }}>Exchange digital gold for certified jewellery</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
                <div style={{ background: 'rgba(191,90,242,0.12)', borderRadius: 5, padding: '2px 7px', border: '1px solid rgba(191,90,242,0.25)' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#BF5AF2' }}>BETA</span>
                </div>
                <ChevronRight size={15} color='#BF5AF2' />
              </div>
            </button>
          </div>
        </div>

        {/* ── Transactions tabs ── */}
        <div>
          <div style={{ display: 'flex', gap: 20, borderBottom: `1px solid ${C.border}`, marginBottom: 12 }}>
            {(['transactions', 'account'] as const).map(tab => (
              <button key={tab} className="tab-item" onClick={() => { setInfoTab(tab); if (tab === 'account') navigate('/screen/account'); }} style={{ background: 'none', border: 'none', fontSize: 13, fontWeight: 600, color: infoTab === tab ? C.text : C.muted, paddingBottom: 10, borderBottom: infoTab === tab ? `2px solid ${C.gold}` : '2px solid transparent' }}>
                {tab === 'transactions' ? 'Transactions' : 'Account Info'}
              </button>
            ))}
          </div>
          {infoTab === 'transactions' && (
            <>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {(['buy', 'sell'] as const).map(sub => (
                  <button key={sub} className="chip" onClick={() => setTxTab(sub)} style={{ padding: '6px 14px', borderRadius: 20, background: txTab === sub ? (sub === 'buy' ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)') : C.elevated, border: `1px solid ${txTab === sub ? (sub === 'buy' ? 'rgba(52,199,89,0.3)' : 'rgba(255,59,48,0.3)') : C.border}` }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: txTab === sub ? (sub === 'buy' ? C.green : C.red) : C.muted }}>{sub === 'buy' ? '↓ Buy' : '↑ Sell'}</span>
                  </button>
                ))}
                <button className="pressable" onClick={() => navigate('/screen/transactions')} style={{ marginLeft: 'auto', background: 'none', border: 'none', padding: 0 }}>
                  <span style={{ fontSize: 12, color: C.gold }}>View all →</span>
                </button>
              </div>
              {(() => {
                const ALL_TX = [
                  { id: 'TXN2406181432', type: 'buy',  metal: 'Gold',   gm: 1.0,  amount: 16216, date: '18 Jun', time: '14:32' },
                  { id: 'SLL2406141435', type: 'sell', metal: 'Gold',   gm: 1.0,  amount: 14608, date: '14 Jun', time: '14:35' },
                  { id: 'TXN2406101210', type: 'buy',  metal: 'Silver', gm: 18.0, amount: 4914,  date: '10 Jun', time: '12:10' },
                  { id: 'TXN2405281844', type: 'buy',  metal: 'Gold',   gm: 0.5,  amount: 7872,  date: '28 May', time: '18:44' },
                  { id: 'SLL2405020715', type: 'sell', metal: 'Gold',   gm: 0.5,  amount: 7350,  date: '02 May', time: '07:15' },
                  { id: 'TXN2404201100', type: 'buy',  metal: 'Gold',   gm: 1.0,  amount: 15120, date: '20 Apr', time: '11:00' },
                ];
                const shown = ALL_TX.filter(t => t.type === txTab).slice(0, 4);
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {shown.map(tx => (
                      <div key={tx.id} style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: tx.type === 'buy' ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                          {tx.metal === 'Gold' ? '🪙' : '🔘'}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{tx.type === 'buy' ? 'Bought' : 'Sold'} {tx.metal}</div>
                          <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{tx.date} · {tx.time} · {tx.gm}g</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: tx.type === 'buy' ? C.text : C.green }}>{tx.type === 'buy' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}</div>
                          <div style={{ fontSize: 9, color: C.green, marginTop: 2 }}>✓ Success</div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </>
          )}
        </div>
      </div>

      {/* Bottom Tab Bar */}
      <div style={{ position: 'sticky', bottom: 0, height: 83, background: `linear-gradient(to top, #0A0A0B, #0A0A0BE0 60%, transparent)`, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-around', paddingTop: 10 }}>
        {[
          { label: 'Home', icon: '🏠', path: '/screen/main', isGold: false, active: false },
          { label: 'Gold', icon: null, path: '/screen/gold', isGold: true, active: true },
          { label: 'Profile', icon: '👤', path: '/screen/profile', isGold: false, active: false },
        ].map(tab => (
          <button key={tab.label} className="tab-item" onClick={() => navigate(tab.path)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: 'none', border: 'none', padding: '4px 20px' }}>
            {tab.isGold ? (
              <div style={{ width: 26, height: 26, borderRadius: 6, background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#0A0A0B' }}>G</span>
              </div>
            ) : <span style={{ fontSize: 20 }}>{tab.icon}</span>}
            <span style={{ fontSize: 10, fontWeight: 600, color: tab.isGold ? C.gold : C.dim }}>{tab.label}</span>
            {tab.active && <div style={{ width: 4, height: 4, borderRadius: 2, background: C.gold, marginTop: -2 }} />}
          </button>
        ))}
      </div>
    </MobileFrame>
  );
}
