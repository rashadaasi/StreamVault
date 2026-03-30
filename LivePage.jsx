import React, { useState, useEffect, useRef } from 'react';
import { CHAT_POOL, fmt, fmtTokens } from '../data.js';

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
      {live && <div style={{
        position: 'absolute', bottom: -2, right: -2,
        background: '#ef4444', color: '#fff', fontSize: 7,
        padding: '1px 4px', borderRadius: 4, fontWeight: 800,
        fontFamily: 'monospace', border: '1.5px solid #0a0a14',
      }}>LIVE</div>}
    </div>
  );
}

export default function LivePage({ creator, onBack }) {
  const [messages, setMessages]   = useState(CHAT_POOL.slice(0, 5));
  const [input, setInput]         = useState('');
  const [viewers, setViewers]     = useState(1248);
  const [tipAmt, setTipAmt]       = useState(50);
  const [tipped, setTipped]       = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    const i = setInterval(() => {
      const msg = CHAT_POOL[Math.floor(Math.random() * CHAT_POOL.length)];
      setMessages(m => [...m.slice(-30), { ...msg, id: Date.now() }]);
      setViewers(v => Math.max(100, v + Math.floor(Math.random() * 5) - 2));
    }, 2200);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const sendMsg = () => {
    if (!input.trim()) return;
    setMessages(m => [...m.slice(-30), { user: 'You', msg: input, id: Date.now(), tokens: 0 }]);
    setInput('');
  };

  const sendTip = () => {
    setMessages(m => [...m.slice(-30), { user: 'You', msg: `Sent ${tipAmt} tokens! 🎉`, id: Date.now(), tokens: tipAmt }]);
    setTipped(true);
    setTimeout(() => setTipped(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #1a1a2e', flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#666', fontSize: 20, padding: '0 4px' }}>←</button>
        <Avatar initials={creator.avatar} accent={creator.accent} size={32} live />
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, color: '#fff', fontSize: 13, fontWeight: 700 }}>{creator.name}</p>
          <p style={{ margin: 0, color: '#ef4444', fontSize: 10, fontFamily: 'monospace', animation: 'blink 1.5s infinite' }}>● LIVE · {fmt(viewers)} watching</p>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 20, padding: '2px 8px', color: '#fbbf24', fontSize: 11, fontWeight: 700 }}>
          ◈ {fmtTokens(creator.tokens)}
        </span>
      </div>

      {/* Video Area */}
      <div style={{
        background: `linear-gradient(135deg, ${creator.banner}, #0a0a14)`,
        aspectRatio: '16/9', position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 52, marginBottom: 8, filter: `drop-shadow(0 0 20px ${creator.accent})` }}>▶</div>
          <p style={{ color: creator.accent, fontSize: 12, fontFamily: 'monospace', letterSpacing: 2 }}>LIVE STREAM</p>
        </div>
        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 6 }}>
          <span style={{ background: '#ef4444', color: '#fff', fontSize: 10, padding: '3px 8px', borderRadius: 6, fontWeight: 800, animation: 'pulse 2s infinite' }}>● LIVE</span>
          <span style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 10, padding: '3px 8px', borderRadius: 6 }}>👁 {fmt(viewers)}</span>
        </div>
        <div style={{ position: 'absolute', bottom: 8, right: 8 }}>
          <span style={{ background: 'rgba(0,0,0,0.7)', color: '#fbbf24', fontSize: 10, padding: '3px 8px', borderRadius: 6 }}>◈ Earn tokens while watching!</span>
        </div>
      </div>

      {/* Tips */}
      <div style={{ padding: '8px 12px', borderBottom: '1px solid #1a1a2e', display: 'flex', gap: 5, alignItems: 'center', flexWrap: 'wrap', flexShrink: 0 }}>
        <span style={{ color: '#555', fontSize: 10, letterSpacing: 1 }}>TIP:</span>
        {[20, 50, 100, 200, 500].map(v => (
          <button key={v} onClick={() => setTipAmt(v)} style={{
            padding: '4px 8px', borderRadius: 8,
            background: tipAmt === v ? 'rgba(251,191,36,0.15)' : '#13131f',
            border: `1px solid ${tipAmt === v ? '#fbbf2444' : '#222'}`,
            color: tipAmt === v ? '#fbbf24' : '#666',
            fontSize: 11,
          }}>◈{v}</button>
        ))}
        <button onClick={sendTip} style={{
          padding: '4px 12px', borderRadius: 8, border: 'none',
          background: tipped ? '#22c55e' : `linear-gradient(135deg, ${creator.accent}aa, ${creator.accent})`,
          color: '#0a0a14', fontSize: 11, fontWeight: 800, transition: 'all 0.2s',
        }}>{tipped ? '✓ SENT!' : 'SEND TIP'}</button>
      </div>

      {/* Chat */}
      <div ref={chatRef} style={{ flex: 1, overflowY: 'auto', padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {messages.map((m, i) => (
          <div key={m.id || i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            <span style={{ color: m.user === 'You' ? creator.accent : '#444', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{m.user}</span>
            <span style={{ color: m.tokens > 0 ? '#fbbf24' : '#888', fontSize: 12, lineHeight: 1.4 }}>
              {m.tokens > 0 && <span style={{ color: '#fbbf24', fontWeight: 700 }}>◈{m.tokens} · </span>}
              {m.msg}
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: '10px 12px', borderTop: '1px solid #1a1a2e', display: 'flex', gap: 8, flexShrink: 0 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMsg()}
          placeholder="Send a message..."
          style={{ flex: 1, background: '#13131f', border: '1px solid #222', borderRadius: 10, padding: '8px 12px', color: '#bbb', fontSize: 12 }} />
        <button onClick={sendMsg} style={{ padding: '8px 14px', background: creator.accent, border: 'none', borderRadius: 10, color: '#0a0a14', fontWeight: 800, fontSize: 16 }}>↑</button>
      </div>
    </div>
  );
}
