import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import {
  ChevronLeft, ChevronRight, Check, MapPin, Truck,
  User, Shield, Bell, CreditCard, FileText, HelpCircle, LogOut,
  Star, Phone, Mail, Edit2, Download, Search,
  TrendingUp, Gift, Copy, Plus, X, Building,
  Award, CheckCircle, Clock, Package,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30', blue: '#0A84FF', purple: '#BF5AF2',
};

const SPRING = { type: 'spring', stiffness: 380, damping: 28 } as const;
const EASE = { duration: 0.32, ease: [0.22, 1, 0.36, 1] } as const;

const Nav = ({ title, backTo = '/screen/gold', right }: { title: string; backTo?: string; right?: React.ReactNode }) => {
  const navigate = useNavigate();
  return (
    <>
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>
      <div style={{ height: 56, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.bg }}>
        <motion.button whileTap={{ scale: 0.88 }} onClick={() => navigate(backTo)} style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ChevronLeft size={20} color={C.text} />
        </motion.button>
        <span style={{ fontSize: 17, fontWeight: 700, color: C.text, flex: 1 }}>{title}</span>
        {right}
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────
// 1. DELIVERY SCREEN
// ─────────────────────────────────────────────────────────
export function DeliveryScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [newAddr, setNewAddr] = useState({ name: '', addr: '', phone: '' });

  const products = [
    { id: 0, name: 'Augmont 1g Gold Coin', purity: '24K 999', price: 15744, reqGm: 1, emoji: '🪙', badge: 'POPULAR' },
    { id: 1, name: 'Augmont 2g Gold Coin', purity: '24K 999', price: 31488, reqGm: 2, emoji: '🪙', badge: null },
    { id: 2, name: 'Augmont 5g Gold Coin', purity: '24K 999', price: 78719, reqGm: 5, emoji: '🪙', badge: null },
    { id: 3, name: 'Augmont 10g Gold Bar', purity: '24K 999.9', price: 157439, reqGm: 10, emoji: '🔶', badge: 'PREMIUM' },
    { id: 4, name: 'Augmont 20g Gold Bar', purity: '24K 999.9', price: 314878, reqGm: 20, emoji: '🏅', badge: null },
    { id: 5, name: 'Silver 100g Bar', purity: '999 Fine', price: 26627, reqGm: 2.48, emoji: '🔘', badge: null },
  ];

  const [addresses, setAddresses] = useState([
    { id: 0, label: 'Home',   name: 'Meera Sharma', addr: '14B, Green Park Colony, Sector 12, Noida, UP – 201301', phone: '+91 98765 43210' },
    { id: 1, label: 'Office', name: 'Meera Sharma', addr: '7th Floor, Iris Tech Park, Sector 48, Gurugram, HR – 122018', phone: '+91 98765 43210' },
  ]);

  const steps = ['Select', 'Address', 'Review'];
  const sel = selectedProduct !== null ? products[selectedProduct] : null;
  const availableGm = 2.48;

  if (orderPlaced) {
    return (
      <MobileFrame>
        <Nav title="Order Placed" />
        <div style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 20 }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            style={{ width: 80, height: 80, borderRadius: 40, background: 'rgba(52,199,89,0.15)', border: '2px solid rgba(52,199,89,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={36} color={C.green} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...EASE, delay: 0.2 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 8 }}>Order Confirmed!</div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>Your {sel?.name} is being prepared for dispatch. Expected delivery in 7–10 business days.</div>
          </motion.div>
          {[
            { label: 'Order ID', value: 'ORD' + Date.now().toString().slice(-8) },
            { label: 'Product', value: sel?.name },
            { label: 'Deliver To', value: addresses[selectedAddress].label + ' – ' + addresses[selectedAddress].addr.slice(0, 30) + '…' },
            { label: 'Expected By', value: '28 Jun – 30 Jun 2026' },
          ].map(r => (
            <div key={r.label} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 12, color: C.muted }}>{r.label}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{r.value}</span>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(52,199,89,0.06)', borderRadius: 12, padding: '12px 16px', border: '1px solid rgba(52,199,89,0.2)', width: '100%' }}>
            <Truck size={20} color={C.green} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Tracking will be available</div>
              <div style={{ fontSize: 11, color: C.muted }}>within 24 hours via SMS & email</div>
            </div>
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/screen/gold')} style={{ width: '100%', height: 52, borderRadius: 14, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
            Back to Portfolio →
          </motion.button>
        </div>
      </MobileFrame>
    );
  }

  return (
    <MobileFrame>
      <Nav title="Physical Delivery" right={<div style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 6, padding: '2px 8px' }}><span style={{ fontSize: 9, fontWeight: 700, color: C.gold }}>7–10 DAYS</span></div>} />

      {/* Step indicator */}
      <div style={{ padding: '12px 20px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center' }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <motion.div animate={{ background: i < step ? C.green : i === step ? C.gold : C.elevated, borderColor: i < step ? C.green : i === step ? C.gold : C.border }} transition={SPRING}
                style={{ width: 26, height: 26, borderRadius: 13, border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {i < step ? <Check size={13} color="#0A0A0B" strokeWidth={3} /> : <span style={{ fontSize: 11, fontWeight: 700, color: i === step ? '#0A0A0B' : C.dim }}>{i + 1}</span>}
              </motion.div>
              <span style={{ fontSize: 9, fontWeight: 600, color: i === step ? C.gold : i < step ? C.green : C.dim }}>{s}</span>
            </div>
            {i < steps.length - 1 && <motion.div animate={{ background: i < step ? C.green : C.border }} style={{ flex: 1, height: 2, margin: '0 6px', marginBottom: 18 }} />}
          </div>
        ))}
      </div>

      <div style={{ padding: '14px 20px 120px' }}>
        {/* Balance chip */}
        <div style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 10, padding: '8px 14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: C.muted }}>Available Gold</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>{availableGm} gm · ≈ ₹36,595</span>
        </div>

        {/* Step 0 – Product */}
        {step === 0 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={EASE}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 12 }}>SELECT PRODUCT</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {products.map(p => {
                const enough = p.reqGm <= availableGm;
                const isSel = selectedProduct === p.id;
                return (
                  <motion.button key={p.id} whileTap={enough ? { scale: 0.98 } : {}} onClick={() => enough && setSelectedProduct(p.id)}
                    style={{ background: isSel ? 'rgba(201,168,76,0.07)' : C.card, borderRadius: 14, border: `1.5px solid ${isSel ? C.gold : enough ? C.border : C.border}`, padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 13, opacity: enough ? 1 : 0.4, cursor: enough ? 'pointer' : 'not-allowed', textAlign: 'left' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#1A1208,#2A1F0A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{p.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{p.name}</span>
                        {p.badge && <div style={{ background: C.gold, borderRadius: 4, padding: '1px 5px' }}><span style={{ fontSize: 7, fontWeight: 800, color: '#0A0A0B' }}>{p.badge}</span></div>}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted, marginBottom: 3 }}>{p.purity} · Min {p.reqGm}g</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: C.gold }}>₹{p.price.toLocaleString('en-IN')}</div>
                    </div>
                    <motion.div animate={{ borderColor: isSel ? C.gold : C.border, background: isSel ? C.gold : 'transparent' }} transition={SPRING}
                      style={{ width: 20, height: 20, borderRadius: 10, border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {isSel && <Check size={11} color="#0A0A0B" strokeWidth={3} />}
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 1 – Address */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={EASE}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 12 }}>DELIVERY ADDRESS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 12 }}>
              {addresses.map(a => (
                <motion.button key={a.id} whileTap={{ scale: 0.98 }} onClick={() => setSelectedAddress(a.id)}
                  style={{ background: selectedAddress === a.id ? 'rgba(201,168,76,0.06)' : C.card, borderRadius: 14, border: `1.5px solid ${selectedAddress === a.id ? C.gold : C.border}`, padding: '13px 15px', textAlign: 'left', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ background: 'rgba(201,168,76,0.12)', borderRadius: 6, padding: '2px 8px' }}><span style={{ fontSize: 10, fontWeight: 700, color: C.gold }}>{a.label}</span></div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{a.name}</span>
                    </div>
                    <motion.div animate={{ borderColor: selectedAddress === a.id ? C.gold : C.border }} style={{ width: 20, height: 20, borderRadius: 10, border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {selectedAddress === a.id && <div style={{ width: 9, height: 9, borderRadius: 5, background: C.gold }} />}
                    </motion.div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                    <MapPin size={12} color={C.dim} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>{a.addr}</span>
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{a.phone}</div>
                </motion.button>
              ))}
            </div>

            {/* Add new address form */}
            <AnimatePresence>
              {showAddForm ? (
                <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={EASE}
                  style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 16, overflow: 'hidden', marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>New Address</span>
                    <button onClick={() => setShowAddForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={16} color={C.muted} /></button>
                  </div>
                  {[
                    { label: 'Full Name', key: 'name', placeholder: 'e.g. Meera Sharma' },
                    { label: 'Full Address', key: 'addr', placeholder: 'Street, City, State – PIN' },
                    { label: 'Phone Number', key: 'phone', placeholder: '+91 XXXXX XXXXX' },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 11, color: C.muted, marginBottom: 5 }}>{f.label}</div>
                      <input value={(newAddr as Record<string, string>)[f.key]} onChange={e => setNewAddr(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder}
                        style={{ width: '100%', background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 9, padding: '9px 12px', fontSize: 13, color: C.text, fontFamily: 'inherit', boxSizing: 'border-box', outline: 'none' }} />
                    </div>
                  ))}
                  <button onClick={() => { if (newAddr.name && newAddr.addr) { setAddresses(prev => [...prev, { id: prev.length, label: 'New', name: newAddr.name, addr: newAddr.addr, phone: newAddr.phone }]); setSelectedAddress(addresses.length); setShowAddForm(false); setNewAddr({ name: '', addr: '', phone: '' }); } }}
                    style={{ width: '100%', height: 40, borderRadius: 10, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                    Save Address
                  </button>
                </motion.div>
              ) : (
                <motion.button key="btn" whileTap={{ scale: 0.97 }} onClick={() => setShowAddForm(true)}
                  style={{ width: '100%', height: 44, borderRadius: 12, background: C.elevated, border: `1px dashed ${C.border}`, color: C.muted, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
                  <Plus size={15} color={C.muted} /> Add New Address
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Step 2 – Review */}
        {step === 2 && sel && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={EASE}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 12 }}>ORDER REVIEW</div>
            {[
              { title: 'PRODUCT', content: (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 11, background: 'linear-gradient(135deg,#1A1208,#2A1F0A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{sel.emoji}</div>
                  <div><div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{sel.name}</div><div style={{ fontSize: 11, color: C.muted }}>{sel.purity}</div></div>
                </div>
              )},
              { title: 'DELIVER TO', content: (
                <div style={{ display: 'flex', gap: 8 }}>
                  <MapPin size={13} color={C.gold} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div><div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 2 }}>{addresses[selectedAddress].name} · {addresses[selectedAddress].label}</div><div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{addresses[selectedAddress].addr}</div></div>
                </div>
              )},
              { title: 'CHARGES', content: (
                <div>
                  {[['Product Price', `₹${sel.price.toLocaleString('en-IN')}`], ['Making Charges', '₹0 FREE'], ['Shipping', '₹0 FREE'], ['GST (3%)', `₹${Math.round(sel.price * 0.03).toLocaleString('en-IN')}`]].map(([l, v]) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                      <span style={{ fontSize: 12, color: C.muted }}>{l}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: v.includes('FREE') ? C.green : C.text }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>Total</span>
                    <span style={{ fontSize: 16, fontWeight: 800, color: C.gold }}>₹{Math.round(sel.price * 1.03).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )},
            ].map(s => (
              <div key={s.title} style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, padding: 15, marginBottom: 10 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 10 }}>{s.title}</div>
                {s.content}
              </div>
            ))}
            <div style={{ background: 'rgba(201,168,76,0.06)', borderRadius: 11, border: '1px solid rgba(201,168,76,0.2)', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Truck size={18} color={C.gold} />
              <div><div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Estimated Delivery</div><div style={{ fontSize: 11, color: C.muted }}>28 Jun – 30 Jun 2026</div></div>
            </div>
          </motion.div>
        )}
      </div>

      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '12px 20px 26px' }}>
        {step < 2 ? (
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { if (step === 0 && selectedProduct !== null) setStep(1); else if (step === 1) setStep(2); }}
            style={{ width: '100%', height: 52, borderRadius: 15, border: 'none', background: (step === 0 && selectedProduct !== null) || step === 1 ? C.gold : C.elevated, color: (step === 0 && selectedProduct !== null) || step === 1 ? '#0A0A0B' : C.dim, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
            {step === 0 ? 'Continue to Address →' : 'Review Order →'}
          </motion.button>
        ) : (
          <motion.button whileTap={{ scale: 0.97 }} whileHover={{ boxShadow: '0 6px 20px rgba(201,168,76,0.3)' }} onClick={() => setOrderPlaced(true)}
            style={{ width: '100%', height: 52, borderRadius: 15, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
            Place Order →
          </motion.button>
        )}
        {step > 0 && <button onClick={() => setStep(s => s - 1)} style={{ width: '100%', marginTop: 10, background: 'none', border: 'none', fontSize: 13, color: C.muted, cursor: 'pointer' }}>← Back</button>}
      </div>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// 2. PORTFOLIO DETAILS
// ─────────────────────────────────────────────────────────
const PORTFOLIO_HISTORY = [
  { idx: 0, m: 'Jan', v: 198000 },
  { idx: 1, m: 'Feb', v: 210000 },
  { idx: 2, m: 'Mar', v: 205000 },
  { idx: 3, m: 'Apr', v: 218000 },
  { idx: 4, m: 'May', v: 228000 },
  { idx: 5, m: 'Jun', v: 245819 },
];
const PIE_DATA = [
  { name: 'Gold', value: 241437, color: '#C9A84C' },
  { name: 'Silver', value: 4382, color: '#C0C0C8' },
];
const AreaTip = ({ active, payload }: { active?: boolean; payload?: { value: number }[] }) => {
  if (!active || !payload?.length) return null;
  return <div style={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, color: C.text }}>₹{payload[0].value.toLocaleString('en-IN')}</div>;
};

export function PortfolioDetailsScreen() {
  const navigate = useNavigate();
  const [range, setRange] = useState('6M');

  const holdings = [
    { metal: 'Gold 24K',   gm: 2.48,  value: 241437, cost: 229018, color: C.gold,     circle: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)', change: +5.42, txCount: 6 },
    { metal: 'Silver 999', gm: 18.0,  value: 4382,   cost: 4200,   color: '#C0C0C8',  circle: 'radial-gradient(circle at 35% 35%, #E0E0E8, #C0C0C8)', change: +4.33, txCount: 1 },
  ];

  const stats = [
    { label: 'Total Invested', value: '₹2,33,218', color: C.text },
    { label: "Today's P&L",   value: '+₹3,241',   color: C.green },
    { label: 'XIRR',          value: '14.2%',      color: C.green },
    { label: 'SIP Active',    value: '₹500/mo',    color: C.gold },
  ];

  return (
    <MobileFrame>
      <Nav title="Portfolio Details" right={
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate('/screen/transactions')} style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 8, padding: '4px 10px', cursor: 'pointer' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: C.gold }}>History</span>
        </motion.button>
      } />
      <div style={{ padding: '16px 20px 110px' }}>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg,#141416,#1A1610)', borderRadius: 20, border: `1px solid ${C.border}`, padding: 18, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, ${C.goldLight}, ${C.gold}, transparent)` }} />
          <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1, marginBottom: 6 }}>TOTAL PORTFOLIO VALUE</div>
          <div style={{ fontSize: 36, fontWeight: 900, color: C.text, letterSpacing: -1, marginBottom: 6 }}>₹2,45,819<span style={{ fontSize: 22, fontWeight: 600 }}>.40</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(52,199,89,0.1)', borderRadius: 8, padding: '3px 9px', border: '1px solid rgba(52,199,89,0.2)' }}>
              <TrendingUp size={12} color={C.green} />
              <span style={{ fontSize: 12, fontWeight: 700, color: C.green }}>+₹12,419 (5.3%) all time</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {stats.map((s, i) => (
              <div key={s.label} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                <div style={{ fontSize: 8, color: C.dim, marginBottom: 3 }}>{s.label}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '14px 8px 10px', marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>Portfolio Growth</span>
            <div style={{ display: 'flex', gap: 4, background: C.elevated, borderRadius: 20, padding: 3 }}>
              {['3M', '6M', '1Y'].map(r => (
                <button key={r} onClick={() => setRange(r)} style={{ position: 'relative', padding: '3px 10px', borderRadius: 18, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 10, fontWeight: 700, color: range === r ? '#0A0A0B' : C.dim, zIndex: 1 }}>
                  {range === r && <motion.div layoutId="port-pill" style={{ position: 'absolute', inset: 0, borderRadius: 18, background: C.gold, zIndex: -1 }} transition={{ type: 'spring', stiffness: 400, damping: 28 }} />}
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={PORTFOLIO_HISTORY} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="pgGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.gold} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.gold} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="idx" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={i => PORTFOLIO_HISTORY[i as number]?.m ?? ''} />
              <YAxis hide domain={['auto', 'auto']} />
              <Tooltip content={<AreaTip />} />
              <Area type="monotone" dataKey="v" stroke={C.gold} strokeWidth={2} fill="url(#pgGrad)" dot={false} activeDot={{ r: 5, fill: C.gold, stroke: C.bg, strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Allocation */}
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 15, marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 12 }}>Allocation</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <PieChart width={90} height={90}>
              <Pie data={PIE_DATA} cx={45} cy={45} innerRadius={27} outerRadius={43} dataKey="value" strokeWidth={0}>
                {PIE_DATA.map(entry => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
            </PieChart>
            <div style={{ flex: 1 }}>
              {PIE_DATA.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 9, height: 9, borderRadius: '50%', background: d.color }} />
                    <span style={{ fontSize: 12, color: C.muted }}>{d.name}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>₹{d.value.toLocaleString('en-IN')}</div>
                    <div style={{ fontSize: 10, color: C.dim }}>{((d.value / 245819) * 100).toFixed(1)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>HOLDINGS</div>
          {holdings.map(h => (
            <motion.div key={h.metal} whileTap={{ scale: 0.99 }} style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, padding: 14, marginBottom: 9, cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: h.circle }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{h.metal}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{h.gm} gm · {h.txCount} transactions</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: C.text }}>₹{h.value.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: C.green }}>+{h.change}%</div>
                </div>
              </div>
              <div style={{ height: 1, background: C.border, marginBottom: 10 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {[['Avg Buy', `₹${Math.round(h.cost / h.gm).toLocaleString('en-IN')}/g`], ['Invested', `₹${h.cost.toLocaleString('en-IN')}`], ['P&L', `+₹${(h.value - h.cost).toLocaleString('en-IN')}`]].map(([l, v], i) => (
                  <div key={l} style={{ textAlign: i === 2 ? 'right' : i === 1 ? 'center' : 'left' }}>
                    <div style={{ fontSize: 9, color: C.dim, marginBottom: 2 }}>{l}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: i === 2 ? C.green : C.text }}>{v}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* SIP Card */}
        <div style={{ background: 'linear-gradient(135deg,#081408,#0A2210)', borderRadius: 13, border: '1px solid rgba(52,199,89,0.2)', padding: '13px 15px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Clock size={20} color={C.green} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>SIP Active · ₹500/month</div>
            <div style={{ fontSize: 11, color: C.muted }}>Next deduction: 1 Jul 2026</div>
          </div>
          <button onClick={() => {}} style={{ background: 'rgba(52,199,89,0.1)', border: '1px solid rgba(52,199,89,0.25)', borderRadius: 8, padding: '4px 10px', cursor: 'pointer' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.green }}>Manage</span>
          </button>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 9 }}>
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => navigate('/screen/buy')} style={{ flex: 1, height: 46, borderRadius: 13, background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: C.gold, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Buy More</motion.button>
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => navigate('/screen/sell')} style={{ flex: 1, height: 46, borderRadius: 13, background: 'rgba(52,199,89,0.1)', border: '1px solid rgba(52,199,89,0.25)', color: C.green, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Sell</motion.button>
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => navigate('/screen/delivery')} style={{ flex: 1, height: 46, borderRadius: 13, background: C.elevated, border: `1px solid ${C.border}`, color: C.muted, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Deliver</motion.button>
        </div>
      </div>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// 3. TRANSACTIONS
// ─────────────────────────────────────────────────────────
const TX_DATA = [
  { id: 'TXN2406181432', type: 'buy',  metal: 'Gold',   gm: 1.0,  amount: 16216, rate: 15744, date: '18 Jun 2026', time: '14:32', status: 'success' },
  { id: 'SLL2406141435', type: 'sell', metal: 'Gold',   gm: 1.0,  amount: 14608, rate: 14755, date: '14 Jun 2026', time: '14:35', status: 'success' },
  { id: 'TXN2406101210', type: 'buy',  metal: 'Silver', gm: 18.0, amount: 4914,  rate: 266,   date: '10 Jun 2026', time: '12:10', status: 'success' },
  { id: 'TXN2405281844', type: 'buy',  metal: 'Gold',   gm: 0.5,  amount: 7872,  rate: 15460, date: '28 May 2026', time: '18:44', status: 'success' },
  { id: 'TXN2405150930', type: 'buy',  metal: 'Gold',   gm: 0.5,  amount: 7800,  rate: 15300, date: '15 May 2026', time: '09:30', status: 'success' },
  { id: 'SLL2405020715', type: 'sell', metal: 'Gold',   gm: 0.5,  amount: 7350,  rate: 14900, date: '02 May 2026', time: '07:15', status: 'success' },
  { id: 'TXN2404201100', type: 'buy',  metal: 'Gold',   gm: 1.0,  amount: 15120, rate: 14968, date: '20 Apr 2026', time: '11:00', status: 'success' },
  { id: 'TXN2403151530', type: 'buy',  metal: 'Gold',   gm: 0.1,  amount: 1480,  rate: 14450, date: '15 Mar 2026', time: '15:30', status: 'success' },
  { id: 'SLL2402280900', type: 'sell', metal: 'Silver', gm: 10.0, amount: 2430,  rate: 243,   date: '28 Feb 2026', time: '09:00', status: 'success' },
  { id: 'TXN2402100800', type: 'buy',  metal: 'Gold',   gm: 0.5,  amount: 7200,  rate: 14100, date: '10 Feb 2026', time: '08:00', status: 'success' },
  { id: 'TXN2401151200', type: 'buy',  metal: 'Silver', gm: 28.0, amount: 7280,  rate: 260,   date: '15 Jan 2026', time: '12:00', status: 'success' },
  { id: 'TXN2312201430', type: 'buy',  metal: 'Gold',   gm: 0.1,  amount: 1390,  rate: 13900, date: '20 Dec 2025', time: '14:30', status: 'success' },
];

function downloadStatement() {
  const header = 'ID,Type,Metal,Grams,Amount,Rate,Date,Status\n';
  const rows = TX_DATA.map(t => `${t.id},${t.type},${t.metal},${t.gm},${t.amount},${t.rate},${t.date},${t.status}`).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'Gold_Statement.csv'; a.click();
  URL.revokeObjectURL(url);
}

export function TransactionsScreen() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'buy' | 'sell'>('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = TX_DATA.filter(t =>
    (filter === 'all' || t.type === filter) &&
    (search === '' || t.metal.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()))
  );

  const totalBought = TX_DATA.filter(t => t.type === 'buy').reduce((s, t) => s + t.amount, 0);
  const totalSold   = TX_DATA.filter(t => t.type === 'sell').reduce((s, t) => s + t.amount, 0);

  return (
    <MobileFrame>
      <Nav title="All Transactions" />
      <div style={{ padding: '14px 20px 100px' }}>

        {/* Summary */}
        <div style={{ display: 'flex', gap: 9, marginBottom: 14 }}>
          <div style={{ flex: 1, background: 'rgba(52,199,89,0.08)', borderRadius: 12, border: '1px solid rgba(52,199,89,0.2)', padding: '10px 13px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 4 }}>TOTAL BOUGHT</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.green }}>₹{totalBought.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: 10, color: C.dim }}>{TX_DATA.filter(t => t.type === 'buy').length} orders</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(255,59,48,0.07)', borderRadius: 12, border: '1px solid rgba(255,59,48,0.18)', padding: '10px 13px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 0.8, marginBottom: 4 }}>TOTAL SOLD</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.red }}>₹{totalSold.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: 10, color: C.dim }}>{TX_DATA.filter(t => t.type === 'sell').length} orders</div>
          </div>
        </div>

        {/* Search */}
        <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, height: 38, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, marginBottom: 12 }}>
          <Search size={14} color={C.dim} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by metal or ID…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: C.text, fontFamily: 'inherit' }} />
          {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><X size={14} color={C.dim} /></button>}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          {(['all', 'buy', 'sell'] as const).map(f => (
            <motion.button key={f} whileTap={{ scale: 0.92 }} onClick={() => setFilter(f)}
              style={{ padding: '6px 16px', borderRadius: 20, background: filter === f ? (f === 'sell' ? 'rgba(255,59,48,0.1)' : f === 'buy' ? 'rgba(52,199,89,0.1)' : 'rgba(201,168,76,0.1)') : C.elevated, border: `1px solid ${filter === f ? (f === 'sell' ? 'rgba(255,59,48,0.3)' : f === 'buy' ? 'rgba(52,199,89,0.3)' : 'rgba(201,168,76,0.3)') : C.border}`, cursor: 'pointer', fontSize: 12, fontWeight: 700, color: filter === f ? (f === 'sell' ? C.red : f === 'buy' ? C.green : C.gold) : C.dim }}>
              {f === 'all' ? `All (${TX_DATA.length})` : f === 'buy' ? `↓ Buy (${TX_DATA.filter(t=>t.type==='buy').length})` : `↑ Sell (${TX_DATA.filter(t=>t.type==='sell').length})`}
            </motion.button>
          ))}
        </div>

        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: C.dim, fontSize: 13 }}>No transactions found</div>
          )}
          {filtered.map(tx => (
            <motion.div key={tx.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div onClick={() => setExpanded(expanded === tx.id ? null : tx.id)} style={{ background: C.card, borderRadius: 13, border: `1px solid ${expanded === tx.id ? (tx.type === 'buy' ? 'rgba(52,199,89,0.3)' : 'rgba(255,59,48,0.3)') : C.border}`, padding: '12px 14px', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: tx.type === 'buy' ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                    {tx.metal === 'Gold' ? '🪙' : '🔘'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{tx.type === 'buy' ? 'Bought' : 'Sold'} {tx.metal}</span>
                      <div style={{ background: tx.type === 'buy' ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)', borderRadius: 4, padding: '1px 5px' }}>
                        <span style={{ fontSize: 9, fontWeight: 700, color: tx.type === 'buy' ? C.green : C.red }}>{tx.type === 'buy' ? '↓ BUY' : '↑ SELL'}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: C.muted }}>{tx.date} · {tx.time}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: tx.type === 'sell' ? C.green : C.text }}>{tx.type === 'buy' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}</div>
                    <div style={{ fontSize: 10, color: C.dim }}>{tx.gm}g</div>
                  </div>
                </div>
                <AnimatePresence>
                  {expanded === tx.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={EASE} style={{ overflow: 'hidden' }}>
                      <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
                      {[
                        ['Transaction ID', tx.id],
                        ['Rate', `₹${tx.rate.toLocaleString('en-IN')}/g`],
                        ['Quantity', `${tx.gm} gm`],
                        ['Status', '✓ Success'],
                      ].map(([l, v]) => (
                        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                          <span style={{ fontSize: 11, color: C.dim }}>{l}</span>
                          <span style={{ fontSize: 11, fontWeight: 600, color: l === 'Status' ? C.green : C.muted }}>{v}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 60%, transparent)`, padding: '10px 20px 22px' }}>
        <motion.button whileTap={{ scale: 0.97 }} onClick={downloadStatement} style={{ width: '100%', height: 46, borderRadius: 13, background: C.elevated, border: `1px solid ${C.border}`, color: C.muted, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Download size={15} color={C.muted} /> Download Statement (CSV)
        </motion.button>
      </div>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// 4. ACCOUNT INFO
// ─────────────────────────────────────────────────────────
export function AccountInfoScreen() {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [showAddBank, setShowAddBank] = useState(false);
  const [fields, setFields] = useState({ name: 'Meera Sharma', phone: '+91 98765 43210', email: 'meera.sharma@gmail.com', pan: 'ABCDE1234F', aadhaar: '•••• •••• 4521', address: '14B, Green Park, Noida, UP – 201301' });
  const [banks, setBanks] = useState([
    { id: 0, bank: 'HDFC Bank', acc: '••••4521', type: 'Savings', primary: true,  logo: '🏦' },
    { id: 1, bank: 'SBI',       acc: '••••8903', type: 'Savings', primary: false, logo: '🏛' },
  ]);
  const [newBank, setNewBank] = useState({ bank: '', acc: '', ifsc: '' });

  return (
    <MobileFrame>
      <Nav title="Account Info" right={
        <motion.button whileTap={{ scale: 0.88 }} onClick={() => setEditMode(e => !e)}
          style={{ width: 34, height: 34, borderRadius: 10, background: editMode ? 'rgba(201,168,76,0.15)' : C.elevated, border: `1px solid ${editMode ? 'rgba(201,168,76,0.35)' : C.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {editMode ? <Check size={15} color={C.gold} /> : <Edit2 size={15} color={C.muted} />}
        </motion.button>
      } />
      <div style={{ padding: '14px 20px 100px' }}>

        {/* KYC Status */}
        <div style={{ background: 'linear-gradient(135deg,#091408,#0C2010)', borderRadius: 14, border: '1px solid rgba(52,199,89,0.3)', padding: '12px 16px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: 'rgba(52,199,89,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={20} color={C.green} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>KYC Verified</div>
            <div style={{ fontSize: 11, color: C.muted }}>Full access · ₹2L daily limit · PAN linked</div>
          </div>
          <div style={{ background: C.green, borderRadius: 6, padding: '3px 9px' }}>
            <span style={{ fontSize: 9, fontWeight: 800, color: '#0A0A0B' }}>VERIFIED</span>
          </div>
        </div>

        {/* Personal Info */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>PERSONAL INFORMATION</div>
          <div style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
            {[
              { icon: <User size={14} color={C.gold} />,     key: 'name',    label: 'Full Name' },
              { icon: <Phone size={14} color={C.gold} />,    key: 'phone',   label: 'Mobile' },
              { icon: <Mail size={14} color={C.gold} />,     key: 'email',   label: 'Email' },
              { icon: <FileText size={14} color={C.gold} />, key: 'pan',     label: 'PAN' },
              { icon: <FileText size={14} color={C.gold} />, key: 'aadhaar', label: 'Aadhaar' },
              { icon: <MapPin size={14} color={C.gold} />,   key: 'address', label: 'Address' },
            ].map((row, i, arr) => (
              <div key={row.key}>
                <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(201,168,76,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{row.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10, color: C.dim, marginBottom: 2 }}>{row.label}</div>
                    {editMode && row.key !== 'pan' && row.key !== 'aadhaar' ? (
                      <input value={(fields as Record<string, string>)[row.key]} onChange={e => setFields(p => ({ ...p, [row.key]: e.target.value }))}
                        style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontWeight: 600, color: C.gold, fontFamily: 'inherit', width: '100%' }} />
                    ) : (
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{(fields as Record<string, string>)[row.key]}</div>
                    )}
                  </div>
                  {editMode && row.key !== 'pan' && row.key !== 'aadhaar' && <Edit2 size={13} color={C.gold} />}
                </div>
                {i < arr.length - 1 && <div style={{ height: 1, background: C.border, marginLeft: 54 }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Bank Accounts */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1 }}>BANK ACCOUNTS</div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setShowAddBank(b => !b)} style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 7, padding: '3px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              {showAddBank ? <X size={12} color={C.gold} /> : <Plus size={12} color={C.gold} />}
              <span style={{ fontSize: 11, fontWeight: 600, color: C.gold }}>{showAddBank ? 'Cancel' : 'Add'}</span>
            </motion.button>
          </div>

          <AnimatePresence>
            {showAddBank && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={EASE}
                style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, padding: 14, marginBottom: 10, overflow: 'hidden' }}>
                {[
                  { label: 'Bank Name', key: 'bank', placeholder: 'e.g. ICICI Bank' },
                  { label: 'Account Number', key: 'acc', placeholder: '••••••••1234' },
                  { label: 'IFSC Code', key: 'ifsc', placeholder: 'e.g. ICIC0001234' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 5 }}>{f.label}</div>
                    <input value={(newBank as Record<string, string>)[f.key]} onChange={e => setNewBank(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder}
                      style={{ width: '100%', background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 11px', fontSize: 13, color: C.text, fontFamily: 'inherit', boxSizing: 'border-box', outline: 'none' }} />
                  </div>
                ))}
                <button onClick={() => { if (newBank.bank && newBank.acc) { setBanks(prev => [...prev, { id: prev.length, bank: newBank.bank, acc: '••••' + newBank.acc.slice(-4), type: 'Savings', primary: false, logo: '🏦' }]); setNewBank({ bank: '', acc: '', ifsc: '' }); setShowAddBank(false); } }}
                  style={{ width: '100%', height: 38, borderRadius: 9, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  Add Bank Account
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {banks.map(b => (
            <div key={b.id} style={{ background: C.card, borderRadius: 12, border: `1px solid ${b.primary ? 'rgba(201,168,76,0.25)' : C.border}`, padding: '12px 13px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: C.elevated, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{b.logo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{b.bank}</span>
                  {b.primary && <div style={{ background: 'rgba(201,168,76,0.12)', borderRadius: 4, padding: '1px 6px' }}><span style={{ fontSize: 9, fontWeight: 700, color: C.gold }}>PRIMARY</span></div>}
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>{b.acc} · {b.type}</div>
              </div>
              {!b.primary && <button onClick={() => setBanks(prev => prev.map(x => ({ ...x, primary: x.id === b.id })))} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600, color: C.gold }}>Set Primary</button>}
              <CreditCard size={15} color={C.dim} />
            </div>
          ))}
        </div>

        {/* Nominee */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>NOMINEE</div>
          <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '12px 13px', display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ width: 38, height: 38, borderRadius: 19, background: 'rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={17} color={C.gold} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>Rajesh Sharma</div>
              <div style={{ fontSize: 11, color: C.muted }}>Father · 100% share · PAN linked</div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <Edit2 size={14} color={C.dim} />
            </motion.button>
          </div>
        </div>

        {/* Security */}
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>SECURITY</div>
          <div style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
            {[
              { label: 'MPIN', value: 'Enabled · 6-digit', action: 'Change' },
              { label: 'Face ID / Biometric', value: 'Enabled', action: 'Disable' },
              { label: 'Login OTP', value: 'Always required', action: 'Settings' },
            ].map((row, i, arr) => (
              <div key={row.label}>
                <div style={{ padding: '13px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(191,90,242,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Shield size={14} color='#BF5AF2' />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{row.label}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{row.value}</div>
                    </div>
                  </div>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: C.gold }}>{row.action}</button>
                </div>
                {i < arr.length - 1 && <div style={{ height: 1, background: C.border, marginLeft: 54 }} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// 5. PROFILE SCREEN
// ─────────────────────────────────────────────────────────
export function ProfileScreen() {
  const navigate = useNavigate();
  const [notif, setNotif] = useState(true);
  const [biometric, setBiometric] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyRef = () => {
    navigator.clipboard?.writeText('TIC-MEERA-2026');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const menuSections = [
    { title: 'PORTFOLIO', items: [
      { icon: <TrendingUp size={17} color={C.gold} />, label: 'Portfolio Details', sub: '₹2,45,819 · +5.3%', path: '/screen/portfolio', bg: 'rgba(201,168,76,0.1)', arrow: true },
      { icon: <FileText size={17} color={C.gold} />, label: 'Transactions', sub: `${TX_DATA.length} records`, path: '/screen/transactions', bg: 'rgba(201,168,76,0.1)', arrow: true },
      { icon: <Package size={17} color={C.gold} />, label: 'Physical Delivery', sub: 'Order coins & bars', path: '/screen/delivery', bg: 'rgba(201,168,76,0.1)', arrow: true },
    ]},
    { title: 'ACCOUNT', items: [
      { icon: <User size={17} color={C.blue} />, label: 'Account Info & KYC', sub: 'Verified ✓', path: '/screen/account', bg: 'rgba(10,132,255,0.1)', arrow: true },
      { icon: <CreditCard size={17} color={C.blue} />, label: 'Bank Accounts', sub: 'HDFC, SBI linked', path: '/screen/account', bg: 'rgba(10,132,255,0.1)', arrow: true },
      { icon: <Award size={17} color={C.blue} />, label: 'Jewellery Exchange', sub: 'Beta · 6 partner brands', path: '/screen/jewellery', bg: 'rgba(10,132,255,0.1)', arrow: true },
    ]},
    { title: 'PREFERENCES', items: [
      { icon: <Bell size={17} color={C.purple} />, label: 'Price Alerts & Notifications', sub: notif ? 'Enabled' : 'Disabled', path: '', bg: 'rgba(191,90,242,0.1)', toggle: 'notif' },
      { icon: <Shield size={17} color={C.purple} />, label: 'Biometric Login', sub: biometric ? 'Face ID active' : 'Disabled', path: '', bg: 'rgba(191,90,242,0.1)', toggle: 'bio' },
      { icon: <Shield size={17} color={C.purple} />, label: 'Security & MPIN', sub: '6-digit MPIN enabled', path: '/screen/account', bg: 'rgba(191,90,242,0.1)', arrow: true },
    ]},
    { title: 'MORE', items: [
      { icon: <HelpCircle size={17} color={C.muted} />, label: 'Help & Support', sub: 'Chat · Call · FAQs', path: '', bg: C.elevated, arrow: true },
      { icon: <FileText size={17} color={C.muted} />, label: 'Terms & Privacy Policy', sub: '', path: '', bg: C.elevated, arrow: true },
      { icon: <LogOut size={17} color={C.red} />, label: 'Logout', sub: '', path: '/screen/main', bg: 'rgba(255,59,48,0.08)', arrow: false },
    ]},
  ];

  return (
    <MobileFrame>
      <Nav title="My Profile" backTo="/screen/main" />
      <div style={{ padding: '14px 20px 100px' }}>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg,#141416,#1A1610)', borderRadius: 20, border: `1px solid ${C.border}`, padding: 18, marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.gold},${C.goldLight},${C.gold},transparent)` }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 60, height: 60, borderRadius: 30, background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#0A0A0B' }}>M</span>
              </div>
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, borderRadius: 8, background: C.green, border: '2px solid #141416', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={8} color="#0A0A0B" strokeWidth={3} />
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: C.text, marginBottom: 2 }}>Meera Sharma</div>
              <div style={{ fontSize: 11, color: C.muted }}>meera.sharma@gmail.com</div>
              <div style={{ fontSize: 11, color: C.muted }}>+91 98765 43210</div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate('/screen/account')} style={{ width: 32, height: 32, borderRadius: 10, background: C.elevated, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Edit2 size={14} color={C.muted} />
            </motion.button>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {[['Portfolio', '₹2.45L'], ['Invested', '₹2.33L'], ['Returns', '+5.3%'], ['XIRR', '14.2%']].map(([l, v], i) => (
              <div key={l} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                <div style={{ fontSize: 8, color: C.dim, marginBottom: 2 }}>{l}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: i >= 2 ? C.green : C.text }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Card */}
        <div style={{ background: 'linear-gradient(135deg,#18080A,#260A14)', borderRadius: 14, border: '1px solid rgba(255,107,157,0.3)', padding: '13px 15px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Gift size={22} color='#FF6B9D' />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 3 }}>Refer friends, earn gold</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, color: C.muted, fontFamily: 'monospace', letterSpacing: 1 }}>TIC-MEERA-2026</span>
              <motion.button whileTap={{ scale: 0.88 }} onClick={copyRef} style={{ background: 'rgba(255,107,157,0.12)', border: 'none', borderRadius: 5, padding: '2px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}>
                <Copy size={10} color='#FF6B9D' />
                <span style={{ fontSize: 10, fontWeight: 600, color: '#FF6B9D' }}>{copied ? 'Copied!' : 'Copy'}</span>
              </motion.button>
            </div>
          </div>
          <div style={{ background: '#FF6B9D', borderRadius: 7, padding: '4px 9px' }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>+₹500</span>
          </div>
        </div>

        {/* Menu */}
        {menuSections.map(section => (
          <div key={section.title} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 8 }}>{section.title}</div>
            <div style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
              {section.items.map((item, i, arr) => (
                <div key={item.label}>
                  <motion.button
                    whileTap={{ scale: 0.98, background: 'rgba(255,255,255,0.02)' }}
                    onClick={() => {
                      if ((item as { toggle?: string }).toggle === 'notif') { setNotif(n => !n); return; }
                      if ((item as { toggle?: string }).toggle === 'bio') { setBiometric(b => !b); return; }
                      if (item.path) navigate(item.path);
                    }}
                    style={{ width: '100%', background: 'none', border: 'none', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', textAlign: 'left' }}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: item.label === 'Logout' ? C.red : C.text }}>{item.label}</div>
                      {item.sub && <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{item.sub}</div>}
                    </div>
                    {(item as { toggle?: string }).toggle ? (
                      <motion.div
                        animate={{ background: ((item as { toggle?: string }).toggle === 'notif' ? notif : biometric) ? C.green : C.elevated }}
                        transition={{ duration: 0.2 }}
                        style={{ width: 42, height: 24, borderRadius: 12, position: 'relative', flexShrink: 0 }}
                      >
                        <motion.div
                          animate={{ left: ((item as { toggle?: string }).toggle === 'notif' ? notif : biometric) ? 20 : 2 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          style={{ position: 'absolute', top: 2, width: 20, height: 20, borderRadius: 10, background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
                        />
                      </motion.div>
                    ) : item.arrow ? (
                      <ChevronRight size={15} color={C.dim} />
                    ) : null}
                  </motion.button>
                  {i < arr.length - 1 && <div style={{ height: 1, background: C.border, marginLeft: 59 }} />}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ textAlign: 'center', paddingTop: 4 }}>
          <div style={{ fontSize: 11, color: C.dim }}>Ticgetz v2.4.1 · Powered by Augmont</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 3 }}>
            <Award size={10} color={C.gold} />
            <span style={{ fontSize: 10, color: C.dim }}>SEBI Registered · PMLA Compliant · BIS Certified</span>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// 6. JEWELLERY EXCHANGE
// ─────────────────────────────────────────────────────────
const JEWELLERY = [
  { id: 1,  name: 'Classic Gold Bangle',      brand: 'Tanishq',          weight: '8g',    making: '₹2,800', total: 128550, cat: 'Bangles',   emoji: '💛', rating: 4.8, reviews: 1203, tag: 'TRENDING' },
  { id: 2,  name: 'Diamond Pendant Set',       brand: 'Malabar Gold',     weight: '3g',    making: '₹1,200', total: 48432,  cat: 'Necklaces', emoji: '✨', rating: 4.9, reviews: 876,  tag: 'TOP PICK' },
  { id: 3,  name: 'Gold Chain 22K',            brand: 'Kalyan Jewellers', weight: '10g',   making: '₹3,500', total: 160988, cat: 'Chains',    emoji: '🔗', rating: 4.7, reviews: 654,  tag: null },
  { id: 4,  name: 'Kundan Earrings',           brand: 'PC Jeweller',      weight: '4g',    making: '₹1,600', total: 64577,  cat: 'Earrings',  emoji: '💎', rating: 4.6, reviews: 432,  tag: 'NEW' },
  { id: 5,  name: 'Solitaire Gold Ring',       brand: 'Titan Fastrack',   weight: '3.5g',  making: '₹2,100', total: 56505,  cat: 'Rings',     emoji: '💍', rating: 4.8, reviews: 321,  tag: null },
  { id: 6,  name: 'Antique Necklace Set',      brand: 'Bhima Gold',       weight: '15g',   making: '₹4,500', total: 241183, cat: 'Necklaces', emoji: '📿', rating: 4.9, reviews: 213,  tag: 'PREMIUM' },
  { id: 7,  name: 'Temple Jewellery Choker',   brand: 'Tanishq',          weight: '12g',   making: '₹3,800', total: 192946, cat: 'Necklaces', emoji: '🏺', rating: 4.7, reviews: 189,  tag: null },
  { id: 8,  name: '22K Gold Stud Earrings',    brand: 'Malabar Gold',     weight: '2g',    making: '₹900',   total: 32389,  cat: 'Earrings',  emoji: '🌟', rating: 4.6, reviews: 567,  tag: 'POPULAR' },
  { id: 9,  name: 'Gold–Silver Gift Set',      brand: 'Augmont',          weight: '1g+10g',making: '₹0',     total: 18407,  cat: 'Gift Sets', emoji: '🎁', rating: 4.9, reviews: 2301, tag: '🎁 GIFT' },
  { id: 10, name: 'Bridal Choker Set',         brand: 'Kalyan Jewellers', weight: '20g',   making: '₹6,000', total: 321878, cat: 'Necklaces', emoji: '👑', rating: 4.8, reviews: 98,   tag: 'BRIDAL' },
];

const BRANDS = ['All', 'Tanishq', 'Malabar Gold', 'Kalyan Jewellers', 'PC Jeweller', 'Augmont', 'Bhima Gold'];
const CATS   = ['All', 'Bangles', 'Necklaces', 'Chains', 'Earrings', 'Rings', 'Gift Sets'];

export function JewelleryScreen() {
  const navigate = useNavigate();
  const [brand, setBrand] = useState('All');
  const [cat, setCat] = useState('All');
  const [confirmItem, setConfirmItem] = useState<typeof JEWELLERY[0] | null>(null);
  const goldRate = 15743.86;
  const userGoldGm = 2.48;
  const goldValue = Math.round(userGoldGm * goldRate);

  const filtered = JEWELLERY.filter(j => (brand === 'All' || j.brand === brand) && (cat === 'All' || j.cat === cat));

  if (confirmItem) {
    const goldNeeded = (confirmItem.total / goldRate).toFixed(4);
    return (
      <MobileFrame>
        <Nav title="Confirm Exchange" right={<button onClick={() => setConfirmItem(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} color={C.muted} /></button>} />
        <div style={{ padding: '24px 20px' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{confirmItem.emoji}</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: C.text, marginBottom: 4 }}>{confirmItem.name}</div>
            <div style={{ fontSize: 12, color: C.muted }}>{confirmItem.brand} · {confirmItem.weight}</div>
          </div>
          {[
            ['Jewellery Value', `₹${confirmItem.total.toLocaleString('en-IN')}`],
            ['Making Charges', confirmItem.making],
            ['Gold to Deduct', `${goldNeeded} gm`],
            ['Your Available', `${userGoldGm} gm`],
            ['Delivery', 'Free · 7–10 days'],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 12, color: C.muted }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 24 }}>
            <motion.button whileTap={{ scale: 0.97 }} whileHover={{ boxShadow: '0 6px 20px rgba(201,168,76,0.3)' }} onClick={() => { setConfirmItem(null); navigate('/screen/delivery'); }}
              style={{ width: '100%', height: 52, borderRadius: 14, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginBottom: 10 }}>
              Confirm Exchange →
            </motion.button>
            <button onClick={() => setConfirmItem(null)} style={{ width: '100%', background: 'none', border: 'none', fontSize: 13, color: C.muted, cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  return (
    <MobileFrame>
      <Nav title="Jewellery Exchange" right={<div style={{ background: 'rgba(191,90,242,0.12)', border: '1px solid rgba(191,90,242,0.3)', borderRadius: 6, padding: '2px 8px' }}><span style={{ fontSize: 9, fontWeight: 700, color: '#BF5AF2' }}>BETA</span></div>} />
      <div style={{ padding: '14px 20px 100px' }}>

        {/* Exchange Value Card */}
        <div style={{ background: 'linear-gradient(135deg,#141416,#1A1610)', borderRadius: 16, border: `1px solid rgba(201,168,76,0.25)`, padding: '15px 17px', marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.gold},transparent)` }} />
          <div style={{ fontSize: 9, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 6 }}>YOUR EXCHANGE VALUE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.gold }}>₹{goldValue.toLocaleString('en-IN')}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{userGoldGm}g Gold @ ₹{goldRate.toLocaleString('en-IN')}/g</div>
            </div>
            <div style={{ background: C.green, borderRadius: 7, padding: '4px 10px' }}><span style={{ fontSize: 10, fontWeight: 800, color: '#0A0A0B' }}>ELIGIBLE</span></div>
          </div>
        </div>

        {/* How it works */}
        <div style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, padding: '13px 15px', marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 10 }}>How Exchange Works</div>
          <div style={{ display: 'flex', gap: 0 }}>
            {[{ icon: '💎', label: 'Choose jewellery' }, { icon: '🪙', label: 'Gold deducted' }, { icon: '🚚', label: 'Delivered home' }].map((s, i) => (
              <div key={s.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, position: 'relative' }}>
                {i < 2 && <div style={{ position: 'absolute', top: 13, left: '60%', right: '-10%', height: 1, background: C.border }} />}
                <div style={{ width: 28, height: 28, borderRadius: 14, background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{s.icon}</div>
                <span style={{ fontSize: 9, fontWeight: 600, color: C.muted, textAlign: 'center', lineHeight: 1.3 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Brand filter */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 8 }}>
          {BRANDS.map(b => (
            <motion.button key={b} whileTap={{ scale: 0.92 }} onClick={() => setBrand(b)}
              style={{ flexShrink: 0, padding: '5px 12px', borderRadius: 20, background: brand === b ? 'rgba(201,168,76,0.12)' : C.elevated, border: `1px solid ${brand === b ? 'rgba(201,168,76,0.35)' : C.border}`, cursor: 'pointer', fontSize: 11, fontWeight: 600, color: brand === b ? C.gold : C.dim, whiteSpace: 'nowrap' }}>
              {b}
            </motion.button>
          ))}
        </div>

        {/* Cat filter */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 14 }}>
          {CATS.map(c => (
            <motion.button key={c} whileTap={{ scale: 0.92 }} onClick={() => setCat(c)}
              style={{ flexShrink: 0, padding: '4px 11px', borderRadius: 20, background: cat === c ? C.elevated : 'transparent', border: `1px solid ${cat === c ? C.border : 'transparent'}`, cursor: 'pointer', fontSize: 11, fontWeight: cat === c ? 600 : 500, color: cat === c ? C.text : C.dim, whiteSpace: 'nowrap' }}>
              {c}
            </motion.button>
          ))}
        </div>

        {/* Count */}
        <div style={{ fontSize: 11, color: C.dim, marginBottom: 10 }}>{filtered.length} products found</div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
          {filtered.map(j => {
            const canAfford = goldValue >= j.total;
            return (
              <div key={j.id} style={{ background: C.card, borderRadius: 13, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                <div style={{ height: 95, background: 'linear-gradient(135deg,#1A1208,#2A1F0A)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.1) 0%, transparent 70%)' }} />
                  <span style={{ fontSize: 38 }}>{j.emoji}</span>
                  {j.tag && <div style={{ position: 'absolute', top: 6, left: 6, background: C.gold, borderRadius: 4, padding: '2px 5px' }}><span style={{ fontSize: 7, fontWeight: 800, color: '#0A0A0B' }}>{j.tag}</span></div>}
                </div>
                <div style={{ padding: '10px 10px 11px' }}>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 2 }}>{j.brand}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.text, lineHeight: 1.3, marginBottom: 4 }}>{j.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 5 }}>
                    <Star size={9} color={C.gold} fill={C.gold} />
                    <span style={{ fontSize: 10, fontWeight: 600, color: C.gold }}>{j.rating}</span>
                    <span style={{ fontSize: 9, color: C.dim }}>({j.reviews})</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.gold, marginBottom: 1 }}>₹{j.total.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 8 }}>Making: {j.making} · {j.weight}</div>
                  <motion.button
                    whileTap={canAfford ? { scale: 0.94 } : {}}
                    onClick={() => canAfford && setConfirmItem(j)}
                    style={{ width: '100%', height: 31, borderRadius: 8, border: `1px solid ${canAfford ? 'rgba(201,168,76,0.3)' : C.border}`, background: canAfford ? 'rgba(201,168,76,0.1)' : C.elevated, color: canAfford ? C.gold : C.dim, fontSize: 10, fontWeight: 700, cursor: canAfford ? 'pointer' : 'not-allowed' }}
                  >
                    {canAfford ? 'Exchange →' : 'Insufficient gold'}
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MobileFrame>
  );
}
