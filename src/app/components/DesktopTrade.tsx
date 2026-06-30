/**
 * Desktop versions of: BuyGold, SellGold, BuySuccess, SellSuccess
 */
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Shield, TrendingUp, TrendingDown, Download, Share2, Check, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const SPRING = { type: 'spring', stiffness: 380, damping: 28 } as const;

const CHIPS_GM  = [{ label: '0.1gm', v: 0.1, p: 1574 }, { label: '0.5gm', v: 0.5, p: 7872 }, { label: '1gm', v: 1, p: 15744 }, { label: '5gm', v: 5, p: 78719 }, { label: '10gm', v: 10, p: 157439 }];
const CHIPS_AMT = [{ label: '₹500', v: 500 }, { label: '₹1,000', v: 1000 }, { label: '₹2,500', v: 2500 }, { label: '₹5,000', v: 5000 }, { label: '₹10,000', v: 10000 }];
const SELL_CHIPS = [{ label: '0.1gm', v: 0.1 }, { label: '0.5gm', v: 0.5 }, { label: '1gm', v: 1 }, { label: '2gm', v: 2 }, { label: 'All (2.48gm)', v: 2.48 }];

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

// ─── BUY GOLD ───────────────────────────────────────────────
export function DesktopBuyGold() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [buyBy, setBuyBy] = useState<'quantity' | 'amount'>('quantity');
  const [input, setInput] = useState('');
  const [chip, setChip] = useState<number | null>(null);

  const RATE = metal === 'gold' ? 15743.86 : 266.27;
  const SELL_RATE = metal === 'gold' ? 14755.95 : 243.45;

  const qty = buyBy === 'quantity'
    ? (chip !== null ? CHIPS_GM[chip].v : parseFloat(input) || 0)
    : (chip !== null ? CHIPS_AMT[chip].v / RATE : parseFloat(input) / RATE || 0);
  const amount = buyBy === 'quantity' ? qty * RATE : (chip !== null ? CHIPS_AMT[chip].v : parseFloat(input) || 0);
  const gst = amount * 0.03;
  const total = amount + gst;
  const has = qty > 0;

  return (
    <div style={{ padding: '24px 28px', maxWidth: 1280, margin: '0 auto' }}>
      <BackHeader title="Buy Gold" to="/d/gold" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 22 }}>

        {/* ── Left: Input form ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Balance */}
          <div style={{ background: 'linear-gradient(135deg,#141416,#1A1610)', borderRadius: 14, border: `1px solid rgba(201,168,76,0.22)`, padding: '14px 18px', display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, background: 'rgba(201,168,76,0.08)', borderRadius: 10, padding: '10px 14px' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.gold, letterSpacing: 0.8, marginBottom: 4 }}>GOLD 24K BALANCE</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.text }}>2.4800 gm</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>≈ ₹36,595</div>
            </div>
            <div style={{ flex: 1, background: C.elevated, borderRadius: 10, padding: '10px 14px' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 0.8, marginBottom: 4 }}>SILVER 999 BALANCE</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.text }}>18.0000 gm</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>≈ ₹4,382</div>
            </div>
          </div>

          {/* Metal selector */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex' }}>
            {[{ k: 'gold', label: 'Gold 24K', rate: '₹15,744/g' }, { k: 'silver', label: 'Silver 999', rate: '₹266/g' }].map(m => (
              <motion.button key={m.k} onClick={() => { setMetal(m.k as 'gold'|'silver'); setInput(''); setChip(null); }}
                style={{ flex: 1, borderRadius: 10, padding: '12px 16px', background: metal === m.k ? (m.k === 'gold' ? C.gold : '#4A4A52') : 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
                whileTap={{ scale: 0.97 }}>
                <div style={{ width: 20, height: 20, borderRadius: 10, background: m.k === 'gold' ? 'radial-gradient(circle at 35% 35%,#E8C97A,#8A6D2F)' : 'radial-gradient(circle at 35% 35%,#E0E0E8,#808090)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: metal === m.k ? '#0A0A0B' : C.dim }}>{m.label}</div>
                  <div style={{ fontSize: 11, color: metal === m.k ? '#0A0A0B80' : C.dim }}>{m.rate}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Live rate + trust badges */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 6 }}>LIVE BUY RATE / GRAM</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: C.text }}>₹{RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
              <div style={{ fontSize: 11, color: C.dim, marginTop: 3 }}>incl. 3% GST · Valid 14:32</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { icon: '✓', text: 'BIS-certified 24K', bg: 'rgba(201,168,76,0.08)', border: 'rgba(201,168,76,0.2)', color: C.gold },
                { icon: '🔒', text: 'Insured vault',      bg: C.elevated,              border: C.border,               color: C.muted },
              ].map(b => (
                <div key={b.text} style={{ background: b.bg, border: `1px solid ${b.border}`, borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 16 }}>{b.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: b.color }}>{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Buy by toggle */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>Buy By</div>
            <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, padding: 3, display: 'flex', width: 'fit-content' }}>
              {[{ k: 'quantity', l: 'Quantity (gm)' }, { k: 'amount', l: 'Amount (₹)' }].map(o => (
                <button key={o.k} onClick={() => { setBuyBy(o.k as 'quantity'|'amount'); setInput(''); setChip(null); }} style={{ padding: '9px 20px', borderRadius: 8, background: buyBy === o.k ? C.elevated : 'transparent', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: buyBy === o.k ? C.text : C.dim }}>
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="input-focus-gold" style={{ background: C.card, borderRadius: 14, border: `1px solid ${has ? C.gold : C.border}`, height: 68, display: 'flex', alignItems: 'center', padding: '0 20px', transition: 'border-color 0.2s' }}>
            {buyBy === 'amount' && <span style={{ fontSize: 22, fontWeight: 700, color: has ? C.muted : C.dim, marginRight: 10 }}>₹</span>}
            <input type="text" inputMode="decimal" value={chip !== null ? (buyBy === 'quantity' ? CHIPS_GM[chip].v.toString() : CHIPS_AMT[chip].v.toString()) : input}
              onChange={e => { setInput(e.target.value); setChip(null); }}
              placeholder={buyBy === 'quantity' ? '0.0000' : '0.00'}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 28, fontWeight: 800, color: has ? C.text : C.dim, fontFamily: 'inherit' }} />
            {buyBy === 'quantity' && <span style={{ fontSize: 20, fontWeight: 600, color: has ? C.muted : C.dim, marginLeft: 12 }}>gm</span>}
          </div>

          {/* Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(buyBy === 'quantity' ? CHIPS_GM : CHIPS_AMT).map((c, i) => (
              <motion.button key={i} whileTap={{ scale: 0.88 }} animate={{ background: chip === i ? 'rgba(201,168,76,0.14)' : C.elevated }} transition={SPRING}
                onClick={() => { setChip(chip === i ? null : i); setInput(''); }}
                style={{ padding: '8px 16px', borderRadius: 20, border: `1px solid ${chip === i ? C.gold : C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: chip === i ? C.gold : C.muted, transition: 'border-color 0.15s, color 0.15s' }}>
                {c.label}{'p' in c && <span style={{ fontSize: 10, color: chip === i ? C.gold+'88' : C.dim, marginLeft: 4 }}>= ₹{(c as typeof CHIPS_GM[0]).p.toLocaleString('en-IN')}</span>}
              </motion.button>
            ))}
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => { setChip(null); setInput(''); document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')?.focus(); }}
              style={{ padding: '8px 16px', borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.muted }}>
              ✎ Custom
            </motion.button>
          </div>

          {/* After purchase */}
          {has && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(13,26,13,0.8)', borderRadius: 12, border: 'rgba(52,199,89,0.2)', padding: '12px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <TrendingUp size={13} color={C.green} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.green }}>After this purchase:</span>
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>
                You will hold {(2.48 + qty).toFixed(4)} gm · Worth ₹{((2.48 + qty) * SELL_RATE).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Right: Order summary ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22, position: 'sticky', top: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 16 }}>🧾 Order Summary</div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: C.muted }}>You will get</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: has ? C.gold : C.dim }}>{has ? qty.toFixed(4) + ' gm' : '— gm'}</span>
            </div>
            <div style={{ height: 1, background: C.border, marginBottom: 12 }} />
            {[
              { l: 'Rate',     v: `₹${RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm` },
              { l: 'Amount',   v: has ? `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—' },
              { l: 'GST (3%)', v: has ? `₹${gst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—' },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: C.muted }}>{r.l}</span>
                <span style={{ fontSize: 12, color: C.text }}>{r.v}</span>
              </div>
            ))}
            <div style={{ height: 1, background: C.border, margin: '14px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>Total</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: has ? C.gold : C.dim }}>{has ? `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '₹—'}</span>
            </div>

            <motion.button whileHover={has ? { scale: 1.01, boxShadow: '0 6px 24px rgba(201,168,76,0.35)' } : {}} whileTap={has ? { scale: 0.97 } : {}}
              onClick={() => has && navigate('/d/buy-success')}
              style={{ width: '100%', height: 54, borderRadius: 14, border: 'none', background: has ? C.gold : C.elevated, color: has ? '#0A0A0B' : C.dim, fontSize: 15, fontWeight: 700, cursor: has ? 'pointer' : 'not-allowed', marginBottom: 12 }}>
              {has ? `Proceed to Pay · ₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })} →` : 'Enter amount to continue'}
            </motion.button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Shield size={12} color={C.dim} />
              <span style={{ fontSize: 11, color: C.dim }}>Secured by Razorpay · 256-bit encryption</span>
            </div>

            <div style={{ height: 1, background: C.border, margin: '16px 0' }} />

            <div style={{ background: C.elevated, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6 }}>WHY TICGETZ</div>
              {['✓ BIS-certified 24K purity', '🔒 Insured vault storage', '↔ Sell anytime instantly', '📋 100% transparent pricing'].map(t => (
                <div key={t} style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SELL GOLD ───────────────────────────────────────────────
export function DesktopSellGold() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [input, setInput] = useState('');
  const [chip, setChip] = useState<number | null>(null);

  const AVAILABLE = 2.48;
  const SELL_RATE = 14755.95;

  const qty = chip !== null ? SELL_CHIPS[chip].v : parseFloat(input) || 0;
  const gross = qty * SELL_RATE;
  const tds = gross * 0.01;
  const net = gross - tds;
  const has = qty > 0 && qty <= AVAILABLE;
  const over = qty > AVAILABLE;

  return (
    <div style={{ padding: '24px 28px', maxWidth: 1280, margin: '0 auto' }}>
      <BackHeader title="Sell Gold" to="/d/gold" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 22 }}>

        {/* ── Left ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Holdings + Bank side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ background: 'rgba(13,26,13,0.6)', borderRadius: 14, border: 'rgba(52,199,89,0.3)', padding: '14px 16px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.green},transparent)` }} />
              <div style={{ fontSize: 9, fontWeight: 700, color: C.green, letterSpacing: 1, marginBottom: 5 }}>AVAILABLE TO SELL</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.text, marginBottom: 3 }}>{AVAILABLE.toFixed(4)} gm</div>
              <div style={{ fontSize: 11, color: C.muted }}>≈ ₹{(AVAILABLE * SELL_RATE).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
              <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', margin: '10px 0' }} />
              <div style={{ fontSize: 11, color: C.muted }}>Sell Rate: <span style={{ fontWeight: 700, color: C.green }}>₹{SELL_RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm</span></div>
            </div>
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '14px 16px' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 8 }}>PAYOUT ACCOUNT</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏦</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>HDFC Bank ••••4521</div>
                  <div style={{ fontSize: 11, color: C.muted }}>Savings Account</div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: C.muted }}>Credited in <span style={{ fontWeight: 600, color: C.text }}>1–2 business days</span></div>
              <button onClick={() => navigate('/d/account')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600, color: C.gold, marginTop: 4, padding: 0 }}>Change account →</button>
            </div>
          </div>

          {/* Metal selector */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex' }}>
            {[{ k: 'gold', label: 'Gold 24K', rate: '₹14,755/g' }, { k: 'silver', label: 'Silver 999', rate: '₹243/g' }].map(m => (
              <motion.button key={m.k} whileTap={{ scale: 0.97 }} onClick={() => setMetal(m.k as 'gold'|'silver')}
                style={{ flex: 1, borderRadius: 10, padding: '11px 16px', background: metal === m.k ? (m.k === 'gold' ? C.gold : '#4A4A52') : 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: 9, background: m.k === 'gold' ? 'radial-gradient(circle at 35% 35%,#E8C97A,#8A6D2F)' : 'radial-gradient(circle at 35% 35%,#E0E0E8,#808090)' }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: metal === m.k ? '#0A0A0B' : C.dim }}>{m.label}</div>
                  <div style={{ fontSize: 11, color: metal === m.k ? '#0A0A0B80' : C.dim }}>{m.rate}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Input */}
          <div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Enter Quantity (gm)</div>
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${over ? C.red : has ? C.green : C.border}`, height: 68, display: 'flex', alignItems: 'center', padding: '0 20px', transition: 'border-color 0.2s' }}>
              <input type="text" inputMode="decimal" value={chip !== null ? SELL_CHIPS[chip].v.toString() : input}
                onChange={e => { setInput(e.target.value); setChip(null); }}
                placeholder="0.0000"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 28, fontWeight: 800, color: over ? C.red : has ? C.text : C.dim, fontFamily: 'inherit' }} />
              <span style={{ fontSize: 20, fontWeight: 600, color: has ? C.muted : C.dim, marginLeft: 12 }}>gm</span>
            </div>
            {/* Progress bar */}
            <div style={{ marginTop: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: C.dim }}>0</span>
                <span style={{ fontSize: 10, color: C.dim }}>{AVAILABLE} gm</span>
              </div>
              <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: 'hidden' }}>
                <motion.div animate={{ width: `${Math.min((qty / AVAILABLE) * 100, 100)}%`, background: over ? C.red : C.green }} transition={{ type: 'spring', stiffness: 200, damping: 22 }} style={{ height: '100%', borderRadius: 3 }} />
              </div>
            </div>
          </div>

          {/* Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SELL_CHIPS.map((c, i) => (
              <motion.button key={i} whileTap={{ scale: 0.88 }} animate={{ background: chip === i ? 'rgba(52,199,89,0.12)' : C.elevated }} transition={SPRING}
                onClick={() => { setChip(chip === i ? null : i); setInput(''); }}
                style={{ padding: '8px 16px', borderRadius: 20, border: `1px solid ${chip === i ? C.green : C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: chip === i ? C.green : C.muted }}>
                {c.label}
              </motion.button>
            ))}
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => { setChip(null); setInput(''); document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')?.focus(); }}
              style={{ padding: '8px 16px', borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.muted }}>
              ✎ Custom
            </motion.button>
          </div>

          {/* After sale */}
          {has && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(26,16,16,0.8)', borderRadius: 12, border: `1px solid rgba(255,59,48,0.2)`, padding: '12px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <TrendingDown size={13} color={C.red} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.red }}>After this sale:</span>
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>
                Remaining: {(AVAILABLE - qty).toFixed(4)} gm · Worth ₹{((AVAILABLE - qty) * SELL_RATE).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Right: Sell summary ── */}
        <div>
          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22, position: 'sticky', top: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 16 }}>📋 Sell Summary</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: C.muted }}>You will sell</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: has ? C.green : C.dim }}>{has ? qty.toFixed(4) + ' gm' : '— gm'}</span>
            </div>
            <div style={{ height: 1, background: C.border, marginBottom: 12 }} />
            {[
              { l: 'Sell Rate',    v: `₹${SELL_RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm`, vc: C.text },
              { l: 'Gross Amount', v: has ? `₹${gross.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—',                            vc: C.text },
              { l: 'TDS (1%)',     v: has ? `– ₹${tds.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—',                           vc: has ? C.red : C.dim },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: C.muted }}>{r.l}</span>
                <span style={{ fontSize: 12, color: r.vc }}>{r.v}</span>
              </div>
            ))}
            <div style={{ height: 1, background: C.border, margin: '14px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>You Receive</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: has ? C.green : C.dim }}>{has ? `₹${net.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '₹—'}</span>
            </div>
            <motion.button whileHover={has ? { scale: 1.01, boxShadow: '0 6px 24px rgba(52,199,89,0.28)' } : {}} whileTap={has ? { scale: 0.97 } : {}}
              onClick={() => has && navigate('/d/sell-success')}
              style={{ width: '100%', height: 54, borderRadius: 14, border: 'none', background: has ? C.green : C.elevated, color: has ? '#0A0A0B' : C.dim, fontSize: 15, fontWeight: 700, cursor: has ? 'pointer' : 'not-allowed', marginBottom: 12 }}>
              {has ? `Proceed to Sell · ₹${net.toLocaleString('en-IN', { minimumFractionDigits: 2 })} →` : 'Enter quantity to continue'}
            </motion.button>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Shield size={12} color={C.dim} />
              <span style={{ fontSize: 11, color: C.dim }}>Funds credited in 1–2 business days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BUY SUCCESS ──────────────────────────────────────────────
const CONFETTI_COLORS = ['#C9A84C', '#E8C97A', '#34C759', '#FFD60A', '#FF6B9D', '#0A84FF'];
const CONFETTI = Array.from({ length: 20 }, (_, i) => ({
  id: i, color: CONFETTI_COLORS[i % 6],
  x: (Math.random() - 0.5) * 800, delay: i * 0.04,
  size: 5 + (i % 4) * 2, rotate: Math.random() * 360,
}));

function downloadInvoice() {
  const text = ['TICGETZ GOLD INVOICE', '====================', 'TXN ID: TXN2406141432', 'Date: 18 Jun 2026, 14:32', '', 'Gold: 1.0000 gm (24K 999)', 'Rate: ₹15,743.86/gm', 'Amount: ₹15,743.86', 'GST (3%): ₹472.32', 'TOTAL: ₹16,216.18', '', 'Vault: Augmont Secured Vault', 'BIS Certified: Yes', 'PMLA Compliant: Yes'].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = 'Gold_Invoice_TXN2406141432.txt'; a.click();
}

export function DesktopBuySuccess() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100%', background: C.bg, position: 'relative', overflow: 'hidden' }}>
      {/* Full-page ambient glow */}
      <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Confetti burst across full page */}
      <div style={{ position: 'absolute', top: 0, left: '50%', right: 0, height: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 10 }}>
        {CONFETTI.map(c => (
          <motion.div key={c.id}
            initial={{ y: 0, x: c.x, opacity: 1, rotate: c.rotate, scale: 1 }}
            animate={{ y: 500, opacity: 0, rotate: c.rotate + 360, scale: 0.3 }}
            transition={{ duration: 1.6, delay: 0.2 + c.delay, ease: [0.36, 0, 0.66, -0.56] }}
            style={{ position: 'absolute', top: 60, width: c.size, height: c.id % 3 === 0 ? c.size * 2.5 : c.size, borderRadius: c.id % 2 === 0 ? '50%' : 2, background: c.color }}
          />
        ))}
      </div>

      <div style={{ padding: '40px 48px', maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => navigate('/d/gold')} style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 16px', cursor: 'pointer' }}>
            <ChevronLeft size={16} color={C.muted} />
            <span style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>Back to Portfolio</span>
          </motion.button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.green }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>Transaction Confirmed</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <motion.button whileTap={{ scale: 0.95 }} onClick={downloadInvoice} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 10, padding: '8px 16px', cursor: 'pointer' }}>
              <Download size={14} color={C.gold} />
              <span style={{ fontSize: 13, fontWeight: 600, color: C.gold }}>Invoice</span>
            </motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigator.clipboard?.writeText('TXN2406141432 · 1g Gold · ₹16,216.18')} style={{ display: 'flex', alignItems: 'center', gap: 7, background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 16px', cursor: 'pointer' }}>
              <Share2 size={14} color={C.muted} />
              <span style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>Share</span>
            </motion.button>
          </div>
        </div>

        {/* Main 3-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ── Col 1: Confirmation illustration ── */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 22 }}>

            {/* Large animated success orb */}
            <div style={{ position: 'relative', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Outer pulse rings */}
              {[0, 1].map(r => (
                <motion.div key={r} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1.4, opacity: 0 }} transition={{ duration: 2, repeat: Infinity, delay: r * 0.6 }}
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1.5px solid rgba(201,168,76,${0.3 - r * 0.1})` }} />
              ))}
              <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{ width: 140, height: 140, borderRadius: 70, background: `radial-gradient(circle at 35% 30%, ${C.goldLight}, ${C.gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 80px rgba(201,168,76,0.5), 0 0 30px rgba(201,168,76,0.3)` }}>
                <Check size={64} color="#0A0A0B" strokeWidth={2.5} />
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.text, marginBottom: 8, lineHeight: 1.2 }}>Gold Added to<br />Your Portfolio</div>
              <div style={{ fontSize: 15, color: C.muted, marginBottom: 20 }}>₹16,216.18 invested successfully</div>
              <div style={{ background: 'rgba(52,199,89,0.1)', border: '1px solid rgba(52,199,89,0.25)', borderRadius: 10, padding: '8px 16px', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Check size={13} color={C.green} strokeWidth={3} />
                <span style={{ fontSize: 12, fontWeight: 700, color: C.green }}>BIS Certified · Augmont Vault</span>
              </div>
            </motion.div>

            {/* Augmont badge */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 8, fontWeight: 800, color: C.text, letterSpacing: 0.5 }}>AUGMONT</span>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: C.text }}>Powered by Augmont</div>
                <div style={{ fontSize: 10, color: C.dim }}>SEBI Registered · PMLA Compliant</div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Col 2: Portfolio update (hero card) ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Gold holding hero */}
            <div style={{ background: 'linear-gradient(145deg,#141416,#1C1A10,#141416)', borderRadius: 20, border: '1px solid rgba(201,168,76,0.3)', padding: '28px 28px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${C.gold},${C.goldLight},${C.gold},transparent)` }} />
              <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: 'radial-gradient(circle,rgba(201,168,76,0.1) 0%,transparent 70%)', pointerEvents: 'none' }} />

              <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1.2, marginBottom: 12 }}>YOU NOW OWN</div>
              <div style={{ fontSize: 56, fontWeight: 900, color: C.gold, letterSpacing: -2, marginBottom: 4 }}>3.4800</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: C.goldLight, marginBottom: 20 }}>grams of gold</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 20 }}>24K 999 Purity · BIS Certified · Insured Vault</div>

              <div style={{ height: 1, background: 'rgba(201,168,76,0.2)', marginBottom: 18 }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Portfolio Value',  value: '₹2,61,827', color: C.text,  big: true },
                  { label: "Today's Change",   value: '+₹4,848',   color: C.green, big: false },
                  { label: 'Gold Holdings',    value: '3.4800 gm', color: C.gold,  big: false },
                  { label: 'Silver Holdings',  value: '18.000 gm', color: '#C0C0C8', big: false },
                ].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: 9, color: C.dim, marginBottom: 5, letterSpacing: 0.6 }}>{s.label.toUpperCase()}</div>
                    <div style={{ fontSize: s.big ? 20 : 16, fontWeight: 800, color: s.color }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lifetime stats */}
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '16px 20px', display: 'flex', gap: 0 }}>
              {[
                { l: 'All-time Invested', v: '₹2,33,218', c: C.text },
                { l: 'All-time Returns',  v: '+₹12,419',  c: C.green },
                { l: 'XIRR',              v: '14.2%',      c: C.gold },
              ].map((s, i) => (
                <div key={s.l} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 4 }}>{s.l}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: s.c }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
              <motion.button whileTap={{ scale: 0.97 }} whileHover={{ boxShadow: '0 8px 28px rgba(201,168,76,0.35)' }} onClick={() => navigate('/d/gold')}
                style={{ height: 52, borderRadius: 14, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                Back to Portfolio →
              </motion.button>
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/d/buy')}
                style={{ height: 52, borderRadius: 14, border: '1px solid rgba(201,168,76,0.3)', background: 'rgba(201,168,76,0.08)', color: C.gold, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Buy More
              </motion.button>
            </div>
          </motion.div>

          {/* ── Col 3: Transaction receipt ── */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Receipt card */}
            <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '20px 20px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.gold}40,transparent)` }} />
              <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 16 }}>TRANSACTION RECEIPT</div>
              {[
                { l: 'Transaction ID', v: 'TXN2406141432',       special: 'id' },
                { l: 'Date & Time',    v: '18 Jun 2026 · 14:32', special: '' },
                { l: 'Amount Paid',    v: '₹16,216.18',          special: '' },
                { l: 'Gold Added',     v: '1.0000 gm',           special: '' },
                { l: 'Buy Rate',       v: '₹15,743.86/gm',       special: '' },
                { l: 'GST (3%)',       v: '₹472.32',             special: '' },
                { l: 'Payment',        v: 'Razorpay · UPI',       special: '' },
                { l: 'Status',         v: '✓ Successful',         special: 'success' },
              ].map(({ l, v, special }, i, a) => (
                <div key={l}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                    <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
                    <span style={{ fontSize: special === 'id' ? 10 : 12, fontWeight: special ? 700 : 500, color: special === 'success' ? C.green : special === 'id' ? C.gold : C.text, fontFamily: special === 'id' ? 'monospace' : 'inherit' }}>{v}</span>
                  </div>
                  {i < a.length - 1 && <div style={{ height: 1, background: C.border }} />}
                </div>
              ))}
            </div>

            {/* Download */}
            <motion.button whileTap={{ scale: 0.97 }} whileHover={{ background: 'rgba(201,168,76,0.12)' }} onClick={downloadInvoice}
              style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.22)', borderRadius: 12, padding: '14px 18px', cursor: 'pointer', width: '100%', textAlign: 'left', transition: 'background 0.15s' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(201,168,76,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Download size={17} color={C.gold} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>Download Invoice</div>
                <div style={{ fontSize: 11, color: C.muted }}>Tax receipt · PDF/TXT format</div>
              </div>
            </motion.button>

            {/* Trust signals */}
            <div style={{ background: C.elevated, borderRadius: 12, border: `1px solid ${C.border}`, padding: '12px 16px' }}>
              {['✓ BIS-certified 24K gold', '🔒 Insured vault storage', '⚡ Sell instantly anytime', '📋 100% transparent pricing'].map(t => (
                <div key={t} style={{ fontSize: 11, color: C.muted, padding: '3px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── SELL SUCCESS ──────────────────────────────────────────────
export function DesktopSellSuccess() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100%', background: C.bg, position: 'relative', overflow: 'hidden' }}>
      {/* Ambient green glow */}
      <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 500, height: 500, background: 'radial-gradient(circle, rgba(52,199,89,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ padding: '40px 48px', maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => navigate('/d/gold')} style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 16px', cursor: 'pointer' }}>
            <ChevronLeft size={16} color={C.muted} />
            <span style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>Back to Portfolio</span>
          </motion.button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.green }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>Sell Order Confirmed</span>
          </div>
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigator.clipboard?.writeText('SLL2406141435 · 1g Gold · ₹14,608.39')}
            style={{ display: 'flex', alignItems: 'center', gap: 7, background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 16px', cursor: 'pointer' }}>
            <Share2 size={14} color={C.muted} />
            <span style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>Share</span>
          </motion.button>
        </div>

        {/* Main 3-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* ── Col 1: Confirmation ── */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 20 }}>

            <div style={{ position: 'relative', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {[0, 1].map(r => (
                <motion.div key={r} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1.4, opacity: 0 }} transition={{ duration: 2, repeat: Infinity, delay: r * 0.6 }}
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1.5px solid rgba(52,199,89,${0.25 - r * 0.08})` }} />
              ))}
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{ width: 140, height: 140, borderRadius: 70, background: 'radial-gradient(circle at 35% 30%,#5EDB7A,#34C759)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 80px rgba(52,199,89,0.45), 0 0 30px rgba(52,199,89,0.2)' }}>
                <span style={{ fontSize: 64, fontWeight: 900, color: '#0A0A0B' }}>₹</span>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.text, marginBottom: 8, lineHeight: 1.2 }}>Sell Order<br />Placed</div>
              <div style={{ fontSize: 15, color: C.muted, marginBottom: 16 }}>₹14,608.39 being credited to your bank</div>
              <div style={{ background: 'rgba(52,199,89,0.1)', border: '1px solid rgba(52,199,89,0.25)', borderRadius: 10, padding: '8px 16px', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Check size={13} color={C.green} strokeWidth={3} />
                <span style={{ fontSize: 12, fontWeight: 700, color: C.green }}>HDFC Bank ••••4521</span>
              </div>
            </motion.div>

            {/* Settlement timeline (vertical) */}
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '16px 18px', width: '100%', textAlign: 'left' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 14 }}>SETTLEMENT TIMELINE</div>
              {[
                { label: 'Order Placed',   sub: 'Today · 14:35',      done: true },
                { label: 'Processing',     sub: '18–19 Jun 2026',     done: false },
                { label: 'Funds Credited', sub: '20 Jun 2026 (est.)', done: false },
              ].map((step, i, arr) => (
                <div key={step.label} style={{ display: 'flex', gap: 12, marginBottom: i < arr.length - 1 ? 0 : 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 22, height: 22, borderRadius: 11, background: step.done ? C.green : C.elevated, border: `2px solid ${step.done ? C.green : C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {step.done && <Check size={11} color="#0A0A0B" strokeWidth={3} />}
                    </div>
                    {i < arr.length - 1 && <div style={{ width: 2, height: 28, background: C.border, margin: '2px 0' }} />}
                  </div>
                  <div style={{ paddingBottom: i < arr.length - 1 ? 16 : 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: step.done ? C.green : C.text }}>{step.label}</div>
                    <div style={{ fontSize: 10, color: C.dim, marginTop: 1 }}>{step.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Col 2: Payout summary (hero) ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            <div style={{ background: 'linear-gradient(145deg,#0D1A0D,#141416,#0D1A0D)', borderRadius: 20, border: '1px solid rgba(52,199,89,0.3)', padding: '28px 28px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,transparent,#34C759,#5EDB7A,#34C759,transparent)' }} />
              <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: 'radial-gradient(circle,rgba(52,199,89,0.1) 0%,transparent 70%)', pointerEvents: 'none' }} />

              <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1.2, marginBottom: 12 }}>AMOUNT BEING CREDITED</div>
              <div style={{ fontSize: 56, fontWeight: 900, color: C.green, letterSpacing: -2, marginBottom: 4 }}>₹14,608</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: '#5EDB7A', marginBottom: 4 }}>.39</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 20 }}>After 1% TDS deduction · HDFC Bank ••••4521</div>

              <div style={{ height: 1, background: 'rgba(52,199,89,0.2)', marginBottom: 18 }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Gross Amount',       value: '₹14,755.95', color: C.text },
                  { label: 'TDS Deducted (1%)',   value: '– ₹147.56',  color: C.red },
                  { label: 'Remaining Holdings',  value: '1.4800 gm',  color: C.gold },
                  { label: 'Portfolio Value',     value: '₹2,30,837',  color: C.text },
                ].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: 9, color: C.dim, marginBottom: 5, letterSpacing: 0.6 }}>{s.label.toUpperCase()}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lifetime updated stats */}
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '16px 20px', display: 'flex', gap: 0 }}>
              {[
                { l: 'Total Sold',    v: '₹14,755',  c: C.red },
                { l: 'Net Received',  v: '₹14,608',  c: C.green },
                { l: 'Portfolio',     v: '₹2,30,837', c: C.text },
              ].map((s, i) => (
                <div key={s.l} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 4 }}>{s.l}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: s.c }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
              <motion.button whileTap={{ scale: 0.97 }} whileHover={{ boxShadow: '0 8px 28px rgba(52,199,89,0.3)' }} onClick={() => navigate('/d/gold')}
                style={{ height: 52, borderRadius: 14, border: 'none', background: C.green, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                Back to Portfolio →
              </motion.button>
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/d/buy')}
                style={{ height: 52, borderRadius: 14, border: '1px solid rgba(201,168,76,0.3)', background: 'rgba(201,168,76,0.08)', color: C.gold, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Buy Gold
              </motion.button>
            </div>
          </motion.div>

          {/* ── Col 3: Transaction receipt ── */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '20px 20px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg,transparent,rgba(52,199,89,0.4),transparent)' }} />
              <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 16 }}>TRANSACTION RECEIPT</div>
              {[
                { l: 'Transaction ID', v: 'SLL2406141435',        s: 'id' },
                { l: 'Date & Time',    v: '18 Jun 2026 · 14:35',  s: '' },
                { l: 'Gold Sold',      v: '1.0000 gm',            s: '' },
                { l: 'Sell Rate',      v: '₹14,755.95/gm',        s: '' },
                { l: 'Gross Amount',   v: '₹14,755.95',           s: '' },
                { l: 'TDS (1%)',       v: '– ₹147.56',            s: 'red' },
                { l: 'Net Payout',     v: '₹14,608.39',           s: 'green' },
                { l: 'Status',         v: '✓ Order Placed',        s: 'green' },
              ].map(({ l, v, s }, i, a) => (
                <div key={l}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                    <span style={{ fontSize: 11, color: C.muted }}>{l}</span>
                    <span style={{ fontSize: s === 'id' ? 10 : 12, fontWeight: s ? 700 : 500, color: s === 'green' ? C.green : s === 'red' ? C.red : s === 'id' ? C.gold : C.text, fontFamily: s === 'id' ? 'monospace' : 'inherit' }}>{v}</span>
                  </div>
                  {i < a.length - 1 && <div style={{ height: 1, background: C.border }} />}
                </div>
              ))}
            </div>

            {/* Additional actions */}
            <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/d/transactions')}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: 46, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 12, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: C.muted, width: '100%' }}>
              View All Transactions
            </motion.button>

            {/* Bank confirmation */}
            <div style={{ background: 'rgba(13,26,13,0.6)', borderRadius: 12, border: '1px solid rgba(52,199,89,0.2)', padding: '12px 16px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.green, letterSpacing: 0.8, marginBottom: 8 }}>PAYOUT ACCOUNT</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🏦</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>HDFC Bank ••••4521</div>
                  <div style={{ fontSize: 10, color: C.muted }}>Credited in 1–2 business days</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
