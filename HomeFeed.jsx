import React, { useState } from 'react';
import { CREATORS, VIDEOS, fmt, fmtTokens } from '../data.js';

function Avatar({ initials, accent, size = 40, live = false }) {
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: `linear-gradient(135deg, ${accent}33, ${accent}66)`,
        border: `2px solid ${accent}88`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.34, fontWeight: 800, color: accent, fontFamily: 'serif',
      }}>{initials}</div>
      {live && <div style={{ position: 'absolute', bottom: -2, right: -2, background: '#ef4444', color: '#fff', fontSize: 7, padding: '1px 4px', borderRadius: 4, fontWeight: 800, border: '1.5px solid #0a0a14' }}>LIVE</div>}
    </div>
  );
}

const CATEGORIES = ['All', 'Fitness', 'Music', 'Art', 'Gaming', 'Dance', 'Comedy'];

export default function HomeFeed({ onCreatorClick, onVideoClick }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const liveCreators = CREATORS.filter(c => c.isLive);
  const filtered = activeCategory === 'All' ? VIDEOS : VIDEOS.filter(v => v.category === activeCategory);

  return (
    <div style={{ overflowY: 'auto', height: '100%', paddingBottom: 20 }}>
      {/* Header */}
      <div style={{ padding: '16px', background: 'linear-gradient(180deg,#0f0a1a,#0a0a14)', borderBottom: '1px solid #1a1a2e' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 900, letterSpacing: 2, background: 'linear-gradient(135deg,#c084fc,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>◈ STREAMVAULT</h1>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 20, padding: '5px 12px', color: '#fbbf24', fontSize: 13, fontWeight: 700 }}>◈ 2,840</span>
        </div>
        <p style={{ margin: 0, color: '#555', fontSize: 11, letterSpacing: 1 }}>Premium Content Platform</p>
      </div>

      {/* Live Now */}
      <div style={{ padding: '14px 16px 0' }}>
        <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px', textTransform: 'uppercase' }}>🔴 Live Now</p>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {liveCreators.map(c => (
            <div key={c.id} onClick={() => onCreatorClick(c)} style={{ flexShrink: 0, cursor: 'pointer', textAlign: 'center', width: 72 }}>
              <Avatar initials={c.avatar} accent={c.accent} size={56} live />
              <p style={{ margin: '6px 0 0', color: '#bbb', fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 72 }}>{c.name.split(' ')[0]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: '12px 16px 0', display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8 }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} style={{
            flexShrink: 0, padding: '5px 14px', borderRadius: 20,
            background: activeCategory === cat ? 'linear-gradient(135deg,#c084fc,#f472b6)' : '#13131f',
            border: `1px solid ${activeCategory === cat ? 'transparent' : '#222'}`,
            color: activeCategory === cat ? '#0a0a14' : '#666',
            fontSize: 11, fontWeight: activeCategory === cat ? 800 : 400,
          }}>{cat}</button>
        ))}
      </div>

      {/* Videos */}
      <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(v => (
          <div key={v.id} onClick={() => onVideoClick(v)} style={{ cursor: 'pointer', background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ background: `linear-gradient(135deg, ${v.thumb}, #0d0d1a)`, height: 140, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 32, opacity: 0.5, filter: `drop-shadow(0 0 12px ${v.accent})` }}>{v.locked ? '🔒' : '▶'}</span>
              <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: 10, padding: '2px 7px', borderRadius: 5 }}>{v.duration}</div>
              {v.locked && (
                <div style={{ position: 'absolute', top: 8, left: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 20, padding: '2px 8px', color: '#fbbf24', fontSize: 11, fontWeight: 700 }}>◈ {v.tokens}</span>
                </div>
              )}
            </div>
            <div style={{ padding: '10px 12px', display: 'flex', gap: 10 }}>
              <Avatar initials={v.avatar} accent={v.accent} size={34} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ margin: '0 0 3px', color: '#ddd', fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.title}</p>
                <p style={{ margin: 0, color: '#555', fontSize: 11 }}>{v.creator} · {fmt(v.views)} views</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
