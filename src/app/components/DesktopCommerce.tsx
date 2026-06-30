/**
 * Desktop: Products, Jewellery, Delivery
 */
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Search, SlidersHorizontal, Star, ShoppingCart, Heart, Check, MapPin, Truck, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30', purple: '#BF5AF2',
};
const EASE = { duration: 0.32, ease: [0.22, 1, 0.36, 1] } as const;
const SPRING = { type: 'spring', stiffness: 380, damping: 28 } as const;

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

// ─── PRODUCTS ────────────────────────────────────────────────
const ALL_PRODUCTS = [
  { id:1,  name:'Augmont 1g Gold Coin',     sub:'24K 999 · BIS Certified',  price:15744,  mrp:16200,  wt:'1g',    metal:'GOLD',   purity:'24K', emoji:'🪙', rating:4.8,reviews:2341,badge:'BESTSELLER',badgeBg:C.gold,        inStock:true, cat:'Gold Coins'  },
  { id:2,  name:'Augmont 2g Gold Coin',     sub:'24K 999 · BIS Certified',  price:31488,  mrp:32400,  wt:'2g',    metal:'GOLD',   purity:'24K', emoji:'🪙', rating:4.7,reviews:1832,badge:null,         badgeBg:'',            inStock:true, cat:'Gold Coins'  },
  { id:3,  name:'Augmont 5g Gold Coin',     sub:'24K 999 · BIS Certified',  price:78719,  mrp:81000,  wt:'5g',    metal:'GOLD',   purity:'24K', emoji:'🪙', rating:4.9,reviews:4102,badge:'TOP RATED',   badgeBg:'#9B7FD4',     inStock:true, cat:'Gold Coins'  },
  { id:4,  name:'Augmont 10g Gold Bar',     sub:'24K 999.9 · LBMA Certified',price:157439, mrp:162000, wt:'10g',   metal:'GOLD',   purity:'24K', emoji:'🔶', rating:4.8,reviews:987, badge:'PREMIUM',    badgeBg:'#D4AF37',     inStock:true, cat:'Gold Bars'   },
  { id:5,  name:'Augmont 20g Gold Bar',     sub:'24K 999.9 · LBMA Certified',price:314878, mrp:324000, wt:'20g',   metal:'GOLD',   purity:'24K', emoji:'🏅', rating:4.9,reviews:541, badge:'PREMIUM',    badgeBg:'#D4AF37',     inStock:true, cat:'Gold Bars'   },
  { id:6,  name:'Augmont 50g Gold Bar',     sub:'24K 999.9 · LBMA Certified',price:787195, mrp:810000, wt:'50g',   metal:'GOLD',   purity:'24K', emoji:'🏅', rating:4.9,reviews:213, badge:null,         badgeBg:'',            inStock:false,cat:'Gold Bars'   },
  { id:7,  name:'Augmont 10g Silver Coin',  sub:'999 Fine · BIS Certified', price:2663,   mrp:2900,   wt:'10g',   metal:'SILVER', purity:'999', emoji:'🔘', rating:4.6,reviews:1203,badge:'POPULAR',    badgeBg:C.green,       inStock:true, cat:'Silver Coins'},
  { id:8,  name:'Augmont 100g Silver Bar',  sub:'999 Fine · BIS Certified', price:26627,  mrp:27500,  wt:'100g',  metal:'SILVER', purity:'999', emoji:'🔘', rating:4.7,reviews:876, badge:null,         badgeBg:'',            inStock:true, cat:'Silver Bars' },
  { id:9,  name:'Gold & Silver Gift Set',   sub:'1g Gold + 10g Silver',     price:18407,  mrp:20000,  wt:'Combo', metal:'COMBO',  purity:'24K+999',emoji:'🎁',rating:4.9,reviews:3201,badge:'🎁 GIFT',  badgeBg:'#FF6B9D',     inStock:true, cat:'Gift Sets'   },
  { id:10, name:'Augmont 500g Silver Bar',  sub:'999 Fine · LBMA Certified',price:133135, mrp:137000, wt:'500g',  metal:'SILVER', purity:'999', emoji:'🔘', rating:4.8,reviews:312, badge:null,         badgeBg:'',            inStock:true, cat:'Silver Bars' },
  { id:11, name:'Augmont 0.5g Gold Coin',   sub:'24K 999 · BIS Certified',  price:7872,   mrp:8100,   wt:'0.5g',  metal:'GOLD',   purity:'24K', emoji:'🪙', rating:4.7,reviews:1540,badge:null,         badgeBg:'',            inStock:true, cat:'Gold Coins'  },
  { id:12, name:'Augmont 5g Silver Coin',   sub:'999 Fine · BIS Certified', price:1331,   mrp:1450,   wt:'5g',    metal:'SILVER', purity:'999', emoji:'🔘', rating:4.5,reviews:654, badge:null,         badgeBg:'',            inStock:true, cat:'Silver Coins'},
];
const CATS = ['All', 'Gold Coins', 'Gold Bars', 'Silver Coins', 'Silver Bars', 'Gift Sets'];
const SORTS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Popular'];
const disc = (p:{price:number;mrp:number}) => Math.round(((p.mrp-p.price)/p.mrp)*100);

export function DesktopProducts() {
  const navigate = useNavigate();
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('Relevance');
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [maxPrice, setMaxPrice] = useState(1000000);

  const toggleWL = (id: number) => setWishlist(p => { const s = new Set(p); s.has(id) ? s.delete(id) : s.add(id); return s; });

  let filtered = ALL_PRODUCTS.filter(p =>
    (cat === 'All' || p.cat === cat) &&
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase())) &&
    p.price <= maxPrice
  );
  if (sort === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'Rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sort === 'Popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  return (
    <div className="page-root">
      <BackHeader title="Gold & Silver Products" to="/d/gold" right={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, height: 38, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, width: 280 }}>
            <Search size={14} color={C.dim} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: C.text, fontFamily: 'inherit' }} />
            {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><X size={13} color={C.dim} /></button>}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 12px', fontSize: 13, color: C.text, cursor: 'pointer', fontFamily: 'inherit' }}>
            {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      } />

      <div className="products-layout">

        {/* ── Filter sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '18px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 12 }}>CATEGORY</div>
            {CATS.map(c => (
              <motion.button key={c} whileTap={{ scale: 0.95 }} onClick={() => setCat(c)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, border: 'none', background: cat === c ? 'rgba(201,168,76,0.1)' : 'transparent', cursor: 'pointer', marginBottom: 2, textAlign: 'left' }}>
                <span style={{ fontSize: 13, fontWeight: cat === c ? 700 : 500, color: cat === c ? C.gold : C.muted }}>{c}</span>
                {cat === c && <Check size={13} color={C.gold} />}
              </motion.button>
            ))}
          </div>

          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '18px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 12 }}>MAX PRICE</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.gold, marginBottom: 10 }}>₹{maxPrice.toLocaleString('en-IN')}</div>
            <input type="range" min={1331} max={1000000} step={1000} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: '100%', accentColor: C.gold }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 10, color: C.dim }}>₹1,331</span>
              <span style={{ fontSize: 10, color: C.dim }}>₹10L+</span>
            </div>
          </div>

          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '18px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: 1, marginBottom: 10 }}>METAL TYPE</div>
            {['Gold', 'Silver', 'Combo'].map(m => (
              <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0' }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: m === 'Gold' ? C.gold : m === 'Silver' ? '#C0C0C8' : C.purple }} />
                <span style={{ fontSize: 12, color: C.muted }}>{m}</span>
                <span style={{ marginLeft: 'auto', fontSize: 11, color: C.dim }}>{ALL_PRODUCTS.filter(p => p.metal === m.toUpperCase()).length}</span>
              </div>
            ))}
          </div>

          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '14px 16px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['✓ BIS Certified', '🚚 Free Delivery', '✓ 7-Day Return'].map(t => (
              <div key={t} style={{ fontSize: 10, color: C.muted, background: C.elevated, borderRadius: 6, padding: '3px 8px', border: `1px solid ${C.border}` }}>{t}</div>
            ))}
          </div>
        </div>

        {/* ── Product grid ── */}
        <div>
          <div style={{ fontSize: 12, color: C.dim, marginBottom: 14 }}>{filtered.length} products</div>
          <div className="products-grid">
            {filtered.map(p => (
              <motion.div key={p.id} whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(0,0,0,0.4)' }} transition={{ duration: 0.18 }}
                style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: 'hidden', position: 'relative' }}>
                <button onClick={() => toggleWL(p.id)} style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, background: 'rgba(10,10,11,0.7)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
                  <Heart size={14} color={wishlist.has(p.id) ? C.red : C.muted} fill={wishlist.has(p.id) ? C.red : 'none'} />
                </button>
                {p.badge && <div style={{ position: 'absolute', top: 8, left: 8, background: p.badgeBg, borderRadius: 5, padding: '2px 6px', zIndex: 2 }}><span style={{ fontSize: 7, fontWeight: 800, color: '#0A0A0B' }}>{p.badge}</span></div>}
                <div style={{ height: 120, background: p.metal === 'GOLD' ? 'linear-gradient(135deg,#1A1208,#2A1F0A)' : p.metal === 'SILVER' ? 'linear-gradient(135deg,#141418,#1C1C24)' : 'linear-gradient(135deg,#180A14,#1A0A18)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: p.metal === 'GOLD' ? 'radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%)' : 'radial-gradient(circle,rgba(192,192,200,0.08) 0%,transparent 70%)' }} />
                  <span style={{ fontSize: 48 }}>{p.emoji}</span>
                  {!p.inStock && <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,11,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 11, fontWeight: 700, color: C.muted }}>OUT OF STOCK</span></div>}
                </div>
                <div style={{ padding: '12px 12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 6, background: p.metal === 'GOLD' ? C.gold : p.metal === 'SILVER' ? '#C0C0C8' : C.purple }} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: p.metal === 'GOLD' ? C.gold : '#C0C0C8', letterSpacing: 0.6 }}>{p.metal} · {p.purity}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text, lineHeight: 1.3, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: C.dim, marginBottom: 7 }}>{p.sub}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 7 }}>
                    <div style={{ background: 'rgba(52,199,89,0.1)', borderRadius: 4, padding: '2px 5px', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Star size={9} color={C.green} fill={C.green} />
                      <span style={{ fontSize: 10, fontWeight: 700, color: C.green }}>{p.rating}</span>
                    </div>
                    <span style={{ fontSize: 10, color: C.dim }}>({p.reviews.toLocaleString()})</span>
                  </div>
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                      <span style={{ fontSize: 16, fontWeight: 800, color: C.gold }}>₹{p.price.toLocaleString('en-IN')}</span>
                      <span style={{ fontSize: 11, color: C.dim, textDecoration: 'line-through' }}>₹{p.mrp.toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ background: 'rgba(52,199,89,0.1)', borderRadius: 3, padding: '1px 5px' }}>
                        <span style={{ fontSize: 9, fontWeight: 700, color: C.green }}>{disc(p)}% off</span>
                      </div>
                      <span style={{ fontSize: 10, color: C.dim }}>{p.wt}</span>
                    </div>
                  </div>
                  <motion.button whileTap={p.inStock ? { scale: 0.94 } : {}} onClick={() => p.inStock && navigate('/d/buy')}
                    style={{ width: '100%', height: 36, borderRadius: 9, border: `1px solid ${p.inStock ? 'rgba(201,168,76,0.3)' : C.border}`, background: p.inStock ? 'rgba(201,168,76,0.1)' : C.elevated, color: p.inStock ? C.gold : C.dim, fontSize: 12, fontWeight: 700, cursor: p.inStock ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                    <ShoppingCart size={13} color={p.inStock ? C.gold : C.dim} />
                    {p.inStock ? 'Add to Cart' : 'Notify Me'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── JEWELLERY ────────────────────────────────────────────────
const JEWELLERY = [
  { id:1, name:'Classic Gold Bangle',    brand:'Tanishq',    wt:'8g',    making:'₹2,800',total:128550,cat:'Bangles',  emoji:'💛',rating:4.8,reviews:1203,tag:'TRENDING'},
  { id:2, name:'Diamond Pendant Set',    brand:'Malabar',    wt:'3g',    making:'₹1,200',total:48432, cat:'Necklaces',emoji:'✨',rating:4.9,reviews:876, tag:'TOP PICK'},
  { id:3, name:'Gold Chain 22K',         brand:'Kalyan',     wt:'10g',   making:'₹3,500',total:160988,cat:'Chains',   emoji:'🔗',rating:4.7,reviews:654, tag:null},
  { id:4, name:'Kundan Earrings',        brand:'PC Jeweller',wt:'4g',    making:'₹1,600',total:64577, cat:'Earrings', emoji:'💎',rating:4.6,reviews:432, tag:'NEW'},
  { id:5, name:'Solitaire Gold Ring',    brand:'Titan',      wt:'3.5g',  making:'₹2,100',total:56505, cat:'Rings',    emoji:'💍',rating:4.8,reviews:321, tag:null},
  { id:6, name:'Antique Necklace Set',   brand:'Bhima Gold', wt:'15g',   making:'₹4,500',total:241183,cat:'Necklaces',emoji:'📿',rating:4.9,reviews:213, tag:'PREMIUM'},
  { id:7, name:'Temple Jewellery Choker',brand:'Tanishq',    wt:'12g',   making:'₹3,800',total:192946,cat:'Necklaces',emoji:'🏺',rating:4.7,reviews:189, tag:null},
  { id:8, name:'22K Gold Stud Earrings', brand:'Malabar',    wt:'2g',    making:'₹900',  total:32389, cat:'Earrings', emoji:'🌟',rating:4.6,reviews:567, tag:'POPULAR'},
  { id:9, name:'Gold–Silver Gift Set',   brand:'Augmont',    wt:'1g+10g',making:'₹0',    total:18407, cat:'Gift Sets',emoji:'🎁',rating:4.9,reviews:2301,tag:'🎁 GIFT'},
  { id:10,name:'Bridal Choker Set',      brand:'Kalyan',     wt:'20g',   making:'₹6,000',total:321878,cat:'Necklaces',emoji:'👑',rating:4.8,reviews:98,  tag:'BRIDAL'},
];
const JCATS=['All','Bangles','Necklaces','Chains','Earrings','Rings','Gift Sets'];
const BRANDS=['All','Tanishq','Malabar','Kalyan','PC Jeweller','Bhima Gold','Augmont','Titan'];

export function DesktopJewellery() {
  const navigate = useNavigate();
  const [cat, setCat] = useState('All');
  const [brand, setBrand] = useState('All');
  const [confirmItem, setConfirmItem] = useState<typeof JEWELLERY[0]|null>(null);
  const goldRate = 15743.86;
  const goldGm = 2.48;
  const goldValue = Math.round(goldGm * goldRate);

  const filtered = JEWELLERY.filter(j => (cat==='All'||j.cat===cat) && (brand==='All'||j.brand===brand));

  if (confirmItem) {
    const goldNeeded = (confirmItem.total / goldRate).toFixed(4);
    return (
      <div style={{ padding: '40px 32px', maxWidth: 700, margin: '0 auto' }}>
        <BackHeader title="Confirm Exchange" to="/d/jewellery" right={<button onClick={()=>setConfirmItem(null)} style={{ background:'none',border:'none',cursor:'pointer' }}><X size={20} color={C.muted}/></button>} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>{confirmItem.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 4 }}>{confirmItem.name}</div>
            <div style={{ fontSize: 13, color: C.muted }}>{confirmItem.brand} · {confirmItem.wt}</div>
          </div>
          <div>
            {[['Jewellery Value',`₹${confirmItem.total.toLocaleString('en-IN')}`],['Making Charges',confirmItem.making],['Gold to Deduct',`${goldNeeded} gm`],['Your Available',`${goldGm} gm`],['Delivery','Free · 7–10 days']].map(([l,v])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:`1px solid ${C.border}`}}>
                <span style={{fontSize:12,color:C.muted}}>{l}</span>
                <span style={{fontSize:13,fontWeight:600,color:C.text}}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
              <motion.button whileTap={{scale:0.97}} onClick={()=>{setConfirmItem(null);navigate('/d/delivery');}} style={{flex:2,height:48,borderRadius:12,border:'none',background:C.gold,color:'#0A0A0B',fontSize:14,fontWeight:700,cursor:'pointer'}}>
                Confirm Exchange →
              </motion.button>
              <button onClick={()=>setConfirmItem(null)} style={{flex:1,height:48,borderRadius:12,border:`1px solid ${C.border}`,background:'none',color:C.muted,fontSize:13,cursor:'pointer'}}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-root">
      <BackHeader title="Jewellery Exchange" to="/d/gold" right={<div style={{background:'rgba(191,90,242,0.12)',border:'1px solid rgba(191,90,242,0.3)',borderRadius:6,padding:'3px 10px'}}><span style={{fontSize:10,fontWeight:700,color:C.purple}}>BETA</span></div>} />

      <div className="jewellery-layout">

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Exchange value */}
          <div style={{ background:'linear-gradient(135deg,#141416,#1A1610)',borderRadius:14,border:`1px solid rgba(201,168,76,0.25)`,padding:'16px 18px',position:'relative',overflow:'hidden' }}>
            <div style={{ position:'absolute',top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${C.gold},transparent)` }} />
            <div style={{ fontSize:9,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:6 }}>YOUR EXCHANGE VALUE</div>
            <div style={{ fontSize:24,fontWeight:800,color:C.gold,marginBottom:3 }}>₹{goldValue.toLocaleString('en-IN')}</div>
            <div style={{ fontSize:11,color:C.muted }}>{goldGm}g @ ₹{goldRate.toLocaleString('en-IN')}/g</div>
            <div style={{ marginTop:10,background:C.green,borderRadius:6,padding:'3px 8px',display:'inline-block' }}><span style={{fontSize:9,fontWeight:800,color:'#0A0A0B'}}>ELIGIBLE</span></div>
          </div>

          {/* How it works */}
          <div style={{ background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'16px 16px' }}>
            <div style={{ fontSize:12,fontWeight:700,color:C.text,marginBottom:12 }}>How It Works</div>
            {[{icon:'💎',s:'1',t:'Choose jewellery'},{icon:'🪙',s:'2',t:'Gold deducted'},{icon:'🚚',s:'3',t:'Delivered home'}].map(s=>(
              <div key={s.s} style={{ display:'flex',alignItems:'center',gap:10,marginBottom:12 }}>
                <div style={{ width:28,height:28,borderRadius:14,background:'rgba(201,168,76,0.1)',border:'1px solid rgba(201,168,76,0.25)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,flexShrink:0 }}>{s.icon}</div>
                <span style={{ fontSize:12,color:C.muted }}>{s.t}</span>
              </div>
            ))}
          </div>

          {/* Category */}
          <div style={{ background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'16px 14px' }}>
            <div style={{ fontSize:11,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:10 }}>CATEGORY</div>
            {JCATS.map(c=>(
              <motion.button key={c} whileTap={{scale:0.95}} onClick={()=>setCat(c)} style={{ width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'7px 9px',borderRadius:8,border:'none',background:cat===c?'rgba(201,168,76,0.1)':'transparent',cursor:'pointer',marginBottom:2,textAlign:'left' }}>
                <span style={{ fontSize:12,fontWeight:cat===c?700:500,color:cat===c?C.gold:C.muted }}>{c}</span>
                {cat===c&&<Check size={12} color={C.gold}/>}
              </motion.button>
            ))}
          </div>

          {/* Brand */}
          <div style={{ background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:'16px 14px' }}>
            <div style={{ fontSize:11,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:10 }}>BRAND</div>
            {BRANDS.map(b=>(
              <motion.button key={b} whileTap={{scale:0.95}} onClick={()=>setBrand(b)} style={{ width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'7px 9px',borderRadius:8,border:'none',background:brand===b?'rgba(201,168,76,0.1)':'transparent',cursor:'pointer',marginBottom:2,textAlign:'left' }}>
                <span style={{ fontSize:12,fontWeight:brand===b?700:500,color:brand===b?C.gold:C.muted }}>{b}</span>
                {brand===b&&<Check size={12} color={C.gold}/>}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div>
          <div style={{ fontSize:12,color:C.dim,marginBottom:14 }}>{filtered.length} items found</div>
          <div className="jewellery-grid">
            {filtered.map(j=>{
              const can=goldValue>=j.total;
              return (
                <motion.div key={j.id} whileHover={{y:-3,boxShadow:'0 12px 32px rgba(0,0,0,0.4)'}} transition={{duration:0.18}} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:'hidden'}}>
                  <div style={{height:110,background:'linear-gradient(135deg,#1A1208,#2A1F0A)',display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}}>
                    <div style={{position:'absolute',inset:0,background:'radial-gradient(circle at 50% 50%,rgba(201,168,76,0.1) 0%,transparent 70%)'}}/>
                    <span style={{fontSize:44}}>{j.emoji}</span>
                    {j.tag&&<div style={{position:'absolute',top:7,left:7,background:C.gold,borderRadius:4,padding:'2px 6px'}}><span style={{fontSize:7,fontWeight:800,color:'#0A0A0B'}}>{j.tag}</span></div>}
                  </div>
                  <div style={{padding:'12px 12px 14px'}}>
                    <div style={{fontSize:9,color:C.dim,marginBottom:3}}>{j.brand}</div>
                    <div style={{fontSize:13,fontWeight:700,color:C.text,lineHeight:1.3,marginBottom:5}}>{j.name}</div>
                    <div style={{display:'flex',alignItems:'center',gap:4,marginBottom:6}}>
                      <Star size={9} color={C.gold} fill={C.gold}/>
                      <span style={{fontSize:10,fontWeight:600,color:C.gold}}>{j.rating}</span>
                      <span style={{fontSize:9,color:C.dim}}>({j.reviews}) · {j.wt}</span>
                    </div>
                    <div style={{fontSize:16,fontWeight:800,color:C.gold,marginBottom:1}}>₹{j.total.toLocaleString('en-IN')}</div>
                    <div style={{fontSize:10,color:C.dim,marginBottom:9}}>Making: {j.making}</div>
                    <motion.button whileTap={can?{scale:0.94}:{}} onClick={()=>can&&setConfirmItem(j)} style={{width:'100%',height:34,borderRadius:9,border:`1px solid ${can?'rgba(201,168,76,0.3)':C.border}`,background:can?'rgba(201,168,76,0.1)':C.elevated,color:can?C.gold:C.dim,fontSize:11,fontWeight:700,cursor:can?'pointer':'not-allowed'}}>
                      {can?'Exchange →':'Insufficient gold'}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DELIVERY ─────────────────────────────────────────────────
const DELIVERY_PRODUCTS = [
  { id:0,name:'Augmont 1g Gold Coin', purity:'24K 999',price:15744,reqGm:1,  emoji:'🪙',badge:'POPULAR'},
  { id:1,name:'Augmont 2g Gold Coin', purity:'24K 999',price:31488,reqGm:2,  emoji:'🪙',badge:null},
  { id:2,name:'Augmont 5g Gold Coin', purity:'24K 999',price:78719,reqGm:5,  emoji:'🪙',badge:null},
  { id:3,name:'Augmont 10g Gold Bar', purity:'24K 999.9',price:157439,reqGm:10,emoji:'🔶',badge:'PREMIUM'},
];
const SPRING42 = { type: 'spring', stiffness: 420, damping: 28 } as const;

export function DesktopDelivery() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selProd, setSelProd] = useState<number|null>(null);
  const [selAddr, setSelAddr] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newAddr, setNewAddr] = useState({ name:'', addr:'', phone:'' });
  const [addresses, setAddresses] = useState([
    { id:0,label:'Home',  name:'Meera Sharma',addr:'14B, Green Park Colony, Sector 12, Noida, UP – 201301',phone:'+91 98765 43210'},
    { id:1,label:'Office',name:'Meera Sharma',addr:'7th Floor, Iris Tech Park, Sector 48, Gurugram, HR – 122018',phone:'+91 98765 43210'},
  ]);

  const avail = 2.48;
  const sel = selProd!==null ? DELIVERY_PRODUCTS[selProd] : null;
  const steps = ['Select Product','Address','Review'];

  if (placed && sel) return (
    <div style={{padding:'40px 32px',maxWidth:800,margin:'0 auto'}}>
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',gap:20,padding:'40px 0'}}>
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',stiffness:280,damping:16}} style={{width:90,height:90,borderRadius:45,background:'rgba(52,199,89,0.15)',border:'2px solid rgba(52,199,89,0.4)',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <Check size={42} color={C.green}/>
        </motion.div>
        <div>
          <div style={{fontSize:26,fontWeight:800,color:C.text,marginBottom:8}}>Order Confirmed!</div>
          <div style={{fontSize:14,color:C.muted}}>Your {sel.name} is being prepared for dispatch</div>
        </div>
        <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:24,width:'100%',maxWidth:420}}>
          {[['Order ID',`ORD${Date.now().toString().slice(-8)}`],['Product',sel.name],['Address',addresses[selAddr].label],['Expected','28 Jun – 30 Jun 2026'],['Shipping','Free']].map(([l,v])=>(
            <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'9px 0',borderBottom:`1px solid ${C.border}`}}>
              <span style={{fontSize:12,color:C.muted}}>{l}</span>
              <span style={{fontSize:13,fontWeight:600,color:C.text}}>{v}</span>
            </div>
          ))}
        </div>
        <motion.button whileTap={{scale:0.97}} onClick={()=>navigate('/d/gold')} style={{height:50,borderRadius:14,border:'none',background:C.gold,color:'#0A0A0B',fontSize:14,fontWeight:700,cursor:'pointer',padding:'0 32px'}}>
          Back to Portfolio →
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="trade-page-root">
      <BackHeader title="Physical Delivery" to="/d/gold" right={<div style={{background:'rgba(201,168,76,0.1)',border:'1px solid rgba(201,168,76,0.25)',borderRadius:6,padding:'3px 10px'}}><span style={{fontSize:9,fontWeight:700,color:C.gold}}>7–10 DAYS</span></div>} />

      {/* Steps */}
      <div style={{display:'flex',alignItems:'center',marginBottom:28,gap:0,maxWidth:400}}>
        {steps.map((s,i)=>(
          <div key={s} style={{display:'flex',alignItems:'center',flex:i<steps.length-1?1:'none'}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
              <motion.div animate={{background:i<step?C.green:i===step?C.gold:C.elevated,borderColor:i<step?C.green:i===step?C.gold:C.border}} transition={SPRING42}
                style={{width:26,height:26,borderRadius:13,border:'2px solid',display:'flex',alignItems:'center',justifyContent:'center'}}>
                {i<step?<Check size={12} color="#0A0A0B" strokeWidth={3}/>:<span style={{fontSize:11,fontWeight:700,color:i===step?'#0A0A0B':C.dim}}>{i+1}</span>}
              </motion.div>
              <span style={{fontSize:9,fontWeight:600,color:i===step?C.gold:i<step?C.green:C.dim,whiteSpace:'nowrap'}}>{s}</span>
            </div>
            {i<steps.length-1&&<motion.div animate={{background:i<step?C.green:C.border}} style={{flex:1,height:2,margin:'0 8px',marginBottom:18}}/>}
          </div>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:24}}>

        {/* Left: Step content */}
        <div>
          {/* Available gold */}
          <div style={{background:'rgba(201,168,76,0.08)',border:'1px solid rgba(201,168,76,0.2)',borderRadius:10,padding:'10px 16px',marginBottom:18,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <span style={{fontSize:13,color:C.muted}}>Available Gold</span>
            <span style={{fontSize:14,fontWeight:700,color:C.gold}}>{avail} gm · ≈ ₹36,595</span>
          </div>

          {step===0&&(
            <motion.div initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={EASE}>
              <div style={{fontSize:11,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:12}}>SELECT PRODUCT</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:10}}>
                {DELIVERY_PRODUCTS.map(p=>{
                  const enough=p.reqGm<=avail;
                  const isSel=selProd===p.id;
                  return (
                    <motion.button key={p.id} whileTap={enough?{scale:0.98}:{}} onClick={()=>enough&&setSelProd(p.id)}
                      style={{background:isSel?'rgba(201,168,76,0.07)':C.card,borderRadius:14,border:`1.5px solid ${isSel?C.gold:enough?C.border:C.border}`,padding:'16px 16px',opacity:enough?1:0.4,cursor:enough?'pointer':'not-allowed',display:'flex',alignItems:'center',gap:12,textAlign:'left'}}>
                      <div style={{width:52,height:52,borderRadius:12,background:'linear-gradient(135deg,#1A1208,#2A1F0A)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,flexShrink:0}}>{p.emoji}</div>
                      <div style={{flex:1}}>
                        <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:3}}>
                          <span style={{fontSize:13,fontWeight:700,color:C.text}}>{p.name}</span>
                          {p.badge&&<div style={{background:C.gold,borderRadius:4,padding:'1px 5px'}}><span style={{fontSize:7,fontWeight:800,color:'#0A0A0B'}}>{p.badge}</span></div>}
                        </div>
                        <div style={{fontSize:11,color:C.muted,marginBottom:3}}>{p.purity} · Min {p.reqGm}g</div>
                        <div style={{fontSize:15,fontWeight:700,color:C.gold}}>₹{p.price.toLocaleString('en-IN')}</div>
                      </div>
                      <motion.div animate={{borderColor:isSel?C.gold:C.border,background:isSel?C.gold:'transparent'}} transition={SPRING42} style={{width:20,height:20,borderRadius:10,border:'2px solid',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                        {isSel&&<Check size={11} color="#0A0A0B" strokeWidth={3}/>}
                      </motion.div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step===1&&(
            <motion.div initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={EASE}>
              <div style={{fontSize:11,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:12}}>DELIVERY ADDRESS</div>
              <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:12}}>
                {addresses.map(a=>(
                  <motion.button key={a.id} whileTap={{scale:0.98}} onClick={()=>setSelAddr(a.id)}
                    style={{background:selAddr===a.id?'rgba(201,168,76,0.06)':C.card,borderRadius:13,border:`1.5px solid ${selAddr===a.id?C.gold:C.border}`,padding:'13px 15px',textAlign:'left',cursor:'pointer'}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                      <div style={{display:'flex',alignItems:'center',gap:8}}>
                        <div style={{background:'rgba(201,168,76,0.12)',borderRadius:5,padding:'2px 7px'}}><span style={{fontSize:10,fontWeight:700,color:C.gold}}>{a.label}</span></div>
                        <span style={{fontSize:13,fontWeight:600,color:C.text}}>{a.name}</span>
                      </div>
                      <div style={{width:18,height:18,borderRadius:9,border:`2px solid ${selAddr===a.id?C.gold:C.border}`,display:'flex',alignItems:'center',justifyContent:'center'}}>
                        {selAddr===a.id&&<div style={{width:8,height:8,borderRadius:4,background:C.gold}}/>}
                      </div>
                    </div>
                    <div style={{display:'flex',gap:6}}><MapPin size={12} color={C.dim} style={{marginTop:2,flexShrink:0}}/><span style={{fontSize:12,color:C.muted,lineHeight:1.5}}>{a.addr}</span></div>
                  </motion.button>
                ))}
              </div>
              <AnimatePresence>
                {showForm?(
                  <motion.div key="form" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} transition={EASE}
                    style={{background:C.card,borderRadius:13,border:`1px solid ${C.border}`,padding:16,marginBottom:10,overflow:'hidden'}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}>
                      <span style={{fontSize:13,fontWeight:700,color:C.text}}>New Address</span>
                      <button onClick={()=>setShowForm(false)} style={{background:'none',border:'none',cursor:'pointer'}}><X size={16} color={C.muted}/></button>
                    </div>
                    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
                      {[{k:'name',l:'Full Name',pl:'e.g. Meera Sharma'},{k:'addr',l:'Full Address',pl:'Street, City, State – PIN'},{k:'phone',l:'Phone',pl:'+91 XXXXX XXXXX'}].map(f=>(
                        <div key={f.k} style={{gridColumn:f.k==='addr'?'1 / -1':'auto'}}>
                          <div style={{fontSize:11,color:C.muted,marginBottom:5}}>{f.l}</div>
                          <input value={(newAddr as Record<string,string>)[f.k]} onChange={e=>setNewAddr(p=>({...p,[f.k]:e.target.value}))} placeholder={f.pl} style={{width:'100%',background:C.elevated,border:`1px solid ${C.border}`,borderRadius:8,padding:'9px 12px',fontSize:13,color:C.text,fontFamily:'inherit',boxSizing:'border-box',outline:'none'}}/>
                        </div>
                      ))}
                    </div>
                    <button onClick={()=>{if(newAddr.name&&newAddr.addr){setAddresses(p=>[...p,{id:p.length,label:'New',name:newAddr.name,addr:newAddr.addr,phone:newAddr.phone}]);setSelAddr(addresses.length);setShowForm(false);setNewAddr({name:'',addr:'',phone:''});}}} style={{marginTop:12,width:'100%',height:38,borderRadius:9,border:'none',background:C.gold,color:'#0A0A0B',fontSize:13,fontWeight:700,cursor:'pointer'}}>Save Address</button>
                  </motion.div>
                ):(
                  <motion.button key="btn" whileTap={{scale:0.97}} onClick={()=>setShowForm(true)} style={{width:'100%',height:42,borderRadius:11,background:C.elevated,border:`1px dashed ${C.border}`,color:C.muted,fontSize:13,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:7}}>
                    <Plus size={14} color={C.muted}/> Add New Address
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {step===2&&sel&&(
            <motion.div initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={EASE}>
              <div style={{fontSize:11,fontWeight:700,color:C.dim,letterSpacing:1,marginBottom:14}}>ORDER REVIEW</div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                {[
                  {t:'PRODUCT',c:<div style={{display:'flex',gap:12,alignItems:'center'}}><div style={{width:44,height:44,borderRadius:11,background:'linear-gradient(135deg,#1A1208,#2A1F0A)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22}}>{sel.emoji}</div><div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{sel.name}</div><div style={{fontSize:11,color:C.muted}}>{sel.purity}</div></div></div>},
                  {t:'DELIVER TO',c:<div style={{display:'flex',gap:8}}><MapPin size={13} color={C.gold} style={{marginTop:2,flexShrink:0}}/><div><div style={{fontSize:12,fontWeight:600,color:C.text,marginBottom:2}}>{addresses[selAddr].name} · {addresses[selAddr].label}</div><div style={{fontSize:11,color:C.muted,lineHeight:1.5}}>{addresses[selAddr].addr}</div></div></div>},
                  {t:'CHARGES',c:<div>{[['Product',`₹${sel.price.toLocaleString('en-IN')}`],['Making','₹0 FREE'],['Shipping','₹0 FREE'],['GST (3%)',`₹${Math.round(sel.price*0.03).toLocaleString('en-IN')}`]].map(([l,v])=><div key={l} style={{display:'flex',justifyContent:'space-between',marginBottom:6}}><span style={{fontSize:12,color:C.muted}}>{l}</span><span style={{fontSize:12,fontWeight:600,color:v.includes('FREE')?C.green:C.text}}>{v}</span></div>)}<div style={{height:1,background:C.border,margin:'8px 0'}}/><div style={{display:'flex',justifyContent:'space-between'}}><span style={{fontSize:13,fontWeight:700,color:C.text}}>Total</span><span style={{fontSize:16,fontWeight:800,color:C.gold}}>₹{Math.round(sel.price*1.03).toLocaleString('en-IN')}</span></div></div>},
                  {t:'DELIVERY',c:<div style={{display:'flex',gap:10,alignItems:'center'}}><Truck size={18} color={C.gold}/><div><div style={{fontSize:12,fontWeight:700,color:C.text}}>28 Jun – 30 Jun 2026</div><div style={{fontSize:11,color:C.muted}}>7–10 business days</div></div></div>},
                ].map(s=>(
                  <div key={s.t} style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,padding:14}}>
                    <div style={{fontSize:9,fontWeight:700,color:C.dim,letterSpacing:0.8,marginBottom:10}}>{s.t}</div>
                    {s.c}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Step nav */}
        <div style={{position:'sticky',top:16,height:'fit-content'}}>
          <div style={{background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:22}}>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:16}}>Order Summary</div>
            {sel?(
              <div style={{marginBottom:16}}>
                <div style={{display:'flex',gap:10,alignItems:'center',background:C.elevated,borderRadius:10,padding:'10px 12px',marginBottom:10}}>
                  <div style={{fontSize:22}}>{sel.emoji}</div>
                  <div><div style={{fontSize:12,fontWeight:600,color:C.text}}>{sel.name}</div><div style={{fontSize:11,color:C.gold}}>₹{sel.price.toLocaleString('en-IN')}</div></div>
                </div>
                {step>=1&&<div style={{fontSize:12,color:C.muted,marginBottom:8}}>📍 {addresses[selAddr].label} — {addresses[selAddr].name}</div>}
                {step>=2&&<div style={{fontSize:12,color:C.muted}}>🚚 Estimated 28–30 Jun 2026</div>}
              </div>
            ):<div style={{fontSize:12,color:C.dim,marginBottom:16}}>Select a product to continue</div>}
            {step<2?(
              <motion.button whileTap={{scale:0.97}} onClick={()=>{if(step===0&&selProd!==null)setStep(1);else if(step===1)setStep(2);}}
                style={{width:'100%',height:50,borderRadius:14,border:'none',background:(step===0&&selProd!==null)||step===1?C.gold:C.elevated,color:(step===0&&selProd!==null)||step===1?'#0A0A0B':C.dim,fontSize:14,fontWeight:700,cursor:'pointer',marginBottom:10}}>
                {step===0?'Continue to Address →':'Review Order →'}
              </motion.button>
            ):(
              <motion.button whileTap={{scale:0.97}} whileHover={{boxShadow:'0 6px 20px rgba(201,168,76,0.3)'}} onClick={()=>setPlaced(true)}
                style={{width:'100%',height:50,borderRadius:14,border:'none',background:C.gold,color:'#0A0A0B',fontSize:14,fontWeight:700,cursor:'pointer',marginBottom:10}}>
                Place Order →
              </motion.button>
            )}
            {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{width:'100%',background:'none',border:'none',fontSize:13,color:C.muted,cursor:'pointer'}}>← Back</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
