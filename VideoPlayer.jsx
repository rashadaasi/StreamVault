import React, { useState } from 'react';
import { fmt } from '../data.js';

function Avatar({ initials, accent, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${accent}33, ${accent}66)`,
      border: `2px solid ${accent}88`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.34, fontWeight: 800, color: accent, fontFamily: 'serif', flexShrink: 0,
    }}>{initials}</div>
  );
}

export default function VideoPlayer({ video, onBack, onUnlock }) {
  const [playing, setPlaying] = useState(false);
  const [liked,   setLiked]   = useState(false);
  const [saved,   setSaved]   = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #1a1a2e', flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#666', fontSize: 20, padding: '0 4px' }}>←</button>
        <p style={{ margin: 0, color: '#fff', fontSize: 13, fontWeight: 700, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{video.title}</p>
      </div>

      {/* Video */}
      <div style={{ background: `linear-gradient(135deg, ${video.thumb}, #0a0a14)`, aspectRatio: '16/9', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {video.locked ? (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🔒</div>
            <p style={{ color: '#fff', fontSize: 14, fontWeight: 700, margin: '0 0 6px' }}>Premium Content</p>
            <p style={{ color: '#666', fontSize: 12, margin: '0 0 14px' }}>Unlock with tokens to watch</p>
            <button onClick={() => onUnlock(video)} style={{
              padding: '10px 24px',
              background: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
              border: 'none', borderRadius: 30, color: '#0a0a14',
              fontWeight: 800, fontSize: 13, cursor: 'pointer',
            }}>◈ Unlock for {video.tokens} tokens</button>
          </div>
        ) : (
          <div onClick={() => setPlaying(!playing)} style={{ cursor: 'pointer', textAlign: 'center' }}>
            <div style={{ fontSize: 52, filter: `drop-shadow(0 0 16px ${video.accent})` }}>{playing ? '⏸' : '▶'}</div>
            {!playing && <p style={{ color: video.accent, fontSize: 11, fontFamily: 'monospace', letterSpacing: 2, marginTop: 6 }}>{video.duration}</p>}
          </div>
        )}
        {!video.locked && (
          <div style={{ position: 'absolute', bottom: 10, right: 10 }}>
            <span style={{ background: 'rgba(0,0,0,0.7)', color: '#fbbf24', fontSize: 10, padding: '3px 8px', borderRadius: 6 }}>◈ +15 tokens earned</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '14px 16px', overflowY: 'auto', flex: 1 }}>
        <p style={{ color: '#fff', fontSize: 15, fontWeight: 700, margin: '0 0 6px' }}>{video.title}</p>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
          <Avatar initials={video.avatar} accent={video.accent} size={32} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, color: '#bbb', fontSize: 12, fontWeight: 700 }}>{video.creator}</p>
            <p style={{ margin: 0, color: '#555', fontSize: 11 }}>{video.handle}</p>
          </div>
          <button style={{ padding: '6px 16px', background: `${video.accent}22`, border: `1px solid ${video.accent}55`, borderRadius: 20, color: video.accent, fontSize: 11, fontWeight: 700 }}>Subscribe</button>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          {[
            { icon: liked ? '♥' : '♡', label: fmt(video.likes + (liked ? 1 : 0)), action: () => setLiked(!liked), active: liked },
            { icon: '↗', label: 'Share', action: () => {}, active: false },
            { icon: saved ? '★' : '☆', label: 'Save', action: () => setSaved(!saved), active: saved },
          ].map(a => (
            <button key={a.label} onClick={a.action} style={{
              flex: 1, padding: '8px', background: a.active ? 'rgba(251,191,36,0.1)' : '#13131f',
              border: `1px solid ${a.active ? '#fbbf2444' : '#222'}`, borderRadius: 10,
              color: a.active ? '#fbbf24' : '#666', fontSize: 12,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}>
              <span style={{ fontSize: 16 }}>{a.icon}</span>
              <span style={{ fontSize: 10 }}>{a.label}</span>
            </button>
          ))}
        </div>

        <div style={{ background: '#0d0d1a', borderRadius: 12, padding: '12px', border: '1px solid #1a1a2e' }}>
          <p style={{ color: '#555', fontSize: 11, margin: '0 0 6px' }}>{fmt(video.views)} views · {video.duration}</p>
          <p style={{ color: '#777', fontSize: 12, lineHeight: 1.6, margin: 0 }}>
            Exclusive content from {video.creator}. Subscribe to get access to all premium videos and live streams. Earn tokens by watching!
          </p>
        </div>
      </div>
    </div>
  );
}
