
import React, { useState, useMemo, useEffect } from 'react';

export type BridgeTab = 'ACTIVE' | 'HISTORY' | 'VAULT' | 'NETWORK';
export type EngagementStage = 'OUTREACH' | 'INTERVIEW' | 'TECHNICAL' | 'OFFER' | 'CONTRACTED';

export interface Message {
  id: string;
  sender: 'YOU' | 'PARTNER';
  text: string;
  timestamp: string;
  type: 'TEXT' | 'OFFER';
  offerData?: {
    show: string;
    role: string;
    rate: string;
    dates: string;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  };
}

export interface EngagementThread {
  id: string;
  partner: string;
  project: string;
  role: string;
  stage: EngagementStage;
  lastUpdate: string;
  messages: Message[];
  unread?: boolean;
}

interface HistoryRecord {
  id: string;
  project: string;
  partner: string;
  role: string;
  dates: string;
  status: 'COMPLETED' | 'TERMINATED';
}

interface VaultDoc {
  id: string;
  name: string;
  type: 'NDA' | 'CONTRACT' | 'TAX' | 'INVOICE';
  project: string;
  date: string;
}

interface Collaborator {
  id: string;
  name: string;
  totalDays: number;
  vibeScore: number; // Artist's rating of the studio
  reputation: string; // Global network status
  pointOfContact: string;
  lastCollab: string;
  location: string;
  specialties: string[];
  description: string;
}

export const MOCK_THREADS: EngagementThread[] = [
  {
    id: 'e1', partner: 'Vertex VFX', project: 'Project Alpha', role: 'Senior Compositor', stage: 'TECHNICAL', lastUpdate: '10m ago', unread: true,
    messages: [
      { id: 'm1', sender: 'PARTNER', timestamp: 'Yesterday', type: 'TEXT', text: "Hi Sarah, the team loved your BlinkScript nodes. Can we jump on a technical sync tomorrow at 4pm?" },
      { id: 'm2', sender: 'YOU', timestamp: '2h ago', type: 'TEXT', text: "Absolutely! I can walk you through the memory-audit sequences and how I optimized the AOV passes." }
    ]
  },
  {
    id: 'e2', partner: 'Ironclad Post', project: 'Untold Legends', role: 'Lead Comp', stage: 'OFFER', lastUpdate: '2h ago',
    messages: [
      { id: 'm3', sender: 'PARTNER', timestamp: 'Today', type: 'TEXT', text: "We've dispatched the formal offer via the Mota Ledger. Looking forward to having you lead the team." },
      { id: 'o1', sender: 'PARTNER', timestamp: '1h ago', type: 'OFFER', text: "Formal Offer Issued", offerData: { show: 'Untold Legends', role: 'Lead Compositor', rate: '$920/day', dates: 'Nov 1 - Mar 30', status: 'PENDING' } }
    ]
  }
];

const MOCK_HISTORY: HistoryRecord[] = [
  { id: 'h1', project: 'Neon Horizon', partner: 'Netflix Studios', role: 'Environment Lead', dates: 'Jan 2024 - June 2024', status: 'COMPLETED' },
  { id: 'h2', project: 'Project Alpha', partner: 'Vertex VFX', role: 'Senior Artist', dates: 'June 2023 - Dec 2023', status: 'COMPLETED' },
  { id: 'h3', project: 'The Void', partner: 'Warner Bros', role: 'Nuke Artist', dates: 'Jan 2023 - May 2023', status: 'COMPLETED' }
];

const MOCK_VAULT: VaultDoc[] = [
  { id: 'd1', name: 'NDA_ProjectAlpha_Executed.pdf', type: 'NDA', project: 'Project Alpha', date: 'Oct 12, 2024' },
  { id: 'd2', name: 'SOW_NeonHorizon_Lead.pdf', type: 'CONTRACT', project: 'Neon Horizon', date: 'Jan 05, 2024' },
  { id: 'd3', name: 'UK_Tax_Residency_2024.pdf', type: 'TAX', project: 'Global', date: 'Jan 01, 2024' }
];

const MOCK_NETWORK: Collaborator[] = [
  { id: 'c1', name: 'Vertex VFX', totalDays: 450, vibeScore: 98, reputation: 'Elite Partner', pointOfContact: 'Sarah Connor', lastCollab: 'Ongoing', location: 'London, Soho', specialties: ['Photoreal Creatures', 'Deep Comp'], description: 'Vertex is our primary high-end partner for complex 65mm feature work.' },
  { id: 'c2', name: 'Netflix Studios', totalDays: 180, vibeScore: 82, reputation: 'Certified', pointOfContact: 'James Miller', lastCollab: 'June 2024', location: 'London / Dublin', specialties: ['Episodic', 'Virtual Prod'], description: 'Primary hub for high-volume episodic content and regional incentive wraps.' },
  { id: 'c3', name: 'Nebula Studios', totalDays: 120, vibeScore: 94, reputation: 'Boutique', pointOfContact: 'Emily Zhang', lastCollab: 'Dec 2023', location: 'Sydney, AU', specialties: ['Animation', 'FX'], description: 'Focused on high-tier animation sequences and bioluminescent rendering.' },
  { id: 'c4', name: 'Ironclad Post', totalDays: 0, vibeScore: 0, reputation: 'New Connection', pointOfContact: 'Alex Parker', lastCollab: 'N/A', location: 'Bristol, UK', specialties: ['Environments', 'Post-Vis'], description: 'New relationship focusing on environment extension projects.' }
];

interface CrewEngagementsProps {
  threads: EngagementThread[];
  setThreads: React.Dispatch<React.SetStateAction<EngagementThread[]>>;
  initialThreadId?: string | null;
}

export const CrewEngagements: React.FC<CrewEngagementsProps> = ({ threads, setThreads, initialThreadId }) => {
  const [activeTab, setActiveTab] = useState<BridgeTab>('ACTIVE');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(initialThreadId || (threads[0]?.id || null));
  const [selectedPartnerId, setSelectedPartnerId] = useState<string | null>(null);
  const [msgInput, setMsgInput] = useState('');
  const [recommendationRequested, setRecommendationRequested] = useState<string[]>([]);

  useEffect(() => {
    if (initialThreadId) {
      setSelectedThreadId(initialThreadId);
      setActiveTab('ACTIVE');
      setSelectedPartnerId(null);
    }
  }, [initialThreadId]);

  const activeThread = useMemo(() => threads.find(t => t.id === selectedThreadId), [selectedThreadId, threads]);
  const activePartner = useMemo(() => MOCK_NETWORK.find(p => p.id === selectedPartnerId), [selectedPartnerId]);

  const handleSendMessage = () => {
    if (!msgInput.trim() || !selectedThreadId) return;
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      sender: 'YOU',
      timestamp: 'Just now',
      type: 'TEXT',
      text: msgInput
    };

    setThreads(prev => prev.map(t => 
      t.id === selectedThreadId 
        ? { ...t, lastUpdate: 'Just now', messages: [...t.messages, newMsg] } 
        : t
    ));
    setMsgInput('');
  };

  const handleAcceptOffer = (threadId: string) => {
    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          stage: 'CONTRACTED' as EngagementStage,
          lastUpdate: 'Just now',
          messages: t.messages.map(m => m.type === 'OFFER' ? { ...m, offerData: { ...m.offerData!, status: 'ACCEPTED' as const } } : m)
        };
      }
      return t;
    }));
  };

  const handleRequestRec = (id: string) => {
    setRecommendationRequested([...recommendationRequested, id]);
  };

  const jumpToPartnerChat = (partnerName: string) => {
    const thread = threads.find(t => t.partner === partnerName);
    if (thread) {
      setSelectedThreadId(thread.id);
      setActiveTab('ACTIVE');
      setSelectedPartnerId(null);
    } else {
      alert(`Initiating new outreach to ${partnerName}... (Demo restricted to existing mock threads)`);
    }
  };

  return (
    <div className="flex h-full bg-dark-base overflow-hidden text-left animate-in fade-in duration-500">
      {/* LEFT NAVIGATION COLUMN */}
      <div className="w-80 border-r border-dark-border bg-dark-base flex flex-col shrink-0">
        <div className="p-8 space-y-6">
          <div className="space-y-1">
             <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em]">The Bridge</span>
             <h2 className="text-3xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Management</h2>
          </div>
          <nav className="space-y-1">
            <BridgeNavButton active={activeTab === 'ACTIVE'} onClick={() => { setActiveTab('ACTIVE'); setSelectedPartnerId(null); }} label="Active Comms" icon="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" badge={threads.filter(t => t.unread).length} />
            <BridgeNavButton active={activeTab === 'HISTORY'} onClick={() => { setActiveTab('HISTORY'); setSelectedPartnerId(null); }} label="Service History" icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            <BridgeNavButton active={activeTab === 'VAULT'} onClick={() => { setActiveTab('VAULT'); setSelectedPartnerId(null); }} label="Document Vault" icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            <BridgeNavButton active={activeTab === 'NETWORK'} onClick={() => { setActiveTab('NETWORK'); setSelectedPartnerId(null); }} label="Partner Network" icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </nav>
        </div>

        {activeTab === 'ACTIVE' && (
          <div className="flex-1 overflow-y-auto custom-scrollbar border-t border-dark-border/40">
            {threads.map(thread => (
              <button 
                key={thread.id} 
                onClick={() => setSelectedThreadId(thread.id)}
                className={`w-full p-6 text-left border-b border-dark-border/30 transition-all ${selectedThreadId === thread.id ? 'bg-emerald-500/5 border-l-4 border-l-emerald-500 shadow-inner' : 'hover:bg-white/5'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold text-white uppercase font-oswald tracking-tight truncate pr-2">{thread.partner}</span>
                  <span className="text-[8px] font-mono text-gray-500 uppercase shrink-0">{thread.lastUpdate}</span>
                </div>
                <div className="text-[9px] text-gray-600 font-black uppercase truncate mb-2">{thread.project}</div>
                <div className="flex justify-between items-center">
                  <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-widest ${
                    thread.stage === 'OFFER' ? 'bg-mota-pink text-dark-base' : 
                    thread.stage === 'CONTRACTED' ? 'bg-emerald-500 text-dark-base' :
                    'bg-dark-base text-gray-500 border border-dark-border'
                  }`}>Stage: {thread.stage}</span>
                  {thread.unread && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981]"></div>}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 flex flex-col bg-dark-base relative overflow-hidden">
        {activeTab === 'ACTIVE' && activeThread ? (
          <div className="flex-1 flex flex-col h-full animate-in slide-in-from-right duration-300">
            <header className="p-8 border-b border-dark-border bg-dark-surface/10 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-dark-base flex items-center justify-center font-oswald font-bold text-3xl shadow-xl">{activeThread.partner.substring(0, 2).toUpperCase()}</div>
                <div>
                   <h2 className="text-3xl font-oswald font-bold uppercase tracking-tight text-white leading-none mb-2">{activeThread.partner}</h2>
                   <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">{activeThread.role} — <span className="text-white">{activeThread.project}</span></span>
                      <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                      <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                        Live Session
                      </span>
                   </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="bg-dark-base border border-dark-border px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">Project Brief</button>
                <button className="bg-dark-base border border-dark-border px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">Audit Hubs</button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-12 space-y-10 custom-scrollbar bg-dark-base/40">
              {activeThread.messages.map(m => (
                <div key={m.id} className={`max-w-[75%] ${m.sender === 'YOU' ? 'self-end' : 'self-start'}`}>
                  {m.type === 'OFFER' ? (
                    <div className="bg-dark-surface border border-mota-pink/50 rounded-[2.5rem] p-10 space-y-8 shadow-[0_0_50px_rgba(255,133,133,0.1)] relative group text-left animate-in zoom-in-95">
                      <div className="flex justify-between items-center border-b border-dark-border/40 pb-6">
                         <span className="text-[10px] font-black uppercase text-mota-pink tracking-[0.4em]">Official Engagement Offer</span>
                         <span className="text-[9px] font-mono text-gray-600 uppercase">REF: VX-{m.id.toUpperCase()}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                        <OfferPoint label="Proposed Role" value={m.offerData?.role || ''} />
                        <OfferPoint label="Day Rate" value={m.offerData?.rate || ''} highlight />
                        <OfferPoint label="Production Dates" value={m.offerData?.dates || ''} />
                        <OfferPoint label="Contract Hub" value="London (Soho)" />
                      </div>
                      <div className="pt-8 border-t border-dark-border/40 flex gap-4">
                        {m.offerData?.status === 'ACCEPTED' ? (
                          <div className="w-full bg-emerald-500/10 border border-emerald-500/50 py-4 rounded-2xl flex items-center justify-center gap-3 text-emerald-400 text-xs font-black uppercase tracking-widest shadow-inner">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth={3} /></svg> Contract Active & Signed
                          </div>
                        ) : (
                          <>
                            <button className="flex-1 bg-dark-base border border-dark-border text-gray-500 py-4 rounded-2xl uppercase text-[10px] font-black tracking-widest hover:text-white transition-all shadow-lg">Decline</button>
                            <button 
                              onClick={() => handleAcceptOffer(activeThread.id)}
                              className="flex-[2] bg-emerald-500 text-dark-base font-black py-4 rounded-2xl uppercase text-[10px] tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all"
                            >
                              Accept & Sign Master SOW
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className={`p-6 rounded-[1.8rem] text-sm leading-relaxed shadow-xl ${m.sender === 'YOU' ? 'bg-emerald-500 text-dark-base rounded-tr-none' : 'bg-dark-surface text-gray-300 rounded-tl-none border border-dark-border'}`}>
                      {m.text}
                      <div className={`text-[9px] mt-4 font-black uppercase tracking-widest ${m.sender === 'YOU' ? 'text-dark-base/50' : 'text-gray-600'}`}>{m.timestamp}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-8 bg-dark-base border-t border-dark-border flex gap-4 shadow-2xl">
              <input 
                type="text" 
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type message..." 
                className="flex-1 h-14 bg-dark-surface border border-dark-border rounded-2xl px-8 text-sm text-white focus:outline-none focus:border-emerald-500 transition-all shadow-inner" 
              />
              <button 
                onClick={handleSendMessage}
                className="h-14 bg-emerald-500 text-dark-base px-12 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl hover:scale-102 transition-all"
              >
                Dispatch
              </button>
            </div>
          </div>
        ) : activeTab === 'HISTORY' ? (
          <div className="p-12 space-y-10 h-full overflow-y-auto custom-scrollbar animate-in slide-in-from-bottom-2">
             <div className="flex justify-between items-end border-b border-dark-border pb-8">
                <div>
                   <h3 className="text-4xl font-oswald font-bold uppercase text-white tracking-tight">Service History</h3>
                   <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-2">Verified Production Ledger</p>
                </div>
                <div className="text-right">
                   <div className="text-2xl font-oswald font-bold text-mota-pink tracking-tight">1,240 Billed Days</div>
                   <div className="text-[9px] text-gray-600 uppercase font-black">Lifetime Studio Service</div>
                </div>
             </div>
             <div className="space-y-4">
                {MOCK_HISTORY.map(h => (
                  <div key={h.id} className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border flex items-center justify-between shadow-2xl group hover:border-mota-pink transition-all">
                     <div className="flex gap-10 items-center">
                        <div className="w-14 h-14 bg-dark-base rounded-2xl border border-dark-border flex items-center justify-center font-oswald text-xl text-gray-600 group-hover:text-mota-pink">
                           {h.partner.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="text-left">
                           <div className="flex items-center gap-3 mb-1">
                              <h4 className="text-xl font-oswald font-bold uppercase text-white tracking-tight group-hover:text-mota-pink transition-colors">{h.project}</h4>
                              <span className="text-[8px] font-black px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">{h.status}</span>
                           </div>
                           <div className="text-[11px] text-gray-500 uppercase font-black tracking-widest">{h.role} — {h.partner}</div>
                        </div>
                     </div>
                     <div className="text-right">
                        <div className="text-sm font-bold text-white uppercase tracking-tighter">{h.dates}</div>
                        <button 
                          onClick={() => handleRequestRec(h.id)}
                          className={`text-[9px] font-black uppercase tracking-widest mt-2 px-3 py-1 rounded transition-all ${recommendationRequested.includes(h.id) ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-mota-pink hover:underline'}`}
                        >
                          {recommendationRequested.includes(h.id) ? 'Request Dispatched' : 'Request Recommendation'}
                        </button>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        ) : activeTab === 'VAULT' ? (
          <div className="p-12 space-y-10 h-full overflow-y-auto custom-scrollbar animate-in slide-in-from-bottom-2">
             <div className="flex justify-between items-end border-b border-dark-border pb-8">
                <div>
                   <h3 className="text-4xl font-oswald font-bold uppercase text-white tracking-tight">Document Vault</h3>
                   <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-2">Encrypted Professional Records</p>
                </div>
                <button className="bg-emerald-500 text-dark-base px-6 py-2.5 rounded-xl text-[10px] font-black uppercase shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all">+ Upload Docs</button>
             </div>
             <div className="grid grid-cols-2 gap-6">
                {MOCK_VAULT.map(doc => (
                  <div key={doc.id} className="bg-dark-surface border border-dark-border rounded-[2.5rem] p-8 flex items-center gap-6 shadow-2xl relative group hover:border-emerald-500 transition-all cursor-pointer">
                     <div className="w-16 h-16 bg-dark-base rounded-2xl border border-dark-border flex items-center justify-center text-gray-600 group-hover:text-emerald-500 transition-all">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth={2}/></svg>
                     </div>
                     <div className="flex-1 min-w-0 text-left">
                        <div className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-1">{doc.type}</div>
                        <div className="text-sm font-bold text-white truncate uppercase tracking-tight leading-tight">{doc.name}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter mt-1">{doc.project} • {doc.date}</div>
                     </div>
                     <button className="p-3 bg-dark-base border border-dark-border rounded-full opacity-0 group-hover:opacity-100 transition-all hover:text-emerald-400 hover:scale-110 active:scale-95 shadow-xl">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeWidth={2}/></svg>
                     </button>
                  </div>
                ))}
             </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col p-12 overflow-y-auto custom-scrollbar animate-in slide-in-from-bottom-2">
             {!selectedPartnerId ? (
               <>
                 <div className="flex justify-between items-end border-b border-dark-border pb-8 mb-10">
                    <div>
                       <h3 className="text-4xl font-oswald font-bold uppercase text-white tracking-tight">Partner Network</h3>
                       <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-2">Verified Collaborator Ecosystem</p>
                    </div>
                    <div className="flex bg-dark-surface p-1 rounded-xl border border-dark-border shadow-inner">
                       <button className="px-5 py-2 bg-emerald-500 text-dark-base rounded-lg text-[9px] font-black uppercase shadow-lg">All Partners</button>
                       <button className="px-5 py-2 text-gray-500 rounded-lg text-[9px] font-black uppercase hover:text-white transition-colors">Reputation Nodes</button>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 gap-6">
                    {MOCK_NETWORK.map(partner => (
                       <div 
                         key={partner.id} 
                         onClick={() => setSelectedPartnerId(partner.id)}
                         className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border flex items-center justify-between shadow-2xl group hover:border-emerald-500 transition-all cursor-pointer"
                       >
                          <div className="flex gap-8 items-center">
                             <div className="w-20 h-20 bg-dark-base rounded-3xl border border-dark-border flex items-center justify-center font-oswald text-3xl font-bold text-gray-600 group-hover:text-emerald-500 transition-all">
                                {partner.name.substring(0, 2).toUpperCase()}
                             </div>
                             <div className="space-y-2 text-left">
                                <div className="flex items-center gap-4">
                                   <h4 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight leading-none">{partner.name}</h4>
                                   <span className="text-[9px] font-black px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">{partner.reputation}</span>
                                </div>
                                <div className="flex items-center gap-6">
                                   <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none">Lead Contact: <span className="text-white">{partner.pointOfContact}</span></div>
                                   <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none">Last Collab: <span className="text-white">{partner.lastCollab}</span></div>
                                </div>
                             </div>
                          </div>

                          <div className="flex items-center gap-12">
                             <div className="text-center">
                                <div className="text-[10px] font-black text-gray-600 uppercase mb-2 tracking-widest">Vibe Score</div>
                                <div className="flex gap-1 justify-center">
                                   {[1, 2, 3, 4, 5].map(star => (
                                      <div key={star} className={`w-1.5 h-1.5 rounded-full ${star <= (partner.vibeScore / 20) ? 'bg-emerald-500 shadow-[0_0_5px_#10b981]' : 'bg-dark-base'}`}></div>
                                   ))}
                                </div>
                                <div className="text-[11px] font-bold text-white mt-2 font-mono">{partner.vibeScore}%</div>
                             </div>
                             <div className="text-right">
                                <div className="text-[10px] font-black text-gray-600 uppercase mb-1 tracking-widest">Total Service</div>
                                <div className="text-2xl font-oswald font-bold text-white tracking-tight leading-none">{partner.totalDays} <span className="text-xs text-gray-600">DAYS</span></div>
                             </div>
                             <button 
                               onClick={(e) => { e.stopPropagation(); jumpToPartnerChat(partner.name); }}
                               className="bg-dark-base border border-dark-border p-4 rounded-2xl text-gray-500 hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-xl group-hover:scale-105 active:scale-95"
                             >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" strokeWidth={2}/></svg>
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
               </>
             ) : (
               <div className="animate-in fade-in slide-in-from-right duration-500 h-full flex flex-col">
                  <header className="flex justify-between items-center mb-12 border-b border-dark-border pb-8">
                     <div className="flex gap-6 items-center">
                        <button onClick={() => setSelectedPartnerId(null)} className="p-3 bg-dark-surface border border-dark-border rounded-full text-gray-400 hover:text-white transition-all shadow-xl">
                           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth={2}/></svg>
                        </button>
                        <div className="w-20 h-20 rounded-3xl bg-emerald-500 text-dark-base flex items-center justify-center font-oswald font-bold text-4xl shadow-2xl">
                           {activePartner?.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="text-left">
                           <h2 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none mb-2">{activePartner?.name}</h2>
                           <div className="flex items-center gap-3">
                              <span className="text-[11px] font-black uppercase text-emerald-400 tracking-[0.2em]">{activePartner?.reputation}</span>
                              <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                              <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">{activePartner?.location}</span>
                           </div>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <button 
                          onClick={() => jumpToPartnerChat(activePartner!.name)}
                          className="bg-mota-pink text-dark-base px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-105 transition-all"
                        >
                          Message Studio
                        </button>
                     </div>
                  </header>

                  <div className="grid grid-cols-12 gap-12 flex-1 pb-20">
                     <div className="col-span-8 space-y-12">
                        <section>
                           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 border-b border-dark-border pb-3 mb-6">Shared Production History</h3>
                           <div className="space-y-4">
                              {MOCK_HISTORY.filter(h => h.partner === activePartner?.name).map(h => (
                                 <div key={h.id} className="bg-dark-surface p-8 rounded-[2rem] border border-dark-border flex justify-between items-center group hover:border-emerald-500 transition-all shadow-xl">
                                    <div className="flex items-center gap-6 text-left">
                                       <div className="w-12 h-12 bg-dark-base rounded-2xl flex items-center justify-center font-oswald font-bold text-gray-600 group-hover:text-emerald-500 transition-colors">SJ</div>
                                       <div>
                                          <div className="text-xl font-oswald font-bold uppercase text-white tracking-tight">{h.project}</div>
                                          <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{h.role} — <span className="text-emerald-400 font-black">{h.status}</span></div>
                                       </div>
                                    </div>
                                    <div className="text-right">
                                       <div className="text-sm font-bold text-white uppercase tracking-tighter font-mono">{h.dates}</div>
                                       <div className="text-[9px] text-gray-600 uppercase font-black mt-1 tracking-widest">Verified on Ledger</div>
                                    </div>
                                 </div>
                              ))}
                              {MOCK_HISTORY.filter(h => h.partner === activePartner?.name).length === 0 && (
                                <div className="p-20 text-center border-2 border-dashed border-dark-border rounded-[2.5rem] opacity-20 bg-dark-base/20">
                                   <p className="text-xs uppercase font-black tracking-widest">No previous verified service history</p>
                                </div>
                              )}
                           </div>
                        </section>

                        <section className="bg-dark-surface/30 p-10 rounded-[2.5rem] border border-dark-border shadow-inner">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 border-b border-dark-border/40 pb-3 mb-6">Studio Core Specialties</h3>
                           <div className="flex flex-wrap gap-4">
                              {activePartner?.specialties.map(s => (
                                <span key={s} className="px-5 py-2.5 bg-dark-base border border-dark-border rounded-xl text-[11px] font-bold text-white uppercase tracking-tight shadow-xl hover:border-emerald-500 transition-all">{s}</span>
                              ))}
                           </div>
                           <p className="text-sm text-gray-400 leading-relaxed mt-10 italic">"{activePartner?.description}"</p>
                        </section>
                     </div>

                     <div className="col-span-4 space-y-8">
                        <div className="bg-dark-surface p-8 rounded-3xl border border-dark-border space-y-6 shadow-2xl">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Artist Analytics</h3>
                           <div className="space-y-6">
                              <StatItem label="Vibe Score" value={`${activePartner?.vibeScore}%`} color="text-emerald-400" />
                              <StatItem label="Total Service Days" value={`${activePartner?.totalDays} Days`} />
                              <StatItem label="Avg Sequence Yield" value="94%" color="text-blue-400" />
                           </div>
                        </div>

                        <div className="bg-dark-surface p-8 rounded-3xl border border-dark-border space-y-6 shadow-2xl">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Facility Key Contacts</h3>
                           <div className="flex items-center gap-5 p-4 bg-dark-base rounded-2xl border border-dark-border shadow-inner">
                              <img src={`https://i.pravatar.cc/100?u=${activePartner?.id}`} className="w-10 h-10 rounded-full grayscale border border-dark-border" />
                              <div className="text-left">
                                 <div className="text-sm font-bold text-white uppercase font-oswald">{activePartner?.pointOfContact}</div>
                                 <div className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Global Talent Lead</div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const BridgeNavButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: string; badge?: number }> = ({ active, onClick, label, icon, badge }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all ${active ? 'bg-dark-surface border border-dark-border shadow-xl text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
  >
    <div className="flex items-center gap-4">
      <svg className={`w-5 h-5 ${active ? 'text-emerald-500' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
      <span className="text-[11px] font-black uppercase tracking-widest leading-none">{label}</span>
    </div>
    {badge ? (
      <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.3)] animate-pulse">{badge}</span>
    ) : null}
  </button>
);

const OfferPoint: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="text-left">
    <div className="text-[9px] text-gray-600 uppercase font-black mb-1 tracking-widest leading-none">{label}</div>
    <div className={`text-xl font-oswald font-bold uppercase tracking-tight leading-tight ${highlight ? 'text-emerald-400' : 'text-white'}`}>{value}</div>
  </div>
);

const StatItem: React.FC<{ label: string; value: string; color?: string }> = ({ label, value, color = "text-white" }) => (
  <div className="text-left border-b border-dark-border/40 pb-4 last:border-0 last:pb-0">
     <div className="text-[9px] text-gray-600 font-black uppercase tracking-widest mb-1 leading-none">{label}</div>
     <div className={`text-3xl font-oswald font-bold leading-tight ${color}`}>{value}</div>
  </div>
);
