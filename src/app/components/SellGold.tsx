import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { ChevronLeft, RefreshCw, Shield, TrendingDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SPRING = { type: 'spring', stiffness: 420, damping: 28 } as const;
const EASE_OUT = { duration: 0.35, ease: [0.22, 1, 0.36, 1] } as const;

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const AVAILABLE_GM = 2.48;
const SELL_RATE    = 14755.95;

const SELL_CHIPS = [
  { label: '0.1gm', value: 0.1 },
  { label: '0.5gm', value: 0.5 },
  { label: '1gm',   value: 1.0 },
  { label: '2gm',   value: 2.0 },
  { label: `All (${AVAILABLE_GM}gm)`, value: AVAILABLE_GM },
];

export default function SellGold() {
  const navigate = useNavigate();
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [sellBy, setSellBy] = useState<'quantity' | 'amount'>('quantity');
  const [inputValue, setInputValue] = useState('');
  const [selectedChip, setSelectedChip] = useState<number | null>(null);

  const qty = selectedChip !== null ? SELL_CHIPS[selectedChip].value : parseFloat(inputValue) || 0;
  const gross     = qty * SELL_RATE;
  const tds       = gross * 0.01;
  const netPayout = gross - tds;
  const hasValue  = qty > 0 && qty <= AVAILABLE_GM;
  const progress  = Math.min(qty / AVAILABLE_GM, 1);

  const handleChipClick = (i: number) => { setSelectedChip(selectedChip === i ? null : i); setInputValue(''); };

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
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(52,199,89,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 14, color: C.green }}>↑</span>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: C.text }}>Sell Gold</span>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 16, padding: '6px 12px', cursor: 'pointer' }}>
          <RefreshCw size={13} color={C.muted} />
          <span style={{ fontSize: 12, color: C.muted }}>Refresh</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '14px 20px 120px' }}>

        {/* ── Available Holdings ── */}
        <div style={{ background: 'rgba(13,26,13,0.6)', borderRadius: 16, border: `1px solid rgba(52,199,89,0.3)`, padding: 16, marginBottom: 12, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.green}, transparent)` }} />
          <div style={{ fontSize: 9, fontWeight: 700, color: C.green, letterSpacing: 1, marginBottom: 5 }}>AVAILABLE TO SELL</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.text, marginBottom: 3 }}>{AVAILABLE_GM.toFixed(4)} gm</div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>≈ ₹{(AVAILABLE_GM * SELL_RATE).toLocaleString('en-IN', { minimumFractionDigits: 0 })} at current rates</div>
          <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', marginBottom: 10 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: C.muted }}>Current Sell Rate</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>₹{SELL_RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm</span>
          </div>
        </div>

        {/* ── Bank Account – above the fold, no scroll needed ── */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '11px 14px', marginBottom: 14 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 8 }}>PAYOUT ACCOUNT</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🏦</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>HDFC Bank ••••4521</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>Credited in 1–2 business days</div>
              </div>
            </div>
            <button onClick={() => navigate('/screen/account')} style={{ background: 'rgba(201,168,76,0.08)', border: `1px solid rgba(201,168,76,0.2)`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.gold }}>Change</span>
            </button>
          </div>
        </div>

        {/* Metal Selector */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 4, display: 'flex', marginBottom: 14 }}>
          {[
            { key: 'gold',   label: 'Gold',   rate: '₹14,755/g' },
            { key: 'silver', label: 'Silver', rate: '₹243/g'    },
          ].map(m => (
            <button key={m.key} onClick={() => setMetal(m.key as 'gold' | 'silver')} style={{ flex: 1, borderRadius: 10, padding: '10px 8px', background: metal === m.key ? (m.key === 'gold' ? C.gold : '#4A4A52') : 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: m.key === 'gold' ? 'radial-gradient(circle at 35% 35%, #E8C97A, #8A6D2F)' : 'radial-gradient(circle at 35% 35%, #E0E0E8, #808090)' }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: metal === m.key ? (m.key === 'gold' ? '#0A0A0B' : '#FFF') : C.dim }}>{m.label}</div>
                <div style={{ fontSize: 10, color: metal === m.key ? (m.key === 'gold' ? '#0A0A0B99' : '#FFF9') : C.dim }}>{m.rate}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Sell By Toggle */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 8 }}>Sell By</div>
          <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, padding: 3, display: 'flex' }}>
            {[{ key: 'quantity', label: 'Quantity (gm)' }, { key: 'amount', label: 'Amount (₹)' }].map(opt => (
              <button key={opt.key} onClick={() => { setSellBy(opt.key as 'quantity' | 'amount'); setInputValue(''); setSelectedChip(null); }} style={{ flex: 1, padding: '9px 0', borderRadius: 8, background: sellBy === opt.key ? C.elevated : 'transparent', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: sellBy === opt.key ? C.text : C.dim }}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>{sellBy === 'quantity' ? 'Enter Quantity' : 'Enter Amount'}</div>
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${qty > AVAILABLE_GM ? C.red : hasValue ? C.green : C.border}`, height: 62, display: 'flex', alignItems: 'center', padding: '0 16px', transition: 'border-color 0.2s' }}>
            {sellBy === 'amount' && <span style={{ fontSize: 20, fontWeight: 700, color: hasValue ? C.muted : C.dim, marginRight: 8 }}>₹</span>}
            <input type="text" inputMode="decimal" value={selectedChip !== null ? SELL_CHIPS[selectedChip].value.toString() : inputValue} onChange={e => { setInputValue(e.target.value); setSelectedChip(null); }} placeholder={sellBy === 'quantity' ? '0.0000' : '0.00'} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 24, fontWeight: 800, color: qty > AVAILABLE_GM ? C.red : hasValue ? C.text : C.dim, fontFamily: 'inherit', minWidth: 0 }} />
            {sellBy === 'quantity' && <span style={{ fontSize: 17, fontWeight: 600, color: hasValue ? C.muted : C.dim, marginLeft: 10 }}>gm</span>}
          </div>
        </div>

        {/* Progress Bar – animated */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: C.dim }}>0</span>
            <span style={{ fontSize: 10, color: C.dim }}>{AVAILABLE_GM} gm available</span>
          </div>
          <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: 'hidden' }}>
            <motion.div
              animate={{ width: `${Math.min(progress * 100, 100)}%`, background: qty > AVAILABLE_GM ? C.red : C.green }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              style={{ height: '100%', borderRadius: 3 }}
            />
          </div>
        </div>

        {/* Quick Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {SELL_CHIPS.map((chip, i) => (
            <motion.button
              key={i}
              onClick={() => handleChipClick(i)}
              whileTap={{ scale: 0.88 }}
              animate={{
                scale: selectedChip === i ? [1, 1.08, 1] : 1,
                background: selectedChip === i ? 'rgba(52,199,89,0.12)' : C.elevated,
              }}
              transition={selectedChip === i ? { ...SPRING, scale: { duration: 0.3 } } : SPRING}
              style={{ padding: '8px 13px', borderRadius: 20, border: `1px solid ${selectedChip === i ? C.green : C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: selectedChip === i ? C.green : C.muted, transition: 'color 0.15s, border-color 0.15s' }}
            >
              {chip.label}
            </motion.button>
          ))}
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => { setSelectedChip(null); setInputValue(''); document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')?.focus(); }} style={{ padding: '8px 13px', borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.muted }}>✎ Custom</motion.button>
        </div>

        {/* Sell Summary */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 16, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 15 }}>📋</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Sell Summary</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: C.muted }}>You will sell</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: hasValue ? C.green : C.dim }}>{hasValue ? qty.toFixed(4) + ' gm' : '— gm'}</span>
          </div>
          <div style={{ height: 1, background: C.border, marginBottom: 10 }} />
          {[
            { label: 'Sell Rate',    value: `₹${SELL_RATE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}/gm`, vc: undefined },
            { label: 'Gross Amount', value: hasValue ? `₹${gross.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—', vc: undefined },
            { label: 'TDS (1%)',     value: hasValue ? `– ₹${tds.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—', vc: hasValue ? C.red : C.dim },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: C.muted }}>{row.label}</span>
              <span style={{ fontSize: 12, color: row.vc || C.text }}>{row.value}</span>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>You Receive</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: hasValue ? C.green : C.dim }}>{hasValue ? `₹${netPayout.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '₹—'}</span>
          </div>
        </div>

        {/* Remaining after sale */}
        {hasValue && (
          <div style={{ background: 'rgba(26,16,16,0.8)', borderRadius: 12, border: `1px solid rgba(255,59,48,0.2)`, padding: 13 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.red, marginBottom: 4 }}>
              <TrendingDown size={13} color={C.red} style={{ display: 'inline', marginRight: 5 }} />
              After this sale:
            </div>
            <div style={{ fontSize: 12, color: C.muted }}>
              You will hold {(AVAILABLE_GM - qty).toFixed(4)} gm · Worth ₹{((AVAILABLE_GM - qty) * SELL_RATE).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom CTA */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '14px 20px 24px' }}>
        <AnimatePresence>
          {!hasValue && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={EASE_OUT} style={{ fontSize: 12, color: C.dim, textAlign: 'center', marginBottom: 8, overflow: 'hidden' }}>
              ⓘ Enter quantity to continue
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => hasValue && navigate('/screen/sell-success')}
          animate={{ background: hasValue ? C.green : C.elevated }}
          whileHover={hasValue ? { scale: 1.01, boxShadow: '0 6px 24px rgba(52,199,89,0.28)' } : {}}
          whileTap={hasValue ? { scale: 0.97 } : {}}
          transition={SPRING}
          style={{ width: '100%', height: 56, borderRadius: 16, border: 'none', color: hasValue ? '#0A0A0B' : C.dim, fontSize: 15, fontWeight: 700, cursor: hasValue ? 'pointer' : 'not-allowed' }}
        >
          {hasValue ? `Proceed to Sell · ₹${netPayout.toLocaleString('en-IN', { minimumFractionDigits: 2 })} →` : 'Enter quantity to continue'}
        </motion.button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 8 }}>
          <Shield size={12} color={C.dim} />
          <span style={{ fontSize: 11, color: C.dim }}>Funds credited to your bank in 1–2 business days</span>
        </div>
      </div>
    </MobileFrame>
  );
}
