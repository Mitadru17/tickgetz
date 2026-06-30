import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { ChevronLeft, RefreshCw, Shield, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SPRING = { type: 'spring', stiffness: 420, damping: 28 } as const;
const EASE_OUT = { duration: 0.35, ease: [0.22, 1, 0.36, 1] } as const;

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const CHIPS_GM = [
  { label: '0.1gm', value: 0.1, price: 1574 },
  { label: '0.5gm', value: 0.5, price: 7872 },
  { label: '1gm',   value: 1,   price: 15744 },
  { label: '5gm',   value: 5,   price: 78719 },
  { label: '10gm',  value: 10,  price: 157439 },
];

const CHIPS_AMT = [
  { label: '₹500',    value: 500 },
  { label: '₹1,000',  value: 1000 },
  { label: '₹2,500',  value: 2500 },
  { label: '₹5,000',  value: 5000 },
  { label: '₹10,000', value: 10000 },
];

export default function BuyGold() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [buyBy, setBuyBy] = useState<'amount' | 'quantity'>('quantity');
  const [inputValue, setInputValue] = useState('');
  const [selectedChip, setSelectedChip] = useState<number | null>(null);

  const RATE      = metal === 'gold' ? 15743.86 : 266.27;
  const SELL_RATE = metal === 'gold' ? 14755.95 : 243.45;

  const qty = buyBy === 'quantity'
    ? (selectedChip !== null ? CHIPS_GM[selectedChip].value : parseFloat(inputValue) || 0)
    : (selectedChip !== null ? CHIPS_AMT[selectedChip].value / RATE : parseFloat(inputValue) / RATE || 0);

  const amount = buyBy === 'quantity'
    ? qty * RATE
    : (selectedChip !== null ? CHIPS_AMT[selectedChip].value : parseFloat(inputValue) || 0);
  const gst   = amount * 0.03;
  const total = amount + gst;
  const hasValue = qty > 0;

  const displayInput = selectedChip !== null
    ? (buyBy === 'quantity' ? CHIPS_GM[selectedChip].value.toString() : CHIPS_AMT[selectedChip].value.toString())
    : inputValue;

  const handleChipClick = (i: number) => {
    setSelectedChip(selectedChip === i ? null : i);
    setInputValue('');
  };

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Nav Header */}
      <div style={{ height: 56, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${C.border}`, background: C.bg }}>
        <button onClick={() => navigate('/screen/gold')} style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ChevronLeft size={20} color={C.text} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 14 }}>🛒</span>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>Buy Gold</span>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 16, padding: '6px 12px', cursor: 'pointer' }}>
          <RefreshCw size={13} color={C.muted} />
          <span style={{ fontSize: 12, color: C.muted }}>Refresh</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '14px 20px 120px' }}>

        {/* ── Your Balance – at top ── */}
        <div style={{ background: 'linear-gradient(135deg,#141416 0%,#1A1610 100%)', borderRadius: 14, border: `1px solid rgba(201,168,76,0.22)`, padding: '12px 14px', marginBottom: 14 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 8 }}>YOUR BALANCE</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, background: 'rgba(201,168,76,0.08)', borderRadius: 10, padding: '9px 10px' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.gold, letterSpacing: 0.6, marginBottom: 3 }}>GOLD 24K</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>2.4800 gm</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>≈ ₹36,595</div>
            </div>
            <div style={{ flex: 1, background: C.elevated, borderRadius: 10, padding: '9px 10px' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 0.6, marginBottom: 3 }}>SILVER 999</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>18.0000 gm</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>≈ ₹4,382</div>
            </div>
          </div>
        </div>

        {/* Metal Selector */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex', marginBottom: 14 }}>
          {[
            { key: 'gold',   label: 'Gold',   rate: '₹15,744/g', purity: '24K' },
            { key: 'silver', label: 'Silver', rate: '₹266/g',    purity: '999' },
          ].map(m => (
            <button key={m.key} onClick={() => { setMetal(m.key as 'gold' | 'silver'); setInputValue(''); setSelectedChip(null); }} style={{ flex: 1, borderRadius: 10, padding: '10px 8px', background: metal === m.key ? (m.key === 'gold' ? C.gold : '#4A4A52') : 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: m.key === 'gold' ? 'radial-gradient(circle at 35% 35%, #E8C97A, #8A6D2F)' : 'radial-gradient(circle at 35% 35%, #E0E0E8, #808090)' }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: metal === m.key ? (m.key === 'gold' ? '#0A0A0B' : '#FFF') : C.dim }}>{m.label}</span>
                  <div style={{ background: metal === m.key ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.06)', borderRadius: 3, padding: '1px 4px' }}>
                    <span style={{ fontSize: 8, fontWeight: 800, color: metal === m.key ? (m.key === 'gold' ? '#0A0A0B' : '#FFF') : C.dim }}>{m.purity}</span>
                  </div>
                </div>
                <div style={{ fontSize: 10, color: metal === m.key ? (m.key === 'gold' ? '#0A0A0B99' : '#FFFFFF99') : C.dim }}>{m.rate}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Live Rate */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 14, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.muted, letterSpacing: 1, marginBottom: 4 }}>LIVE BUY RATE</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: C.text }}>₹{RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
            <div style={{ fontSize: 11, color: C.dim, marginTop: 2 }}>per gram · incl. 3% GST</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginBottom: 4 }}>
              <div className="animate-pulse-dot" style={{ width: 7, height: 7, borderRadius: 4, background: C.green }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: C.green }}>LIVE</span>
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>Valid for 14:32</div>
          </div>
        </div>

        {/* ── Trust badges – directly below live rate ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[
            { icon: '✓', label: 'BIS-certified 24K',     bg: 'rgba(201,168,76,0.08)', border: 'rgba(201,168,76,0.22)', color: C.gold },
            { icon: '🔒', label: 'Insured vault storage', bg: C.elevated,              border: C.border,               color: C.muted },
            { icon: '↔', label: 'Sell anytime',           bg: C.elevated,              border: C.border,               color: C.muted },
          ].map(b => (
            <div key={b.label} style={{ background: b.bg, borderRadius: 10, border: `1px solid ${b.border}`, padding: '8px 5px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 15 }}>{b.icon}</span>
              <span style={{ fontSize: 9, fontWeight: 600, color: b.color, textAlign: 'center', lineHeight: 1.3 }}>{b.label}</span>
            </div>
          ))}
        </div>

        {/* Buy By Toggle */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>Buy By</div>
          <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, padding: 3, display: 'flex' }}>
            {[{ key: 'amount', label: 'Amount (₹)' }, { key: 'quantity', label: 'Quantity (gm)' }].map(opt => (
              <button key={opt.key} onClick={() => { setBuyBy(opt.key as 'amount' | 'quantity'); setInputValue(''); setSelectedChip(null); }} style={{ flex: 1, padding: '9px 0', borderRadius: 8, background: buyBy === opt.key ? C.elevated : 'transparent', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: buyBy === opt.key ? C.text : C.dim }}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>{buyBy === 'quantity' ? 'Enter Quantity' : 'Enter Amount'}</div>
          <div className="input-focus-gold" style={{ background: C.card, borderRadius: 14, border: `1px solid ${hasValue ? C.gold : C.border}`, height: 62, display: 'flex', alignItems: 'center', padding: '0 16px', transition: 'border-color 0.2s, box-shadow 0.2s' }}>
            {buyBy === 'amount' && <span style={{ fontSize: 20, fontWeight: 700, color: hasValue ? C.muted : C.dim, marginRight: 8 }}>₹</span>}
            <input type="text" inputMode="decimal" value={displayInput} onChange={e => { setInputValue(e.target.value); setSelectedChip(null); }} placeholder={buyBy === 'quantity' ? '0.0000' : '0.00'} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 24, fontWeight: 800, color: hasValue ? C.text : C.dim, fontFamily: 'inherit', minWidth: 0 }} />
            {buyBy === 'quantity' && <span style={{ fontSize: 17, fontWeight: 600, color: hasValue ? C.muted : C.dim, marginLeft: 10 }}>gm</span>}
          </div>
        </div>

        {/* Quick Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {(buyBy === 'quantity' ? CHIPS_GM : CHIPS_AMT).map((chip, i) => (
            <motion.button
              key={i}
              onClick={() => handleChipClick(i)}
              whileTap={{ scale: 0.88 }}
              animate={{
                scale: selectedChip === i ? [1, 1.08, 1] : 1,
                background: selectedChip === i ? 'rgba(201,168,76,0.14)' : C.elevated,
              }}
              transition={selectedChip === i ? { ...SPRING, scale: { duration: 0.3 } } : SPRING}
              style={{ padding: '8px 13px', borderRadius: 20, border: `1px solid ${selectedChip === i ? C.gold : C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: selectedChip === i ? C.gold : C.muted, transition: 'color 0.15s, border-color 0.15s' }}
            >
              {chip.label}
              {buyBy === 'quantity' && 'price' in chip && (
                <span style={{ fontSize: 10, color: selectedChip === i ? C.gold + 'AA' : C.dim, marginLeft: 3 }}>
                  = ₹{(chip as typeof CHIPS_GM[0]).price.toLocaleString('en-IN')}
                </span>
              )}
            </motion.button>
          ))}
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => { setSelectedChip(null); setInputValue(''); document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')?.focus(); }} style={{ padding: '8px 13px', borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.muted }}>✎ Custom</motion.button>
        </div>

        {/* Order Summary */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 15 }}>🧾</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Order Summary</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: C.muted }}>You will get</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: hasValue ? C.gold : C.dim }}>{hasValue ? qty.toFixed(4) + ' gm' : '— gm'}</span>
          </div>
          <div style={{ height: 1, background: C.border, marginBottom: 10 }} />
          {[
            { label: 'Rate',     value: `₹${RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm` },
            { label: 'Amount',   value: hasValue ? `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—' },
            { label: 'GST (3%)', value: hasValue ? `₹${gst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: C.muted }}>{row.label}</span>
              <span style={{ fontSize: 12, color: C.text }}>{row.value}</span>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Total</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: hasValue ? C.gold : C.dim }}>{hasValue ? `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '₹—'}</span>
          </div>
        </div>

        {/* After Purchase Projection */}
        {hasValue && (
          <div style={{ background: 'rgba(13,26,13,0.8)', borderRadius: 12, border: `1px solid rgba(52,199,89,0.2)`, padding: 13, marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.green, marginBottom: 4 }}>
              <TrendingUp size={13} color={C.green} style={{ display: 'inline', marginRight: 5 }} />
              After this purchase:
            </div>
            <div style={{ fontSize: 12, color: C.muted }}>
              You will hold {(2.48 + qty).toFixed(4)} gm · Worth ₹{((2.48 + qty) * SELL_RATE).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom CTA */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '14px 20px 24px' }}>
        <AnimatePresence>
          {!hasValue && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={EASE_OUT}
              style={{ fontSize: 12, color: C.dim, textAlign: 'center', marginBottom: 8, overflow: 'hidden' }}
            >
              ⓘ Enter an amount to continue
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => hasValue && navigate('/screen/buy-success')}
          animate={{ background: hasValue ? C.gold : C.elevated }}
          whileHover={hasValue ? { scale: 1.01, boxShadow: '0 6px 24px rgba(201,168,76,0.35)' } : {}}
          whileTap={hasValue ? { scale: 0.97 } : {}}
          transition={SPRING}
          style={{ width: '100%', height: 56, borderRadius: 16, border: 'none', color: hasValue ? '#0A0A0B' : C.dim, fontSize: 15, fontWeight: 700, cursor: hasValue ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          {hasValue ? <>Proceed to Pay · ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })} →</> : <>✎ Enter amount to continue</>}
        </motion.button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 8 }}>
          <Shield size={12} color={C.dim} />
          <span style={{ fontSize: 11, color: C.dim }}>Secured by Razorpay · 256-bit encryption</span>
        </div>
      </div>
    </MobileFrame>
  );
}
