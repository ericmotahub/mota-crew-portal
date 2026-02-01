
import React, { useState } from 'react';

type AvailabilityStatus = 'AVAILABLE' | 'BLACKOUT' | 'SPECULATIVE' | 'LOCKED';

interface TimelineBlock {
  weekIndex: number;
  status: AvailabilityStatus;
  label?: string;
}

const WEEKS = Array.from({ length: 12 }).map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + (i * 7));
  return {
    label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    id: i
  };
});

interface CrewTimelineProps {
  setView: (view: string) => void;
}

export const CrewTimeline: React.FC<CrewTimelineProps> = ({ setView }) => {
  const [isPublishing, setIsPublishing] = useState(false);
  
  // Local state for interactive availability
  const [availability, setAvailability] = useState<AvailabilityStatus[]>(
    new Array(12).fill('AVAILABLE')
  );

  const toggleWeek = (index: number) => {
    // Locked weeks (by contract) cannot be toggled manually here
    if (index >= 0 && index <= 7) return; 

    setAvailability(prev => {
      const next = [...prev];
      const current = next[index];
      if (current === 'AVAILABLE') next[index] = 'BLACKOUT';
      else if (current === 'BLACKOUT') next[index] = 'SPECULATIVE';
      else next[index] = 'AVAILABLE';
      return next;
    });
  };

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => setIsPublishing(false), 2000);
  };

  return (
    <div className="p-10 max-w-[1400px] mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.5em]">Temporal Infrastructure</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Global Timeline</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Click weeks to toggle your availability signal for upcoming studio bids.</p>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setView('dashboard')}
            className="bg-dark-surface border border-dark-border px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all"
           >
             Return to Base
           </button>
           <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className="bg-emerald-500 text-dark-base px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
           >
             {isPublishing ? 'Publishing Signal...' : 'Publish Timeline'}
           </button>
        </div>
      </header>

      {/* INTERACTIVE TIMELINE GRID */}
      <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl overflow-hidden relative">
         <div className="flex justify-between items-center mb-12 border-b border-dark-border pb-6">
            <h3 className="text-xl font-oswald font-bold uppercase text-white tracking-tight">12-Week Availability Forecast</h3>
            <div className="flex gap-8">
               <LegendItem color="bg-emerald-500" label="Open to Work" />
               <LegendItem color="bg-mota-pink" label="Contract Locked" />
               <LegendItem color="bg-blue-500" label="Speculative Bid" />
               <LegendItem color="bg-gray-700" label="Blackout / Leave" />
            </div>
         </div>

         <div className="space-y-10">
            {/* ROW 1: CONTRACTED PROJECTS (IMMUTABLE) */}
            <div className="space-y-4">
               <div className="flex items-center gap-4 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  Verified Studio Contracts
               </div>
               <div className="grid grid-cols-12 gap-2 h-16">
                  <div className="col-span-8 bg-mota-pink rounded-2xl flex items-center px-6 shadow-xl shadow-mota-pink/10 relative group">
                     <div className="flex flex-col">
                        <span className="text-[11px] font-black text-dark-base uppercase tracking-widest leading-none mb-1">Project Alpha</span>
                        <span className="text-[9px] font-bold text-dark-base/60 uppercase tracking-tight">Vertex VFX • Senior Compositor</span>
                     </div>
                     <div className="absolute top-2 right-4 opacity-40">
                        <svg className="w-4 h-4 text-dark-base" fill="currentColor" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/></svg>
                     </div>
                  </div>
                  <div className="col-span-4 bg-dark-base/40 border border-dark-border/20 rounded-2xl border-dashed"></div>
               </div>
            </div>

            {/* ROW 2: INTERACTIVE AVAILABILITY PAINTER */}
            <div className="space-y-4">
               <div className="flex items-center gap-4 text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  Availability Signaling
               </div>
               <div className="grid grid-cols-12 gap-2">
                  {WEEKS.map((wk, i) => {
                    const isLocked = i < 8;
                    const status = isLocked ? 'LOCKED' : availability[i];
                    
                    return (
                      <div key={wk.id} className="space-y-3">
                         <div className="text-center text-[8px] font-black text-gray-600 uppercase tracking-tighter">{wk.label}</div>
                         <button 
                          onClick={() => toggleWeek(i)}
                          className={`w-full h-24 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group relative overflow-hidden
                            ${status === 'LOCKED' ? 'bg-mota-pink border-mota-pink/20 cursor-not-allowed opacity-40 grayscale-[0.5]' : ''}
                            ${status === 'AVAILABLE' ? 'bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500 hover:bg-emerald-500/20' : ''}
                            ${status === 'BLACKOUT' ? 'bg-gray-800 border-gray-700 hover:border-white' : ''}
                            ${status === 'SPECULATIVE' ? 'bg-blue-500/10 border-blue-500/40 border-dashed hover:bg-blue-500/20' : ''}
                          `}
                         >
                            {status === 'LOCKED' && <div className="text-[8px] font-black text-dark-base uppercase tracking-tighter">Booked</div>}
                            {status === 'AVAILABLE' && <div className="text-[8px] font-black text-emerald-500 uppercase tracking-tighter">Open</div>}
                            {status === 'BLACKOUT' && <div className="text-[8px] font-black text-gray-500 uppercase tracking-tighter">Leave</div>}
                            {status === 'SPECULATIVE' && <div className="text-[8px] font-black text-blue-400 uppercase tracking-tighter">On Bid</div>}
                            
                            {!isLocked && (
                               <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-[0.03] transition-opacity"></div>
                            )}
                         </button>
                      </div>
                    );
                  })}
               </div>
            </div>
         </div>

         <div className="mt-12 pt-8 border-t border-dark-border flex justify-between items-center bg-dark-base/20 -mx-10 -mb-10 p-10">
            <p className="text-[11px] text-gray-500 font-medium italic max-w-xl leading-relaxed">
              "Updating your timeline signals your status to all Creative Partners. Locked weeks are verified by executed Ledger SOWs."
            </p>
            <div className="flex items-center gap-3 bg-dark-base border border-dark-border px-4 py-2 rounded-xl shadow-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981] animate-pulse"></div>
               <span className="text-[10px] font-bold text-white uppercase tracking-widest">Network Signal: Live</span>
            </div>
         </div>
      </section>

      <div className="grid grid-cols-2 gap-8">
         <div className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6 text-left">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 border-b border-dark-border pb-4">Global Hub Signaling</h3>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">Local candidate status across global production zones.</p>
            <div className="grid grid-cols-2 gap-4">
               <HubToggle label="London Hub" active={true} />
               <HubToggle label="Dublin Hub" active={true} />
               <HubToggle label="Vancouver Hub" active={false} />
               <HubToggle label="Remote (Global)" active={true} />
            </div>
         </div>
         <div className="bg-blue-500/5 p-10 rounded-[2.5rem] border border-blue-500/20 shadow-2xl flex flex-col justify-center text-left space-y-5">
            <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-2 shadow-xl">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight leading-none">Strategic Match Detected</h3>
            <p className="text-sm text-gray-400 font-medium leading-relaxed italic">
               "Netflix's Neon Horizon has a sequence gap starting March 2025 that matches your skill-tags perfectly."
            </p>
            <button 
              onClick={() => setView('crew-discovery')}
              className="text-[10px] font-black uppercase text-blue-400 hover:text-white transition-all pt-4 tracking-widest flex items-center gap-2"
            >
               Go to Match Board <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth={3}/></svg>
            </button>
         </div>
      </div>
    </div>
  );
};

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex items-center gap-3">
     <div className={`w-3 h-3 rounded-md ${color} shadow-sm`}></div>
     <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
  </div>
);

const HubToggle: React.FC<{ label: string; active: boolean }> = ({ label, active }) => (
  <div className="flex justify-between items-center p-5 bg-dark-base border border-dark-border rounded-2xl group hover:border-mota-pink transition-all cursor-pointer shadow-lg">
     <span className="text-[11px] font-black text-white uppercase tracking-tighter">{label}</span>
     <div className={`w-10 h-5 rounded-full p-1 transition-all ${active ? 'bg-emerald-500' : 'bg-gray-700'}`}>
        <div className={`w-3 h-3 bg-white rounded-full transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}></div>
     </div>
  </div>
);
