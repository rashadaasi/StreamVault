import React, { useState, useCallback } from 'react';
import HomeFeed from './pages/HomeFeed.jsx';
import LivePage from './pages/LivePage.jsx';
import VideoPlayer from './pages/VideoPlayer.jsx';
import { CreatorProfile, DiscoverPage, WalletPage, CreatorDashboard } from './pages/OtherPages.jsx';

function Toast({ toasts }) {
  return (
    <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: 'linear-gradient(135deg,#7c3aed,#c084fc)',
          color: '#fff', padding: '10px 16px', borderRadius: 12,
          fontSize: 12, fontWeight: 700, fontFamily: 'monospace',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          animation: 'slideIn 0.3s ease', maxWidth: 240,
        }}>{t.msg}</div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab,    setTab]    = useState('home');
  const [screen, setScreen] = useState({ type: 'feed' });
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((msg) => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  const navigate = (type, data) => setScreen({ type, data });
  const goBack   = () => setScreen({ type: 'feed' });

  const handleUnlock = (video) => {
    addToast(`Unlocking "${video.title}" for ${video.tokens} tokens!`);
  };

  const isSubPage = ['live', 'video', 'creator'].includes(screen.type);

  const renderScreen = () => {
    if (screen.type === 'live')    return <LivePage    creator={screen.data} onBack={goBack} />;
    if (screen.type === 'video')   return <VideoPlayer video={screen.data}   onBack={goBack} onUnlock={handleUnlock} />;
    if (screen.type === 'creator') return (
      <CreatorProfile
        creator={screen.data}
        onBack={goBack}
        onVideoClick={v  => navigate('video', v)}
        onLiveClick={c   => navigate('live',  c)}
      />
    );
    if (tab === 'home')     return <HomeFeed onCreatorClick={c => navigate(c.isLive ? 'live' : 'creator', c)} onVideoClick={v => navigate('video', v)} />;
    if (tab === 'discover') return <DiscoverPage onCreatorClick={c => navigate('creator', c)} />;
    if (tab === 'wallet')   return <WalletPage />;
    if (tab === 'creator')  return <CreatorDashboard />;
    return null;
  };

  const NAV_TABS = [
    { id: 'home',     icon: '⊞', label: 'Home'    },
    { id: 'discover', icon: '◎', label: 'Discover' },
    { id: 'wallet',   icon: '◈', label: 'Wallet'   },
    { id: 'creator',  icon: '⬆', label: 'Studio'   },
  ];

  return (
    <div style={{
      background: '#0a0a14', height: '100vh',
      display: 'flex', flexDirection: 'column',
      width: '100%', maxWidth: 480, margin: '0 auto',
      fontFamily: "'Courier New', Courier, monospace",
      overflow: 'hidden', position: 'relative',
    }}>
      <Toast toasts={toasts} />

      {/* Screen content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {renderScreen()}
      </div>

      {/* Bottom Nav */}
      {!isSubPage && (
        <div style={{ borderTop: '1px solid #1a1a2e', background: '#0a0a14', display: 'flex', padding: '8px 0 12px', flexShrink: 0 }}>
          {NAV_TABS.map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setScreen({ type: 'feed' }); }} style={{
              flex: 1, background: 'none', border: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '6px 0',
            }}>
              <span style={{ fontSize: 18, color: tab === t.id ? '#c084fc' : '#333', transition: 'color 0.2s' }}>{t.icon}</span>
              <span style={{ fontSize: 9, color: tab === t.id ? '#c084fc' : '#333', letterSpacing: 1, fontWeight: tab === t.id ? 800 : 400 }}>{t.label.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
