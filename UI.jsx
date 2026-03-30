import React from 'react';

export function Avatar({ initials, accent, size = 40, live = false }) {
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: `linear-gradient(135deg, ${accent}33, ${accent}66)`,
        border: `2px solid ${accent}88`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.34, fontWeight: 800, color: accent,
        fontFamily: 'serif',
      }}>{initials}</div>
      {live && (
        <div style={{
          position: 'absolute', bottom: -2, right: -2,
          background: '#ef4444', color: '#fff', fontSize: 7,
          padding: '1px 4px', borderRadius: 4, fontWeight: 800,
          fontFamily: 'monospace', letterSpacing: 0.5,
          border: '1.5px solid #0a0a14',
        }}>LIVE</div>
      )}
    </div>
  );
}

export function TokenBadge({ amount, size = 'sm' }) {
  const { fmtTokens } = require('./data.js');
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      background: 'rgba(251,191,36,0.12)',
      border: '1px solid rgba(251,191,36,0.3)',
      borderRadius: 20,
      padding: size === 'sm' ? '2px 8px' : '5px 12px',
      color: '#fbbf24',
      fontSize: size === 'sm' ? 11 : 13,
      fontWeight: 700, fontFamily: 'monospace',
    }}>
      <span style={{ fontSize: size === 'sm' ? 10 : 13 }}>◈</span>
      {amount >= 1000 ? (amount / 1000).toFixed(1) + 'K' : amount}
    </span>
  );
}

export function Toast({ toasts }) {
  return (
    <div style={{
      position: 'fixed', top: 16, right: 16, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background:
            t.type === 'win'  ? 'linear-gradient(135deg,#00aa55,#00ff88)' :
            t.type === 'loss' ? 'linear-gradient(135deg,#aa2233,#ff4455)' :
            t.type === 'call' ? 'linear-gradient(135deg,#007744,#00ff88)' :
                                'linear-gradient(135deg,#7c3aed,#c084fc)',
          color: '#080812',
          padding: '10px 16px', borderRadius: 12,
          fontSize: 12, fontWeight: 700, fontFamily: 'monospace',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          animation: 'slideIn 0.3s ease',
          maxWidth: 240,
        }}>{t.msg}</div>
      ))}
    </div>
  );
}
