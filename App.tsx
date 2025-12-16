import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeView from './components/HomeView';
import LeaguesView from './components/LeaguesView';
import ForumView from './components/ForumView';
import PremiumView from './components/PremiumView';
import MatchTunnelView from './components/MatchTunnelView';
import { ViewState, Match } from './types';

function App() {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.HOME);
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const handleSubscribe = () => {
    // Simulate payment process
    if (confirm("Demo: Premium aboneliği onaylıyor musunuz? (Kartınızdan çekim yapılmayacaktır)")) {
      setIsPremium(true);
      alert("Tebrikler! Artık AltLig PRO üyesisiniz.");
    }
  };

  const handleOpenTunnel = (match: Match) => {
    setSelectedMatch(match);
    setActiveView(ViewState.MATCH_TUNNEL);
  };

  const renderContent = () => {
    switch (activeView) {
      case ViewState.HOME:
        return <HomeView onNavigate={setActiveView} onOpenTunnel={handleOpenTunnel} />;
      case ViewState.LEAGUES:
        return <LeaguesView />;
      case ViewState.FORUM:
        return <ForumView isPremium={isPremium} />;
      case ViewState.PREMIUM:
        return <PremiumView isPremium={isPremium} onSubscribe={handleSubscribe} />;
      case ViewState.MATCH_TUNNEL:
        return selectedMatch ? (
          <MatchTunnelView 
            match={selectedMatch} 
            onBack={() => setActiveView(ViewState.HOME)} 
            isPremium={isPremium}
          />
        ) : (
          <HomeView onNavigate={setActiveView} onOpenTunnel={handleOpenTunnel} />
        );
      default:
        return <HomeView onNavigate={setActiveView} onOpenTunnel={handleOpenTunnel} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      onNavigate={setActiveView} 
      isPremium={isPremium}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;