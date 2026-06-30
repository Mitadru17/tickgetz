import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { X } from 'lucide-react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

export default function SellSuccess() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Close */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 20px 0' }}>
        <button
          className="icon-btn"
          onClick={() => navigate('/screen/gold')}
          style={{ width: 40, height: 40, borderRadius: 20, background: C.elevated, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <X size={18} color={C.muted} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: '20px 20px 120px' }}>

        {/* Success Animation */}
        <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
          <div style={{ width: 160, height: 160, borderRadius: 80, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 80, background: 'radial-gradient(circle, rgba(52,199,89,0.12) 0%, transparent 70%)' }} />
            <div className="animate-success-ring" style={{ position: 'absolute', inset: 0, borderRadius: 80, border: '1.5px solid rgba(52,199,89,0.2)' }} />
            <div className="animate-success-ring" style={{ position: 'absolute', inset: 16, borderRadius: 80, border: '1.5px solid rgba(52,199,89,0.35)', animationDelay: '0.05s' }} />
            <div className="animate-success-ring" style={{
              width: 88, height: 88, borderRadius: 44,
              background: 'radial-gradient(circle at 35% 30%, #5EDB7A, #34C759)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(52,199,89,0.35), 0 0 0 4px rgba(52,199,89,0.08)',
              animationDelay: '0.1s',
            }}>
              <span className="animate-check" style={{ fontSize: 32, color: '#0A0A0B', fontWeight: 900, lineHeight: 1 }}>₹</span>
            </div>
          </div>
          <div className="animate-fade-up-1" style={{ marginTop: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.text, marginBottom: 6 }}>Sell Order Placed</div>
            <div style={{ fontSize: 14, color: C.muted }}>₹14,608.39 will be credited to your account</div>
          </div>
        </div>

        {/* Payout Card */}
        <div className="animate-fade-up-2" style={{
          background: 'linear-gradient(135deg, #0D1A0D 0%, #141416 100%)',
          borderRadius: 20, border: '1px solid rgba(52,199,89,0.25)',
          padding: 20, marginBottom: 16, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #34C759, #5EDB7A, #34C759, transparent)' }} />
          <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: 'radial-gradient(circle, rgba(52,199,89,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ fontSize: 10, fontWeight: 600, color: C.muted, letterSpacing: 1.2, textAlign: 'center', marginBottom: 8 }}>AMOUNT CREDITED</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.green, textAlign: 'center', marginBottom: 4, letterSpacing: -1 }}>₹14,608.39</div>
          <div style={{ fontSize: 12, color: C.dim, textAlign: 'center', marginBottom: 16 }}>After 1% TDS deduction</div>
          <div style={{ height: 1, background: 'rgba(52,199,89,0.15)', marginBottom: 14 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: C.muted }}>Remaining Holdings</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>1.4800 gm</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: C.muted }}>Portfolio Value</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>₹2,30,837.40</span>
          </div>
        </div>

        {/* Settlement Progress */}
        <div className="animate-fade-up-3" style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 16, marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 16 }}>💳 Settlement Status</div>
          <div style={{ position: 'relative', marginBottom: 16 }}>
            <div style={{ position: 'absolute', top: 12, left: 12, right: 12, height: 2, background: C.border }}>
              <div style={{ width: '16%', height: '100%', background: C.green }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
              {[
                { label: 'Order Placed', done: true },
                { label: 'Processing',   done: false },
                { label: 'Credited',     done: false },
              ].map((step) => (
                <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 12,
                    background: step.done ? C.green : C.elevated,
                    border: `2px solid ${step.done ? C.green : C.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1,
                  }}>
                    {step.done && <span style={{ fontSize: 12, color: '#0A0A0B', fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: step.done ? C.green : C.dim, textAlign: 'center' }}>{step.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>
            Expected by: <span style={{ color: C.text, fontWeight: 600 }}>16 Jun 2026</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.elevated, borderRadius: 8, padding: '8px 12px' }}>
            <span style={{ fontSize: 14 }}>🏦</span>
            <span style={{ fontSize: 13, color: C.text }}>HDFC Bank •••• 4521</span>
          </div>
        </div>

        {/* Transaction Details — clickable */}
        <button
          className="card-press"
          onClick={() => navigate('/screen/transactions')}
          style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none', padding: 0, background: 'transparent', marginBottom: 16 }}
        >
          <div className="animate-fade-up-4" style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Transaction Details</span>
              <span style={{ fontSize: 12, color: C.gold }}>View all →</span>
            </div>
            {[
              { label: 'Transaction ID', value: 'SLL2406141435' },
              { label: 'Date & Time',    value: '14 Jun 2026, 14:35' },
              { label: 'Gold Sold',      value: '1.0000 gm' },
              { label: 'Sell Rate',      value: '₹14,755.95/gm' },
              { label: 'Gross Amount',   value: '₹14,755.95' },
              { label: 'TDS (1%)',       value: '– ₹147.56',    red: true },
              { label: 'Net Payout',     value: '₹14,608.39',   green: true },
            ].map((row, i, arr) => (
              <div key={row.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                  <span style={{ fontSize: 12, color: C.muted }}>{row.label}</span>
                  <span style={{
                    fontSize: 13,
                    fontWeight: (row as { green?: boolean }).green ? 700 : 500,
                    color: (row as { red?: boolean }).red ? C.red : (row as { green?: boolean }).green ? C.green : C.text,
                  }}>
                    {row.value}
                  </span>
                </div>
                {i < arr.length - 1 && <div style={{ height: 1, background: C.border }} />}
              </div>
            ))}
          </div>
        </button>

        {/* Powered by */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: C.dim }}>Powered by</span>
          <div style={{ background: C.elevated, borderRadius: 6, padding: '4px 10px', border: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: C.text, letterSpacing: 1 }}>AUGMONT</span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '16px 20px 32px' }}>
        <button
          className="btn-green"
          onClick={() => navigate('/screen/gold')}
          style={{ width: '100%', height: 56, borderRadius: 16, border: 'none', background: C.green, color: '#0A0A0B', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginBottom: 14 }}
        >
          Back to Portfolio →
        </button>
        <div style={{ textAlign: 'center' }}>
          <button
            className="pressable"
            onClick={() => navigate('/screen/transactions')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: C.muted, textDecoration: 'underline', textDecorationColor: C.border }}
          >
            View Transaction Details
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}
