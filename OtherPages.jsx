import React, { useState } from 'react';
import { CREATORS, VIDEOS, TRANSACTIONS, TOKEN_PACKAGES, fmt, fmtTokens } from '../data.js';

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

// ── CREATOR PROFILE ────────────────────────────────────────────────────
export function CreatorProfile({ creator, onBack, onVideoClick, onLiveClick }) {
  const [subscribed, setSubscribed] = useState(false);
  const creatorVideos = VIDEOS.filter(v => v.handle === creator.handle);

  return (
    <div style={{ overflowY: 'auto', height: '100%' }}>
      <div style={{ background: `linear-gradient(135deg, ${creator.banner}, #0a0a14)`, height: 100, position: 'relative' }}>
        <button onClick={onBack} style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', borderRadius: 8, padding: '6px 10px', fontSize: 14 }}>←</button>
      </div>

      <div style={{ padding: '0 16px 16px', marginTop: -30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
          <Avatar initials={creator.avatar} accent={creator.accent} size={64} live={creator.isLive} />
          <div style={{ display: 'flex', gap: 8 }}>
            {creator.isLive && (
              <button onClick={() => onLiveClick(creator)} style={{ padding: '8px 16px', background: '#ef4444', border: 'none', borderRadius: 20, color: '#fff', fontSize: 11, fontWeight: 800, animation: 'pulse 2s infinite' }}>● JOIN LIVE</button>
            )}
            <button onClick={() => setSubscribed(!subscribed)} style={{
              padding: '8px 16px', borderRadius: 20, border: 'none',
              background: subscribed ? '#1a1a2e' : `linear-gradient(135deg, ${creator.accent}cc, ${creator.accent})`,
              color: subscribed ? creator.accent : '#0a0a14', fontSize: 11, fontWeight: 800,
              border: subscribed ? `1px solid ${creator.accent}44` : 'none',
            }}>{subscribed ? '✓ Subscribed' : 'Subscribe'}</button>
          </div>
        </div>

        <h2 style={{ margin: '0 0 2px', color: '#fff', fontSize: 18, fontWeight: 800 }}>{creator.name}</h2>
        <p style={{ margin: '0 0 12px', color: '#555', fontSize: 12 }}>{creator.handle} · {creator.category}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
          {[
            { label: 'Subscribers', value: fmt(creator.subscribers) },
            { label: 'Tier',        value: creator.tier             },
            { label: 'Tokens',      value: fmtTokens(creator.tokens) + ' ◈' },
          ].map(s => (
            <div key={s.label} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 3px', color: creator.accent, fontSize: 15, fontWeight: 800 }}>{s.value}</p>
              <p style={{ margin: 0, color: '#555', fontSize: 9, letterSpacing: 1 }}>{s.label.toUpperCase()}</p>
            </div>
          ))}
        </div>

        <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px' }}>VIDEOS</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {creatorVideos.map(v => (
            <div key={v.id} onClick={() => onVideoClick(v)} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 12, padding: '10px 12px', display: 'flex', gap: 10, cursor: 'pointer', alignItems: 'center' }}>
              <div style={{ width: 56, height: 40, borderRadius: 8, background: `linear-gradient(135deg,${v.thumb},#0a0a14)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16 }}>{v.locked ? '🔒' : '▶'}</div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ margin: '0 0 2px', color: '#ccc', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.title}</p>
                <p style={{ margin: 0, color: '#555', fontSize: 10 }}>{fmt(v.views)} views · {v.duration}</p>
              </div>
              {v.locked && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 20, padding: '2px 8px', color: '#fbbf24', fontSize: 11, fontWeight: 700 }}>◈ {v.tokens}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── DISCOVER PAGE ──────────────────────────────────────────────────────
export function DiscoverPage({ onCreatorClick }) {
  const sorted = [...CREATORS].sort((a, b) => b.subscribers - a.subscribers);
  return (
    <div style={{ overflowY: 'auto', height: '100%', padding: '16px' }}>
      <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 14px' }}>TOP CREATORS</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {sorted.map((c, i) => (
          <div key={c.id} onClick={() => onCreatorClick(c)} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 14, padding: '12px 14px', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: '#333', fontSize: 14, fontWeight: 800, width: 20 }}>#{i + 1}</span>
            <Avatar initials={c.avatar} accent={c.accent} size={44} live={c.isLive} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: '0 0 3px', color: '#fff', fontSize: 13, fontWeight: 700 }}>{c.name}</p>
              <p style={{ margin: 0, color: '#555', fontSize: 11 }}>{c.handle} · {c.category}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: '0 0 3px', color: c.accent, fontSize: 12, fontWeight: 700 }}>{fmt(c.subscribers)}</p>
              <span style={{
                background: c.tier === 'Diamond' ? 'rgba(125,211,252,0.1)' : c.tier === 'Gold' ? 'rgba(251,191,36,0.1)' : 'rgba(156,163,175,0.1)',
                color: c.tier === 'Diamond' ? '#7dd3fc' : c.tier === 'Gold' ? '#fbbf24' : '#9ca3af',
                fontSize: 9, padding: '2px 7px', borderRadius: 10,
              }}>{c.tier}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── WALLET PAGE ────────────────────────────────────────────────────────
export function WalletPage() {
  const [tokens]   = useState(2840);
  const [showBuy, setShowBuy] = useState(false);

  return (
    <div style={{ overflowY: 'auto', height: '100%', padding: '16px' }}>
      {/* Balance */}
      <div style={{ background: 'linear-gradient(135deg,#1a0f2e,#0f1a2e)', border: '1px solid #c084fc33', borderRadius: 20, padding: '20px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 120, height: 120, borderRadius: '50%', background: 'rgba(192,132,252,0.06)', filter: 'blur(30px)' }} />
        <p style={{ color: '#666', fontSize: 10, letterSpacing: 2, margin: '0 0 6px' }}>TOTAL BALANCE</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
          <span style={{ color: '#fbbf24', fontSize: 36, fontWeight: 900 }}>◈</span>
          <span style={{ color: '#fff', fontSize: 36, fontWeight: 900 }}>{tokens.toLocaleString()}</span>
          <span style={{ color: '#555', fontSize: 14 }}>tokens</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setShowBuy(!showBuy)} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', border: 'none', borderRadius: 12, color: '#0a0a14', fontWeight: 800, fontSize: 12 }}>BUY TOKENS</button>
          <button style={{ flex: 1, padding: '10px', background: '#13131f', border: '1px solid #222', borderRadius: 12, color: '#888', fontSize: 12 }}>WITHDRAW</button>
        </div>
      </div>

      {/* Packages */}
      {showBuy && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px' }}>TOKEN PACKAGES</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {TOKEN_PACKAGES.map(pkg => (
              <div key={pkg.tokens} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 14, padding: '14px', textAlign: 'center', cursor: 'pointer' }}>
                <p style={{ color: '#fbbf24', fontSize: 20, margin: '0 0 2px', fontWeight: 900 }}>◈{pkg.tokens.toLocaleString()}</p>
                {pkg.bonus > 0 && <p style={{ color: '#22c55e', fontSize: 10, margin: '0 0 6px' }}>+{pkg.bonus} bonus!</p>}
                <p style={{ color: '#fff', fontSize: 14, margin: '0 0 10px', fontWeight: 700 }}>${pkg.price}</p>
                <button style={{ width: '100%', padding: '7px', background: 'linear-gradient(135deg,#c084fc,#f472b6)', border: 'none', borderRadius: 8, color: '#0a0a14', fontWeight: 800, fontSize: 11 }}>BUY</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How to Earn */}
      <div style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 14, padding: '14px', marginBottom: 16 }}>
        <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px' }}>HOW TO EARN</p>
        {[
          { icon: '▶', label: 'Watch videos',      tokens: '+15 tokens' },
          { icon: '🔴', label: 'Watch live streams', tokens: '+5/min'    },
          { icon: '⬆', label: 'Upload content',     tokens: '+200 tokens'},
          { icon: '👥', label: 'Refer a friend',     tokens: '+500 tokens'},
          { icon: '📅', label: 'Daily login',        tokens: '+50 tokens' },
        ].map(e => (
          <div key={e.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #12122a' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 14 }}>{e.icon}</span>
              <span style={{ color: '#888', fontSize: 12 }}>{e.label}</span>
            </div>
            <span style={{ color: '#fbbf24', fontSize: 12, fontWeight: 700 }}>{e.tokens}</span>
          </div>
        ))}
      </div>

      {/* Transactions */}
      <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px' }}>RECENT TRANSACTIONS</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {TRANSACTIONS.map(tx => (
          <div key={tx.id} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 10, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 2px', color: '#bbb', fontSize: 12 }}>{tx.desc}</p>
              <p style={{ margin: 0, color: '#444', fontSize: 10 }}>{tx.time}</p>
            </div>
            <span style={{ color: tx.type === 'earn' ? '#22c55e' : '#ef4444', fontSize: 13, fontWeight: 800 }}>
              {tx.type === 'earn' ? '+' : ''}{tx.amount} ◈
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CREATOR DASHBOARD ──────────────────────────────────────────────────
export function CreatorDashboard() {
  const myCreator = CREATORS[0];
  const myVideos  = VIDEOS.filter(v => v.handle === myCreator.handle);
  const [uploading, setUploading]   = useState(false);
  const [uploadDone, setUploadDone] = useState(false);

  const startUpload = () => {
    setUploading(true);
    setTimeout(() => { setUploading(false); setUploadDone(true); }, 3000);
    setTimeout(() => setUploadDone(false), 6000);
  };

  return (
    <div style={{ overflowY: 'auto', height: '100%', padding: '16px' }}>
      <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 14px' }}>CREATOR DASHBOARD</p>

      {/* Earnings */}
      <div style={{ background: 'linear-gradient(135deg,#0f1a0a,#0a0f0a)', border: '1px solid #22c55e33', borderRadius: 18, padding: '18px', marginBottom: 14 }}>
        <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 4px' }}>THIS MONTH EARNINGS</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 14 }}>
          <span style={{ color: '#22c55e', fontSize: 32, fontWeight: 900 }}>◈ {fmtTokens(myCreator.tokens)}</span>
          <span style={{ color: '#555', fontSize: 12 }}>≈ $284.00</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
            { label: 'Subscribers', val: fmt(myCreator.subscribers) },
            { label: 'Videos',      val: myVideos.length            },
            { label: 'Tip Income',  val: '◈4.2K'                   },
          ].map(s => (
            <div key={s.label} style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 10, padding: '8px', textAlign: 'center' }}>
              <p style={{ color: '#22c55e', fontSize: 15, margin: '0 0 2px', fontWeight: 800 }}>{s.val}</p>
              <p style={{ color: '#555', fontSize: 9, margin: 0, letterSpacing: 1 }}>{s.label.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upload */}
      <div style={{ background: '#0d0d1a', border: '1px dashed #1a1a2e', borderRadius: 14, padding: '20px', marginBottom: 14, textAlign: 'center' }}>
        {uploadDone ? (
          <div>
            <p style={{ fontSize: 32, margin: '0 0 8px' }}>✅</p>
            <p style={{ color: '#22c55e', fontSize: 13, fontWeight: 700, margin: '0 0 4px' }}>Upload Successful!</p>
            <p style={{ color: '#555', fontSize: 11, margin: 0 }}>+200 tokens earned ◈</p>
          </div>
        ) : uploading ? (
          <div>
            <p style={{ fontSize: 28, margin: '0 0 10px', animation: 'pulse 1s infinite' }}>⬆</p>
            <p style={{ color: '#bbb', fontSize: 13, margin: '0 0 10px' }}>Uploading...</p>
            <div style={{ height: 4, background: '#1a1a2e', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: 'linear-gradient(90deg,#c084fc,#f472b6)', borderRadius: 4, animation: 'loading 1s infinite' }} />
            </div>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: 28, margin: '0 0 8px', opacity: 0.4 }}>📹</p>
            <p style={{ color: '#666', fontSize: 13, margin: '0 0 12px' }}>Upload new content</p>
            <button onClick={startUpload} style={{ padding: '10px 24px', background: 'linear-gradient(135deg,#c084fc,#f472b6)', border: 'none', borderRadius: 20, color: '#0a0a14', fontWeight: 800, fontSize: 12 }}>+ UPLOAD VIDEO</button>
          </div>
        )}
      </div>

      {/* Go Live */}
      <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid #ef444433', borderRadius: 14, padding: '14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ color: '#fff', fontSize: 13, fontWeight: 700, margin: '0 0 3px' }}>Go Live Now</p>
          <p style={{ color: '#555', fontSize: 11, margin: 0 }}>Earn ◈5 tokens per viewer/min</p>
        </div>
        <button style={{ padding: '10px 18px', background: '#ef4444', border: 'none', borderRadius: 20, color: '#fff', fontWeight: 800, fontSize: 12, animation: 'pulse 2s infinite' }}>● GO LIVE</button>
      </div>

      {/* My Videos */}
      <p style={{ color: '#555', fontSize: 10, letterSpacing: 2, margin: '0 0 10px' }}>MY VIDEOS</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {myVideos.map(v => (
          <div key={v.id} style={{ background: '#0d0d1a', border: '1px solid #1a1a2e', borderRadius: 12, padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 44, height: 32, borderRadius: 6, background: `linear-gradient(135deg,${v.thumb},#0a0a14)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{v.locked ? '🔒' : '▶'}</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <p style={{ margin: '0 0 2px', color: '#ccc', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.title}</p>
              <p style={{ margin: 0, color: '#555', fontSize: 10 }}>♥ {fmt(v.likes)} · 👁 {fmt(v.views)}</p>
            </div>
            {v.locked && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 20, padding: '2px 8px', color: '#fbbf24', fontSize: 11, fontWeight: 700 }}>◈ {v.tokens}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
