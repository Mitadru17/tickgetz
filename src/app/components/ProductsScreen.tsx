import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { ChevronLeft, Search, SlidersHorizontal, Star, ShoppingCart, Heart } from 'lucide-react';

const C = {
  bg: '#0A0A0B', card: '#141416', elevated: '#1C1C1F',
  gold: '#C9A84C', goldLight: '#E8C97A',
  text: '#F5F5F0', muted: '#9999A0', dim: '#555560', border: '#2A2A30',
  green: '#34C759', red: '#FF3B30',
};

const CATEGORIES = ['All', 'Gold Coins', 'Gold Bars', 'Silver Coins', 'Silver Bars', 'Gift Sets'];

const PRODUCTS = [
  { id: 1, name: 'Augmont 1g Gold Coin', sub: '24K 999 Purity · BIS Certified', price: 15744, mrp: 16200, weight: '1g', metal: 'GOLD', purity: '24K', emoji: '🪙', rating: 4.8, reviews: 2341, badge: 'BESTSELLER', badgeBg: C.gold, inStock: true, category: 'Gold Coins' },
  { id: 2, name: 'Augmont 2g Gold Coin', sub: '24K 999 Purity · BIS Certified', price: 31488, mrp: 32400, weight: '2g', metal: 'GOLD', purity: '24K', emoji: '🪙', rating: 4.7, reviews: 1832, badge: null, badgeBg: '', inStock: true, category: 'Gold Coins' },
  { id: 3, name: 'Augmont 5g Gold Coin', sub: '24K 999 Purity · BIS Certified', price: 78719, mrp: 81000, weight: '5g', metal: 'GOLD', purity: '24K', emoji: '🪙', rating: 4.9, reviews: 4102, badge: 'TOP RATED', badgeBg: '#9B7FD4', inStock: true, category: 'Gold Coins' },
  { id: 4, name: 'Augmont 10g Gold Bar', sub: '24K 999.9 Purity · LBMA Certified', price: 157439, mrp: 162000, weight: '10g', metal: 'GOLD', purity: '24K', emoji: '🔶', rating: 4.8, reviews: 987, badge: 'PREMIUM', badgeBg: '#D4AF37', inStock: true, category: 'Gold Bars' },
  { id: 5, name: 'Augmont 20g Gold Bar', sub: '24K 999.9 Purity · LBMA Certified', price: 314878, mrp: 324000, weight: '20g', metal: 'GOLD', purity: '24K', emoji: '🏅', rating: 4.9, reviews: 541, badge: 'PREMIUM', badgeBg: '#D4AF37', inStock: true, category: 'Gold Bars' },
  { id: 6, name: 'Augmont 50g Gold Bar', sub: '24K 999.9 Purity · LBMA Certified', price: 787195, mrp: 810000, weight: '50g', metal: 'GOLD', purity: '24K', emoji: '🏅', rating: 4.9, reviews: 213, badge: null, badgeBg: '', inStock: false, category: 'Gold Bars' },
  { id: 7, name: 'Augmont 10g Silver Coin', sub: '999 Fine Silver · BIS Certified', price: 2663, mrp: 2900, weight: '10g', metal: 'SILVER', purity: '999', emoji: '🔘', rating: 4.6, reviews: 1203, badge: 'POPULAR', badgeBg: C.green, inStock: true, category: 'Silver Coins' },
  { id: 8, name: 'Augmont 100g Silver Bar', sub: '999 Fine Silver · BIS Certified', price: 26627, mrp: 27500, weight: '100g', metal: 'SILVER', purity: '999', emoji: '🔘', rating: 4.7, reviews: 876, badge: null, badgeBg: '', inStock: true, category: 'Silver Bars' },
  { id: 9, name: 'Gold & Silver Gift Set', sub: '1g Gold + 10g Silver · Gift Box', price: 18407, mrp: 20000, weight: 'Combo', metal: 'COMBO', purity: '24K+999', emoji: '🎁', rating: 4.9, reviews: 3201, badge: '🎁 GIFT', badgeBg: '#FF6B9D', inStock: true, category: 'Gift Sets' },
];

const SORT_OPTIONS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Popular'];

export default function ProductsScreen() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Relevance');
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [showSort, setShowSort] = useState(false);

  const toggleWishlist = (id: number) => setWishlist(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });

  let filtered = PRODUCTS.filter(p =>
    (category === 'All' || p.category === category) &&
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  if (sort === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'Rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sort === 'Popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  const discount = (p: { price: number; mrp: number }) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

  return (
    <MobileFrame>
      {/* Status bar */}
      <div style={{ height: 44, background: C.bg, display: 'flex', alignItems: 'center', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>9:41</span>
      </div>

      {/* Header */}
      <div style={{ padding: '0 16px', height: 56, display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.bg }}>
        <button onClick={() => navigate('/screen/gold')} style={{ width: 36, height: 36, borderRadius: 18, background: C.elevated, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ChevronLeft size={20} color={C.text} />
        </button>
        <div style={{ flex: 1, background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, height: 36, display: 'flex', alignItems: 'center', padding: '0 10px', gap: 8 }}>
          <Search size={14} color={C.dim} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gold, silver products…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: C.text, fontFamily: 'inherit' }} />
        </div>
        <button onClick={() => setShowSort(s => !s)} style={{ width: 36, height: 36, borderRadius: 10, background: showSort ? 'rgba(201,168,76,0.15)' : C.elevated, border: `1px solid ${showSort ? 'rgba(201,168,76,0.4)' : C.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <SlidersHorizontal size={16} color={showSort ? C.gold : C.muted} />
        </button>
      </div>

      {/* Sort Dropdown */}
      {showSort && (
        <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: '8px 16px', display: 'flex', gap: 7, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {SORT_OPTIONS.map(s => (
            <button key={s} onClick={() => { setSort(s); setShowSort(false); }} style={{ flexShrink: 0, padding: '5px 12px', borderRadius: 20, background: sort === s ? 'rgba(201,168,76,0.12)' : C.elevated, border: `1px solid ${sort === s ? C.gold : C.border}`, cursor: 'pointer', fontSize: 11, fontWeight: 600, color: sort === s ? C.gold : C.muted, whiteSpace: 'nowrap' }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Category Tabs */}
      <div style={{ background: C.bg, borderBottom: `1px solid ${C.border}`, padding: '0 16px', display: 'flex', gap: 0, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)} style={{ flexShrink: 0, padding: '10px 14px', background: 'none', border: 'none', borderBottom: category === cat ? `2px solid ${C.gold}` : '2px solid transparent', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: category === cat ? C.gold : C.dim, whiteSpace: 'nowrap' }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Results count + sort label */}
      <div style={{ padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: C.dim }}>{filtered.length} products</span>
        <span style={{ fontSize: 11, color: C.muted }}>Sort: {sort}</span>
      </div>

      {/* Product Grid */}
      <div style={{ padding: '0 12px 100px', overflowY: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: 'hidden', position: 'relative' }}>
            {/* Wishlist */}
            <button onClick={() => toggleWishlist(p.id)} style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, background: 'rgba(10,10,11,0.7)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
              <Heart size={14} color={wishlist.has(p.id) ? C.red : C.muted} fill={wishlist.has(p.id) ? C.red : 'none'} />
            </button>

            {/* Badge */}
            {p.badge && (
              <div style={{ position: 'absolute', top: 8, left: 8, background: p.badgeBg, borderRadius: 5, padding: '2px 6px', zIndex: 2 }}>
                <span style={{ fontSize: 7, fontWeight: 800, color: '#0A0A0B' }}>{p.badge}</span>
              </div>
            )}

            {/* Image Area */}
            <div style={{ height: 110, background: p.metal === 'GOLD' ? 'linear-gradient(135deg,#1A1208,#2A1F0A)' : p.metal === 'SILVER' ? 'linear-gradient(135deg,#141418,#1C1C24)' : 'linear-gradient(135deg,#180A14,#1A0A18)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: p.metal === 'GOLD' ? 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' : 'radial-gradient(circle at 50% 50%, rgba(192,192,200,0.1) 0%, transparent 70%)' }} />
              <span style={{ fontSize: 44 }}>{p.emoji}</span>
              {!p.inStock && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,11,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 0.8 }}>OUT OF STOCK</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ padding: '10px 10px 12px' }}>
              {/* Metal + Purity */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: p.metal === 'GOLD' ? 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C)' : p.metal === 'SILVER' ? 'radial-gradient(circle at 35% 35%, #E0E0E8, #C0C0C8)' : 'radial-gradient(circle at 35% 35%, #FFD700, #E8C97A)' }} />
                <span style={{ fontSize: 9, fontWeight: 700, color: p.metal === 'GOLD' ? C.gold : p.metal === 'SILVER' ? '#C0C0C8' : C.gold, letterSpacing: 0.6 }}>{p.metal}</span>
                <div style={{ background: p.metal === 'GOLD' ? 'rgba(201,168,76,0.15)' : 'rgba(192,192,200,0.1)', borderRadius: 3, padding: '1px 4px' }}>
                  <span style={{ fontSize: 8, fontWeight: 800, color: p.metal === 'GOLD' ? C.gold : '#C0C0C8' }}>{p.purity}</span>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 600, color: C.text, lineHeight: 1.3, marginBottom: 4, minHeight: 32 }}>{p.name}</div>
              <div style={{ fontSize: 9, color: C.dim, marginBottom: 7, lineHeight: 1.3 }}>{p.sub}</div>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 7 }}>
                <div style={{ background: 'rgba(52,199,89,0.12)', borderRadius: 4, padding: '2px 5px', display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Star size={9} color={C.green} fill={C.green} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.green }}>{p.rating}</span>
                </div>
                <span style={{ fontSize: 9, color: C.dim }}>({p.reviews.toLocaleString()})</span>
              </div>

              {/* Price */}
              <div style={{ marginBottom: 9 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: C.gold }}>₹{p.price.toLocaleString('en-IN')}</span>
                  <span style={{ fontSize: 10, color: C.dim, textDecoration: 'line-through' }}>₹{p.mrp.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <div style={{ background: 'rgba(52,199,89,0.1)', borderRadius: 3, padding: '1px 5px' }}>
                    <span style={{ fontSize: 9, fontWeight: 700, color: C.green }}>{discount(p)}% off</span>
                  </div>
                  <span style={{ fontSize: 9, color: C.dim }}>{p.weight}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => p.inStock && navigate('/screen/buy')}
                style={{ width: '100%', height: 34, borderRadius: 9, border: 'none', background: p.inStock ? 'rgba(201,168,76,0.15)' : C.elevated, color: p.inStock ? C.gold : C.dim, fontSize: 11, fontWeight: 700, cursor: p.inStock ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, border: `1px solid ${p.inStock ? 'rgba(201,168,76,0.3)' : C.border}` } as React.CSSProperties}
              >
                <ShoppingCart size={13} color={p.inStock ? C.gold : C.dim} />
                {p.inStock ? 'Add to Cart' : 'Notify Me'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delivery assurance strip */}
      <div style={{ position: 'sticky', bottom: 0, background: `linear-gradient(to top, #0A0A0B 70%, transparent)`, padding: '10px 16px 20px' }}>
        <div style={{ background: C.card, borderRadius: 10, border: `1px solid ${C.border}`, padding: '8px 14px', display: 'flex', justifyContent: 'space-around' }}>
          {['🔒 BIS Certified', '🚚 Free Delivery', '✓ 7-Day Return'].map(item => (
            <span key={item} style={{ fontSize: 10, fontWeight: 500, color: C.muted }}>{item}</span>
          ))}
        </div>
      </div>
    </MobileFrame>
  );
}
