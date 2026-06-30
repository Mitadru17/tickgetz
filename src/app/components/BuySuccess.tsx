import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { X, Download, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

const CONFETTI_COLORS = ['#C9A84C', '#E8C97A', '#34C759', '#FFD60A', '#FF6B9D', '#0A84FF'];
const CONFETTI = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  x: -40 + (i * 360 / 14),
  delay: i * 0.06,
  size: 5 + (i % 3) * 2,
}));

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759',
};

function downloadInvoice() {
  const invoiceText = [
    '============================================',
    '           TICGETZ GOLD INVOICE             ',
    '     Powered by Augmont Gold For All        ',
    '============================================',
    '',
    'Transaction ID : TXN2406141432',
    'Date & Time    : 18 Jun 2026, 14:32',
    '',
    '--------------------------------------------',
    'PRODUCT DETAILS',
    '--------------------------------------------',
    'Item           : Digital Gold (24K 999)',
    'Quantity       : 1.0000 gm',
    'Buy Rate       : ₹15,743.86 per gram',
    '',
    '--------------------------------------------',
    'BILLING',
    '--------------------------------------------',
    'Sub-total      : ₹15,743.86',
    'GST (3%)       : ₹472.32',
    '                 ──────────',
    'TOTAL PAID     : ₹16,216.18',
    '',
    '--------------------------------------------',
    'VAULT DETAILS',
    '--------------------------------------------',
    'Gold Added     : 1.0000 gm',
    'Total Holdings : 3.4800 gm',
    'Storage        : Augmont Secured Vault',
    'Purity         : 24K 999 Purity',
    'BIS Certified  : Yes',
    '',
    '--------------------------------------------',
    'PAYMENT',
    '--------------------------------------------',
    'Method         : Razorpay',
    'Status         : SUCCESS',
    '',
    '============================================',
    '  This is a computer-generated invoice.     ',
    '  No signature required.                    ',
    '============================================',
  ].join('\n');

  const blob = new Blob([invoiceText], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'Gold_Invoice_TXN2406141432.txt';
  a.click();
  URL.revokeObjectURL(url);
}

export default function BuySuccess() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 20px 0' }}>
        <button onClick={() => navigate('/screen/gold')} style={{ width: 40, height: 40, borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={18} color={C.muted} />
        </button>
        <button onClick={() => { navigator.clipboard?.writeText('TXN2406141432 · 1g Gold · ₹16,216.18 · Ticgetz'); alert('Transaction details copied!'); }} style={{ width: 40, height: 40, borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Share2 size={16} color={C.muted} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '16px 20px 120px' }}>

        {/* Confetti burst */}
        <div style={{ position: 'relative', height: 0, overflow: 'visible' }}>
          {CONFETTI.map(c => (
            <motion.div
              key={c.id}
              initial={{ y: 0, x: c.x, opacity: 1, rotate: 0, scale: 1 }}
              animate={{ y: 120, opacity: 0, rotate: 360 + c.id * 20, scale: 0.4 }}
              transition={{ duration: 1.1, delay: 0.3 + c.delay, ease: 'easeIn' }}
              style={{ position: 'absolute', left: '50%', top: 30, width: c.size, height: c.size, borderRadius: c.id % 2 === 0 ? '50%' : 2, background: c.color, pointerEvents: 'none' }}
            />
          ))}
        </div>

        {/* Success Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}
        >
          <div style={{ width: 160, height: 160, borderRadius: 80, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 80, background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)' }} />
            <div className="animate-success-ring" style={{ position: 'absolute', inset: 0, borderRadius: 80, border: `1.5px solid rgba(201,168,76,0.25)` }} />
            <div className="animate-success-ring" style={{ position: 'absolute', inset: 16, borderRadius: 80, border: `1.5px solid rgba(201,168,76,0.4)`, animationDelay: '0.05s' }} />
            <motion.div
              className="animate-success-ring animate-glow-gold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
              style={{ width: 88, height: 88, borderRadius: 44, background: `radial-gradient(circle at 35% 30%, ${C.goldLight}, ${C.gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 32px rgba(201,168,76,0.4), 0 0 0 4px rgba(201,168,76,0.1)` }}
            >
              <span className="animate-check" style={{ fontSize: 36, color: '#0A0A0B', fontWeight: 900, lineHeight: 1 }}>✓</span>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginTop: 18, textAlign: 'center' }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 5 }}>Gold Added to Your Portfolio</div>
            <div style={{ fontSize: 14, color: C.muted }}>₹16,216.18 invested successfully</div>
          </motion.div>
        </motion.div>

        {/* Acquisition Card */}
        <div className="animate-fade-up-2" style={{ background: 'linear-gradient(135deg, #141416 0%, #1A1610 100%)', borderRadius: 20, border: `1px solid rgba(201,168,76,0.3)`, padding: 20, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, ${C.goldLight}, ${C.gold}, transparent)` }} />
          <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ fontSize: 10, fontWeight: 600, color: C.muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 8 }}>YOU NOW OWN</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.gold, textAlign: 'center', marginBottom: 4, letterSpacing: -1 }}>3.4800 gm</div>
          <div style={{ fontSize: 13, color: C.muted, textAlign: 'center', marginBottom: 16 }}>24K 999 Purity Gold · Augmont Vault</div>
          <div style={{ height: 1, background: C.border, marginBottom: 12 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: C.muted }}>Total Portfolio Value</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.text }}>₹2,61,827.40</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: C.muted }}>Today's Change</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.green }}>↑ +₹4,848 (+1.89%)</span>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="animate-fade-up-3" style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 16, marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 14 }}>Transaction Details</div>
          {[
            { label: 'Transaction ID', value: 'TXN2406141432' },
            { label: 'Date & Time',    value: '18 Jun 2026, 14:32' },
            { label: 'Amount Paid',    value: '₹16,216.18' },
            { label: 'Gold Added',     value: '1.0000 gm' },
            { label: 'Buy Rate',       value: '₹15,743.86/gm' },
            { label: 'GST Paid',       value: '₹472.32' },
          ].map((row, i, arr) => (
            <div key={row.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span style={{ fontSize: 12, color: C.muted }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{row.value}</span>
              </div>
              {i < arr.length - 1 && <div style={{ height: 1, background: C.border }} />}
            </div>
          ))}
        </div>

        {/* Download Invoice Card */}
        <div className="animate-fade-up-4" style={{ background: 'linear-gradient(135deg, #0E0E12 0%, #141418 100%)', borderRadius: 14, border: `1px solid ${C.border}`, padding: '14px 16px', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(201,168,76,0.1)', border: `1px solid rgba(201,168,76,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Download size={18} color={C.gold} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>Download Invoice</div>
                <div style={{ fontSize: 11, color: C.muted }}>Tax receipt for this transaction</div>
              </div>
            </div>
            <button
              onClick={downloadInvoice}
              style={{ background: C.gold, border: 'none', borderRadius: 9, padding: '8px 14px', cursor: 'pointer' }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: '#0A0A0B' }}>Download</span>
            </button>
          </div>
        </div>

        {/* Powered by Augmont */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: C.dim }}>Powered by</span>
          <div style={{ background: C.elevated, borderRadius: 6, padding: '4px 10px', border: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: C.text, letterSpacing: 1 }}>AUGMONT</span>
          </div>
          <span style={{ fontSize: 11, color: C.dim }}>GOLD FOR ALL</span>
        </div>
      </div>

      {/* Fixed Bottom */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '14px 20px 32px' }}>
        <motion.button
          onClick={() => navigate('/screen/gold')}
          whileHover={{ scale: 1.01, boxShadow: '0 6px 24px rgba(201,168,76,0.35)' }}
          whileTap={{ scale: 0.97 }}
          style={{ width: '100%', height: 54, borderRadius: 16, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginBottom: 12 }}
        >
          Back to Portfolio →
        </motion.button>
        <motion.button
          onClick={downloadInvoice}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.96 }}
          style={{ width: '100%', height: 44, borderRadius: 14, border: `1px solid ${C.border}`, background: C.elevated, color: C.muted, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          <Download size={15} color={C.muted} />
          Download Invoice
        </motion.button>
      </div>
    </MobileFrame>
  );
}
