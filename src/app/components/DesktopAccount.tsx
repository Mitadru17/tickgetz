/**
 * Desktop: Account Info, Profile
 */
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight, User, Shield, Bell, CreditCard, FileText, HelpCircle, LogOut, Phone, Mail, MapPin, Edit2, Check, Plus, X, TrendingUp, Package, History, Gift, Copy, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30', blue: '#0A84FF', purple: '#BF5AF2',
};
const EASE = { duration: 0.32, ease: [0.22, 1, 0.36, 1] } as const;

function BackHeader({ title, to, right }: { title: string; to: string; right?: React.ReactNode }) {
  const nav = useNavigate();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => nav(to)} style={{ width: 36, height: 36, borderRadius: 10, background: C.card, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <ChevronLeft size={18} color={C.text} />
      </motion.button>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0, flex: 1 }}>{title}</h1>
      {right}
    </div>
  );
}

// ─── ACCOUNT INFO ──────────────────────────────────────────────
export function DesktopAccount() {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [showAddBank, setShowAddBank] = useState(false);
  const [fields, setFields] = useState({ name:'Meera Sharma', phone:'+91 98765 43210', email:'meera.sharma@gmail.com', pan:'ABCDE1234F', aadhaar:'•••• •••• 4521', address:'14B, Green Park Colony, Noida, UP – 201301' });
  const [banks, setBanks] = useState([
    { id:0, bank:'HDFC Bank', acc:'••••4521', type:'Savings', primary:true,  logo:'🏦' },
    { id:1, bank:'SBI',       acc:'••••8903', type:'Savings', primary:false, logo:'🏛' },
  ]);
  const [newBank, setNewBank] = useState({ bank:'', acc:'', ifsc:'' });

  return (
    <div style={{ padding: '24px 28px', maxWidth: 1300, margin: '0 auto' }}>
      <BackHeader title="Account Info" to="/d/gold" right={
        <motion.button whileTap={{ scale: 0.88 }} onClick={() => setEditMode(e => !e)}
          style={{ display: 'flex', alignItems: 'center', gap: 7, background: editMode ? 'rgba(201,168,76,0.1)' : C.card, border: `1px solid ${editMode ? 'rgba(201,168,76,0.35)' : C.border}`, borderRadius: 10, padding: '8px 14px', cursor: 'pointer' }}>
          {editMode ? <Check size={15} color={C.gold} /> : <Edit2 size={15} color={C.muted} />}
          <span style={{ fontSize: 13, fontWeight: 600, color: editMode ? C.gold : C.muted }}>{editMode ? 'Save Changes' : 'Edit Info'}</span>
        </motion.button>
      } />

      {/* KYC banner */}
      <div style={{ background: 'linear-gradient(135deg,#091408,#0C2010)', borderRadius: 14, border: '1px solid rgba(52,199,89,0.3)', padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: 'rgba(52,199,89,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield size={22} color={C.green} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 3 }}>KYC Fully Verified</div>
          <div style={{ fontSize: 12, color: C.muted }}>Full access enabled · ₹2L daily limit · PAN & Aadhaar linked · PMLA compliant</div>
        </div>
        <div style={{ background: C.green, borderRadius: 7, padding: '4px 12px' }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: '#0A0A0B' }}>VERIFIED</span>
        </div>
      </div>

      {/* 3-column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>

        {/* Personal Info */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 16 }}>PERSONAL INFORMATION</div>
          {[
            { icon: <User size={14} color={C.gold} />,     key: 'name',    label: 'Full Name' },
            { icon: <Phone size={14} color={C.gold} />,    key: 'phone',   label: 'Mobile' },
            { icon: <Mail size={14} color={C.gold} />,     key: 'email',   label: 'Email' },
            { icon: <FileText size={14} color={C.gold} />, key: 'pan',     label: 'PAN' },
            { icon: <FileText size={14} color={C.gold} />, key: 'aadhaar', label: 'Aadhaar' },
            { icon: <MapPin size={14} color={C.gold} />,   key: 'address', label: 'Address' },
          ].map((row, i, arr) => (
            <div key={row.key}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0' }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(201,168,76,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{row.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 2 }}>{row.label}</div>
                  {editMode && row.key !== 'pan' && row.key !== 'aadhaar' ? (
                    <input value={(fields as Record<string, string>)[row.key]} onChange={e => setFields(p => ({ ...p, [row.key]: e.target.value }))} style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontWeight: 600, color: C.gold, fontFamily: 'inherit', width: '100%' }} />
                  ) : (
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{(fields as Record<string, string>)[row.key]}</div>
                  )}
                </div>
                {editMode && row.key !== 'pan' && row.key !== 'aadhaar' && <Edit2 size={12} color={C.gold} />}
              </div>
              {i < arr.length - 1 && <div style={{ height: 1, background: C.border }} />}
            </div>
          ))}
        </div>

        {/* Bank Accounts */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1 }}>BANK ACCOUNTS</div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setShowAddBank(b => !b)} style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 7, padding: '3px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              {showAddBank ? <X size={11} color={C.gold} /> : <Plus size={11} color={C.gold} />}
              <span style={{ fontSize: 11, fontWeight: 600, color: C.gold }}>{showAddBank ? 'Cancel' : 'Add Bank'}</span>
            </motion.button>
          </div>

          <AnimatePresence>
            {showAddBank && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={EASE} style={{ overflow: 'hidden', marginBottom: 14 }}>
                <div style={{ background: C.elevated, borderRadius: 11, border: `1px solid ${C.border}`, padding: 14 }}>
                  {[{ k: 'bank', l: 'Bank Name', pl: 'e.g. ICICI Bank' }, { k: 'acc', l: 'Account Number', pl: '••••1234' }, { k: 'ifsc', l: 'IFSC Code', pl: 'ICIC0001234' }].map(f => (
                    <div key={f.k} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>{f.l}</div>
                      <input value={(newBank as Record<string, string>)[f.k]} onChange={e => setNewBank(p => ({ ...p, [f.k]: e.target.value }))} placeholder={f.pl} style={{ width: '100%', background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 10px', fontSize: 12, color: C.text, fontFamily: 'inherit', boxSizing: 'border-box', outline: 'none' }} />
                    </div>
                  ))}
                  <button onClick={() => { if (newBank.bank && newBank.acc) { setBanks(p => [...p, { id: p.length, bank: newBank.bank, acc: '••••' + newBank.acc.slice(-4), type: 'Savings', primary: false, logo: '🏦' }]); setNewBank({ bank: '', acc: '', ifsc: '' }); setShowAddBank(false); } }} style={{ width: '100%', height: 36, borderRadius: 8, border: 'none', background: C.gold, color: '#0A0A0B', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                    Add Account
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {banks.map(b => (
            <div key={b.id} style={{ background: C.elevated, borderRadius: 11, border: `1px solid ${b.primary ? 'rgba(201,168,76,0.25)' : C.border}`, padding: '12px 14px', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{b.logo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{b.bank}</span>
                  {b.primary && <div style={{ background: 'rgba(201,168,76,0.12)', borderRadius: 4, padding: '1px 5px' }}><span style={{ fontSize: 8, fontWeight: 700, color: C.gold }}>PRIMARY</span></div>}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>{b.acc} · {b.type}</div>
              </div>
              {!b.primary && <button onClick={() => setBanks(p => p.map(x => ({ ...x, primary: x.id === b.id })))} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600, color: C.gold }}>Set Primary</button>}
              <CreditCard size={14} color={C.dim} />
            </div>
          ))}
        </div>

        {/* Nominee + Security */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Nominee */}
          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 14 }}>NOMINEE</div>
            <div style={{ background: C.elevated, borderRadius: 11, border: `1px solid ${C.border}`, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={16} color={C.gold} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 2 }}>Rajesh Sharma</div>
                <div style={{ fontSize: 11, color: C.muted }}>Father · 100% share · PAN linked</div>
              </div>
              <motion.button whileTap={{ scale: 0.9 }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <Edit2 size={13} color={C.dim} />
              </motion.button>
            </div>
          </div>

          {/* Security */}
          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: 22, flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 14 }}>SECURITY</div>
            {[
              { label: 'MPIN', value: 'Enabled · 6-digit', action: 'Change' },
              { label: 'Face ID / Biometric', value: 'Enabled', action: 'Disable' },
              { label: 'Login OTP', value: 'Always required', action: 'Settings' },
              { label: 'Session Timeout', value: '30 minutes', action: 'Change' },
            ].map((row, i, arr) => (
              <div key={row.label}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(191,90,242,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Shield size={13} color={C.purple} />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{row.label}</div>
                      <div style={{ fontSize: 10, color: C.muted }}>{row.value}</div>
                    </div>
                  </div>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600, color: C.gold }}>{row.action}</button>
                </div>
                {i < arr.length - 1 && <div style={{ height: 1, background: C.border }} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────────
const TX_COUNT = 12;

export function DesktopProfile() {
  const navigate = useNavigate();
  const [notif, setNotif] = useState(true);
  const [biometric, setBiometric] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyRef = () => { navigator.clipboard?.writeText('TIC-MEERA-2026'); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const menuSections = [
    { title: 'PORTFOLIO', items: [
      { icon: <TrendingUp size={16} color={C.gold} />, label: 'Portfolio Details', sub: '₹2,45,819 · +5.3%', path: '/d/portfolio', bg: 'rgba(201,168,76,0.1)' },
      { icon: <FileText size={16} color={C.gold} />,  label: 'Transactions',       sub: `${TX_COUNT} records`, path: '/d/transactions', bg: 'rgba(201,168,76,0.1)' },
      { icon: <Package size={16} color={C.gold} />,   label: 'Physical Delivery',  sub: 'Order coins & bars', path: '/d/delivery', bg: 'rgba(201,168,76,0.1)' },
    ]},
    { title: 'ACCOUNT', items: [
      { icon: <User size={16} color={C.blue} />,      label: 'Account Info & KYC', sub: 'Verified ✓', path: '/d/account', bg: 'rgba(10,132,255,0.1)' },
      { icon: <CreditCard size={16} color={C.blue} />,label: 'Bank Accounts',      sub: 'HDFC, SBI linked', path: '/d/account', bg: 'rgba(10,132,255,0.1)' },
    ]},
    { title: 'PREFERENCES', items: [
      { icon: <Bell size={16} color={C.purple} />,    label: 'Price Alerts',       sub: notif ? 'Enabled' : 'Disabled', path: '', bg: 'rgba(191,90,242,0.1)', toggle: 'notif' },
      { icon: <Shield size={16} color={C.purple} />,  label: 'Biometric Login',    sub: biometric ? 'Face ID active' : 'Off', path: '', bg: 'rgba(191,90,242,0.1)', toggle: 'bio' },
      { icon: <Shield size={16} color={C.purple} />,  label: 'Security & MPIN',    sub: '6-digit MPIN enabled', path: '/d/account', bg: 'rgba(191,90,242,0.1)' },
    ]},
    { title: 'MORE', items: [
      { icon: <HelpCircle size={16} color={C.muted} />,label: 'Help & Support',    sub: 'Chat · Call · FAQs', path: '', bg: C.elevated },
      { icon: <FileText size={16} color={C.muted} />, label: 'Terms & Privacy',    sub: '', path: '', bg: C.elevated },
      { icon: <LogOut size={16} color={C.red} />,     label: 'Logout',             sub: '', path: '/screen/main', bg: 'rgba(255,59,48,0.08)' },
    ]},
  ];

  return (
    <div style={{ padding: '24px 28px', maxWidth: 1300, margin: '0 auto' }}>
      <BackHeader title="My Profile" to="/d/gold" />

      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 24 }}>

        {/* ── Left: Hero + Referral ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Profile Hero */}
          <div style={{ background: 'linear-gradient(135deg,#141416,#1A1610)', borderRadius: 20, border: `1px solid ${C.border}`, padding: 24, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${C.gold},${C.goldLight},${C.gold},transparent)` }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 20 }}>
              <div style={{ position: 'relative', marginBottom: 14 }}>
                <div style={{ width: 72, height: 72, borderRadius: 36, background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 28, fontWeight: 800, color: '#0A0A0B' }}>M</span>
                </div>
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 18, height: 18, borderRadius: 9, background: C.green, border: '2px solid #141416', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={10} color="#0A0A0B" strokeWidth={3} />
                </div>
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.text, marginBottom: 4 }}>Meera Sharma</div>
              <div style={{ fontSize: 12, color: C.muted }}>meera.sharma@gmail.com</div>
              <div style={{ fontSize: 12, color: C.muted }}>+91 98765 43210</div>
            </div>
            <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/d/account')} style={{ width: '100%', height: 36, borderRadius: 10, border: `1px solid ${C.border}`, background: C.elevated, color: C.muted, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 16 }}>
              <Edit2 size={13} color={C.muted} /> Edit Profile
            </motion.button>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
              {[['Portfolio', '₹2.45L'], ['Invested', '₹2.33L'], ['Returns', '+5.3%'], ['XIRR', '14.2%']].map(([l, v]) => (
                <div key={l} style={{ background: C.elevated, borderRadius: 9, padding: '10px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: C.dim, marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: l === 'Returns' || l === 'XIRR' ? C.green : C.text }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Referral */}
          <div style={{ background: 'linear-gradient(135deg,#18080A,#260A14)', borderRadius: 14, border: '1px solid rgba(255,107,157,0.3)', padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Gift size={20} color='#FF6B9D' />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>Refer & Earn Gold</div>
                <div style={{ fontSize: 11, color: C.muted }}>₹500 gold per successful referral</div>
              </div>
              <div style={{ marginLeft: 'auto', background: '#FF6B9D', borderRadius: 7, padding: '3px 9px' }}>
                <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>+₹500</span>
              </div>
            </div>
            <div style={{ background: 'rgba(255,107,157,0.06)', borderRadius: 9, border: '1px solid rgba(255,107,157,0.15)', padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: C.muted, fontFamily: 'monospace', letterSpacing: 1, flex: 1 }}>TIC-MEERA-2026</span>
              <motion.button whileTap={{ scale: 0.88 }} onClick={copyRef} style={{ background: 'rgba(255,107,157,0.12)', border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Copy size={11} color='#FF6B9D' />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#FF6B9D' }}>{copied ? 'Copied!' : 'Copy'}</span>
              </motion.button>
            </div>
          </div>

          {/* Badge */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Award size={20} color={C.gold} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Gold Investor · Level 2</div>
              <div style={{ fontSize: 11, color: C.muted }}>SEBI Registered · PMLA Compliant · BIS Certified</div>
            </div>
          </div>
        </div>

        {/* ── Right: Menu sections ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {menuSections.map(section => (
            <div key={section.title} style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '6px 0', overflow: 'hidden' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.dim, letterSpacing: 1, padding: '12px 20px 8px' }}>{section.title}</div>
              {section.items.map((item, i, arr) => (
                <div key={item.label}>
                  <motion.button
                    whileHover={{ background: 'rgba(255,255,255,0.02)' }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => {
                      if ((item as { toggle?: string }).toggle === 'notif') { setNotif(n => !n); return; }
                      if ((item as { toggle?: string }).toggle === 'bio') { setBiometric(b => !b); return; }
                      if (item.path) navigate(item.path);
                    }}
                    style={{ width: '100%', padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 12, background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: item.label === 'Logout' ? C.red : C.text }}>{item.label}</div>
                      {item.sub && <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{item.sub}</div>}
                    </div>
                    {(item as { toggle?: string }).toggle ? (
                      <motion.div
                        animate={{ background: ((item as { toggle?: string }).toggle === 'notif' ? notif : biometric) ? C.green : C.elevated }}
                        style={{ width: 44, height: 24, borderRadius: 12, position: 'relative', flexShrink: 0, border: `1px solid ${C.border}` }}
                      >
                        <motion.div
                          animate={{ left: ((item as { toggle?: string }).toggle === 'notif' ? notif : biometric) ? 22 : 2 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          style={{ position: 'absolute', top: 2, width: 18, height: 18, borderRadius: 9, background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
                        />
                      </motion.div>
                    ) : (
                      <ChevronRight size={15} color={C.dim} />
                    )}
                  </motion.button>
                  {i < arr.length - 1 && <div style={{ height: 1, background: C.border, marginLeft: 66 }} />}
                </div>
              ))}
            </div>
          ))}

          <div style={{ textAlign: 'center', padding: '8px 0' }}>
            <div style={{ fontSize: 12, color: C.dim }}>Ticgetz v2.4.1 · Powered by Augmont Gold For All</div>
          </div>
        </div>
      </div>
    </div>
  );
}
