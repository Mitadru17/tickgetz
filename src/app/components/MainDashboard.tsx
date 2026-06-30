import { useNavigate } from 'react-router';
import { MobileFrame } from './MobileFrame';
import { Search, MapPin, ChevronDown, Bell, ShoppingCart, Home, Ticket } from 'lucide-react';

const movies = [
  { title: 'Peddi', lang: 'Telugu', genre: 'Sports / Drama / Action', color: '#E8340A', label: 'COMING SOON' },
  { title: 'Toxic: A Fairy Tale for Grown-ups', lang: 'Kannada', genre: 'Action / Crime / Thriller', color: '#1A1A2E', label: 'COMING SOON' },
  { title: 'Spider-Man', lang: 'U/A', genre: 'Action / Adve...', color: '#1E3A5F', label: 'COMING SOON' },
];

export default function MainDashboard() {
  const navigate = useNavigate();

  return (
    <MobileFrame bg="#FFFFFF">
      {/* Status bar */}
      <div style={{ height: 44, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>9:41</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={{ width: 16, height: 10, border: '1.5px solid #1A1A1A', borderRadius: 2, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 1, top: 1, bottom: 1, width: '80%', background: '#1A1A1A', borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Top navigation */}
      <div style={{ padding: '8px 16px 12px', background: '#FFFFFF', borderBottom: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <MapPin size={14} color="#FF6B35" fill="#FF6B35" />
          <span style={{ fontSize: 13, fontWeight: 500, color: '#1A1A1A' }}>Bengaluru, India</span>
          <ChevronDown size={13} color="#9999A0" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1A1A' }}>Hi, Mitadrul</span>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: '#FF6B35', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#FFF' }}>M</span>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{ background: '#F5F5F5', borderRadius: 22, height: 44, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8 }}>
          <Search size={16} color="#9999A0" />
          <span style={{ fontSize: 14, color: '#9999A0' }}>Search events</span>
          <div style={{ marginLeft: 'auto' }}>
            <ShoppingCart size={16} color="#9999A0" />
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ padding: '12px 16px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {['All', 'Movie', 'Concert', 'Theatre'].map((cat, i) => (
          <div
            key={cat}
            style={{
              height: 32,
              padding: '0 16px',
              borderRadius: 16,
              background: i === 0 ? '#FF6B35' : 'transparent',
              border: i === 0 ? 'none' : '1px solid #E0E0E0',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 500, color: i === 0 ? '#FFF' : '#1A1A1A' }}>{cat}</span>
          </div>
        ))}
      </div>

      {/* Ticgetz Gold Banner */}
      <div
        onClick={() => navigate('/screen/gold')}
        style={{
          margin: '4px 16px 0',
          borderRadius: 16,
          background: 'linear-gradient(135deg, #0A0A0B 0%, #1A1408 60%, #0D0D10 100%)',
          padding: '16px',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
          minHeight: 110,
        }}
      >
        {/* Gold shimmer overlay */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16,
          background: 'radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97A, #C9A84C, transparent)', borderRadius: '16px 16px 0 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: '#C9A84C', letterSpacing: -0.5 }}>Ticgetz</span>
              <div style={{ background: '#C9A84C', borderRadius: 3, padding: '1px 6px' }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: '#0A0A0B', letterSpacing: 1 }}>GOLD</span>
              </div>
            </div>
            <p style={{ fontSize: 11, color: '#E8C97A', margin: '0 0 3px', fontWeight: 500 }}>Invest Smart, Save in Gold.</p>
            <p style={{ fontSize: 10, color: '#9999A0', margin: 0 }}>Build India's Future.</p>
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 4, padding: '3px 8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: '#FFFFFF', letterSpacing: 0.5 }}>AUGMONT</span>
              </div>
              <span style={{ fontSize: 9, color: '#555560' }}>GOLD FOR ALL</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            {/* Gold coin decoration */}
            <div style={{
              width: 56, height: 56, borderRadius: 28,
              background: 'radial-gradient(circle at 35% 35%, #E8C97A, #C9A84C, #8A6D2F)',
              boxShadow: '0 4px 12px rgba(201,168,76,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: 0.9,
            }}>
              <span style={{ fontSize: 20 }}>₹</span>
            </div>
            <div style={{
              background: '#C9A84C', borderRadius: 8, padding: '8px 14px',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#0A0A0B' }}>Buy Gold</span>
            </div>
          </div>
        </div>

        {/* WHY tag */}
        <div style={{ position: 'absolute', top: 12, right: 12, background: '#C9A84C15', border: '1px solid #C9A84C30', borderRadius: 6, padding: '3px 8px' }}>
          <span style={{ fontSize: 9, color: '#C9A84C', fontWeight: 600, letterSpacing: 0.5 }}>START INVESTING NOW →</span>
        </div>
      </div>

      {/* Coming Soon section */}
      <div style={{ padding: '20px 16px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A1A' }}>Coming Soon</span>
        <span style={{ fontSize: 13, color: '#9999A0' }}>Releasing soon</span>
      </div>

      <div style={{ padding: '0 16px', display: 'flex', gap: 12, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 16 }}>
        {movies.map((m) => (
          <div key={m.title} style={{ flexShrink: 0, width: 130 }}>
            <div style={{
              width: 130, height: 180, borderRadius: 12,
              background: m.color,
              position: 'relative', overflow: 'hidden',
              marginBottom: 8,
            }}>
              <div style={{
                position: 'absolute', top: 8, left: 8, background: '#FF6B35',
                borderRadius: 4, padding: '2px 6px',
              }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: '#FFF', letterSpacing: 0.5 }}>COMING SOON</span>
              </div>
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                padding: '20px 8px 8px',
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#FFF' }}>{m.title.split(':')[0]}</span>
              </div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A1A', lineHeight: 1.3, marginBottom: 2 }}>{m.title.length > 20 ? m.title.slice(0, 18) + '…' : m.title}</div>
            <div style={{ fontSize: 11, color: '#9999A0' }}>{m.lang}</div>
            <div style={{ fontSize: 11, color: '#9999A0' }}>{m.genre}</div>
          </div>
        ))}
      </div>

      {/* Spacer for tab bar */}
      <div style={{ height: 83 }} />

      {/* Bottom Tab Bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 83,
        background: '#FFFFFF', borderTop: '1px solid #F0F0F0',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-around',
        paddingTop: 8,
      }}>
        {[
          { icon: Ticket, label: 'Bookings', active: false, path: '/' },
          { icon: Home, label: 'Home', active: true, path: '/screen/main' },
          { icon: null, label: 'Gold', active: false, path: '/screen/gold', isGold: true },
        ].map((tab) => (
          <button
            key={tab.label}
            onClick={() => tab.path && navigate(tab.path)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer', padding: '4px 16px',
            }}
          >
            {tab.isGold ? (
              <div style={{
                width: 24, height: 24,
                background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
                borderRadius: 4,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#0A0A0B' }}>G</span>
              </div>
            ) : tab.icon ? (
              <tab.icon size={22} color={tab.active ? '#FF6B35' : '#9999A0'} />
            ) : null}
            <span style={{ fontSize: 10, fontWeight: 500, color: tab.isGold ? '#C9A84C' : tab.active ? '#FF6B35' : '#9999A0' }}>
              {tab.label}
            </span>
            {tab.active && <div style={{ width: 4, height: 4, borderRadius: 2, background: '#FF6B35', marginTop: -2 }} />}
          </button>
        ))}
      </div>
    </MobileFrame>
  );
}
