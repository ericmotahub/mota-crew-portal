
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CrewDashboard } from './views/CrewDashboard';
import { CrewProfile } from './views/CrewProfile';
import { CrewPublicProfile } from './views/CrewPublicProfile';
import { CrewFinance } from './views/CrewFinance';
import { CrewDiscovery } from './views/CrewDiscovery';
import { CrewEngagements, EngagementThread, MOCK_THREADS } from './views/CrewEngagements';
import { CrewAcademy } from './views/CrewAcademy';
import { CrewSocial } from './views/CrewSocial';
import { CrewTimeline } from './views/CrewTimeline';
import { CrewTimesheets } from './views/CrewTimesheets';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<string>('dashboard');
  
  // Crew State: Global Engagements (The Bridge)
  const [crewThreads, setCrewThreads] = useState<EngagementThread[]>(MOCK_THREADS);
  const [targetThreadId, setTargetThreadId] = useState<string | null>(null);

  const handleInitiateCrewEngagement = (job: any) => {
    const existing = crewThreads.find(t => t.partner === job.creativePartner && t.project === job.project);
    if (existing) {
      setTargetThreadId(existing.id);
      setActiveView('crew-engagements');
      return;
    }

    const newId = `e-${Date.now()}`;
    const newThread: EngagementThread = {
      id: newId,
      partner: job.creativePartner,
      project: job.project,
      role: job.title,
      stage: 'OUTREACH',
      lastUpdate: 'Just now',
      unread: false,
      messages: [
        { id: 'm-init', sender: 'YOU', timestamp: 'Just now', type: 'TEXT', text: `Hi ${job.creativePartner} team, I'm reaching out regarding the ${job.title} role for ${job.project} I saw on the Match Board.` }
      ]
    };

    setCrewThreads([newThread, ...crewThreads]);
    setTargetThreadId(newId);
    setActiveView('crew-engagements');
  };

  const handleOpenCrewThread = (partnerName: string) => {
    const thread = crewThreads.find(t => t.partner === partnerName);
    if (thread) {
      setTargetThreadId(thread.id);
      setActiveView('crew-engagements');
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': 
        return <CrewDashboard setView={setActiveView} onOpenEngagement={handleOpenCrewThread} />;
      case 'crew-profile': return <CrewProfile setView={setActiveView} />;
      case 'crew-public-profile': return <CrewPublicProfile setView={setActiveView} />;
      case 'crew-finance': return <CrewFinance />;
      case 'crew-discovery': return <CrewDiscovery onInitiateEngagement={handleInitiateCrewEngagement} />;
      case 'crew-engagements': return <CrewEngagements initialThreadId={targetThreadId} threads={crewThreads} setThreads={setCrewThreads} />;
      case 'crew-academy': return <CrewAcademy />;
      case 'crew-social': return <CrewSocial />;
      case 'crew-timeline': return <CrewTimeline setView={setActiveView} />;
      case 'crew-timesheets': return <CrewTimesheets />;
      default: return <CrewDashboard setView={setActiveView} onOpenEngagement={handleOpenCrewThread} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-base text-white">
      <Layout 
        persona="CREW" 
        activeView={activeView} 
        setView={setActiveView}
      >
        {renderView()}
      </Layout>
    </div>
  );
};

export default App;
