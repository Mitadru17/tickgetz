import React from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

interface MobileFrameProps {
  children: React.ReactNode;
  bg?: string;
}

export function MobileFrame({ children, bg = '#0A0A0B' }: MobileFrameProps) {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#050507', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 0 32px', gap: 16 }}>
      <motion.button
        onClick={() => navigate('/')}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 20, padding: '7px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter', sans-serif" }}
      >
        <span style={{ fontSize: 12, color: '#9999A0' }}>←</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#C9A84C' }}>All Screens</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: 390, height: 844, background: bg, borderRadius: 44, overflowY: 'auto', overflowX: 'hidden', position: 'relative', boxShadow: '0 0 0 1px #2A2A30, 0 0 0 8px #0A0A0B, 0 40px 100px rgba(0,0,0,0.9)', scrollbarWidth: 'none' }}
        className="no-scrollbar"
      >
        <style>{`
          /* ── scrollbar ── */
          .no-scrollbar::-webkit-scrollbar { display: none; }

          /* ── existing keyframes ── */
          @keyframes pulse-dot {
            0%, 100% { opacity: 1; transform: scale(1); }
            50%       { opacity: 0.35; transform: scale(0.75); }
          }
          @keyframes success-ring {
            0%   { transform: scale(0.8); opacity: 0; }
            60%  { transform: scale(1.05); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes check-appear {
            0%   { transform: scale(0) rotate(-45deg); opacity: 0; }
            60%  { transform: scale(1.2) rotate(5deg); opacity: 1; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
          }
          @keyframes fade-up {
            from { opacity: 0; transform: translateY(18px); }
            to   { opacity: 1; transform: translateY(0); }
          }

          /* ── new keyframes ── */
          @keyframes slide-up-sm {
            from { opacity: 0; transform: translateY(10px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes pop-in {
            0%   { transform: scale(0.82); opacity: 0; }
            65%  { transform: scale(1.06); opacity: 1; }
            100% { transform: scale(1);    opacity: 1; }
          }
          @keyframes glow-gold {
            0%, 100% { box-shadow: 0 0 0px 0px rgba(201,168,76,0); }
            50%       { box-shadow: 0 0 18px 4px rgba(201,168,76,0.22); }
          }
          @keyframes glow-green {
            0%, 100% { box-shadow: 0 0 0px 0px rgba(52,199,89,0); }
            50%       { box-shadow: 0 0 14px 3px rgba(52,199,89,0.2); }
          }
          @keyframes price-flash {
            0%   { color: #F5F5F0; }
            30%  { color: #34C759; }
            100% { color: #F5F5F0; }
          }
          @keyframes shimmer-card {
            0%   { background-position: -300% 0; }
            100% { background-position:  300% 0; }
          }
          @keyframes float-gentle {
            0%, 100% { transform: translateY(0px); }
            50%       { transform: translateY(-3px); }
          }
          @keyframes ticker-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes bar-grow {
            from { width: 0%; }
          }
          @keyframes badge-pop {
            0%   { transform: scale(0) rotate(-8deg); opacity: 0; }
            70%  { transform: scale(1.12) rotate(2deg); opacity: 1; }
            100% { transform: scale(1) rotate(0deg);   opacity: 1; }
          }
          @keyframes ring-ping {
            0%   { transform: scale(1);    opacity: 0.6; }
            100% { transform: scale(1.8);  opacity: 0; }
          }

          /* ── animation utility classes ── */
          .animate-pulse-dot      { animation: pulse-dot 1.8s ease-in-out infinite; }
          .animate-success-ring   { animation: success-ring 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards; }
          .animate-check          { animation: check-appear 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.2s forwards; opacity: 0; }
          .animate-fade-up        { animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) forwards; }
          .animate-fade-up-1      { animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.08s  forwards; opacity: 0; }
          .animate-fade-up-2      { animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.16s  forwards; opacity: 0; }
          .animate-fade-up-3      { animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.24s  forwards; opacity: 0; }
          .animate-fade-up-4      { animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.32s  forwards; opacity: 0; }
          .animate-slide-up       { animation: slide-up-sm 0.38s cubic-bezier(0.22,1,0.36,1) forwards; }
          .animate-pop            { animation: pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards; }
          .animate-glow-gold      { animation: glow-gold 2.4s ease-in-out infinite; }
          .animate-glow-green     { animation: glow-green 2.4s ease-in-out infinite; }
          .animate-float          { animation: float-gentle 3s ease-in-out infinite; }
          .animate-badge          { animation: badge-pop 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards; }
          .animate-bar-grow       { animation: bar-grow 0.6s cubic-bezier(0.22,1,0.36,1) forwards; }

          /* stagger helpers */
          .stagger-1  { animation-delay: 0.05s;  opacity: 0; }
          .stagger-2  { animation-delay: 0.10s;  opacity: 0; }
          .stagger-3  { animation-delay: 0.15s;  opacity: 0; }
          .stagger-4  { animation-delay: 0.20s;  opacity: 0; }
          .stagger-5  { animation-delay: 0.25s;  opacity: 0; }
          .stagger-6  { animation-delay: 0.30s;  opacity: 0; }

          /* ── ticker ── */
          .ticker-track { display: flex; width: max-content; animation: ticker-scroll 18s linear infinite; }
          .ticker-track:hover { animation-play-state: paused; }

          /* ── interactive element base styles ── */

          /* pressable – tight spring press */
          .pressable {
            transition: transform 0.12s cubic-bezier(0.34,1.56,0.64,1),
                        opacity   0.12s ease;
            -webkit-tap-highlight-color: transparent;
          }
          .pressable:active { transform: scale(0.94); opacity: 0.75; }

          /* card-press – cards that lift subtly */
          .card-press {
            transition: transform 0.18s cubic-bezier(0.22,1,0.36,1),
                        box-shadow 0.18s ease;
            -webkit-tap-highlight-color: transparent;
          }
          .card-press:hover  { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.35); }
          .card-press:active { transform: scale(0.96) translateY(0); box-shadow: none; }

          /* chip – quick spring snap */
          .chip {
            transition: transform 0.15s cubic-bezier(0.34,1.56,0.64,1),
                        background 0.15s ease,
                        border-color 0.15s ease,
                        color 0.15s ease;
            -webkit-tap-highlight-color: transparent;
          }
          .chip:active { transform: scale(0.92); }

          /* icon-btn – circular icon buttons */
          .icon-btn {
            transition: transform 0.15s cubic-bezier(0.34,1.56,0.64,1),
                        background 0.15s ease;
            -webkit-tap-highlight-color: transparent;
            cursor: pointer;
          }
          .icon-btn:hover  { background: rgba(255,255,255,0.06) !important; }
          .icon-btn:active { transform: scale(0.88); }

          /* tab-item */
          .tab-item {
            transition: color 0.18s ease;
            -webkit-tap-highlight-color: transparent;
            cursor: pointer;
          }
          .tab-item:active { transform: scale(0.95); }

          /* btn-gold / btn-green – big CTAs */
          .btn-gold, .btn-green {
            transition: transform 0.15s cubic-bezier(0.34,1.56,0.64,1),
                        opacity   0.15s ease,
                        box-shadow 0.2s ease;
          }
          .btn-gold:hover  { box-shadow: 0 6px 20px rgba(201,168,76,0.3); }
          .btn-gold:active { transform: scale(0.97); opacity: 0.9; }
          .btn-green:hover { box-shadow: 0 6px 20px rgba(52,199,89,0.25); }
          .btn-green:active { transform: scale(0.97); opacity: 0.9; }

          /* input focus glow */
          .input-focus-gold:focus-within {
            border-color: #C9A84C !important;
            box-shadow: 0 0 0 3px rgba(201,168,76,0.14);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .input-focus-green:focus-within {
            border-color: #34C759 !important;
            box-shadow: 0 0 0 3px rgba(52,199,89,0.12);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }

          /* live ping ring */
          .live-ping::before {
            content: '';
            position: absolute;
            inset: -4px;
            border-radius: 50%;
            background: rgba(52,199,89,0.3);
            animation: ring-ping 1.8s ease-out infinite;
          }

          /* shimmer skeleton */
          .shimmer-skeleton {
            background: linear-gradient(90deg, #1C1C1F 25%, #2A2A2F 50%, #1C1C1F 75%);
            background-size: 300% 100%;
            animation: shimmer-card 1.6s ease-in-out infinite;
          }

          /* smooth number */
          .num-animate { transition: all 0.4s cubic-bezier(0.22,1,0.36,1); }

          /* success confetti dot */
          @keyframes confetti-fall {
            0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
            100% { transform: translateY(80px)  rotate(360deg); opacity: 0; }
          }
          .confetti { animation: confetti-fall 1.2s ease-in forwards; }
        `}</style>
        {children}
      </motion.div>
    </div>
  );
}
