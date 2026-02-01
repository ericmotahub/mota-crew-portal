
import React, { useState, useMemo } from 'react';

type MatchTab = 'DISCOVERY' | 'WATCHLIST';

interface JobMatch {
  id: string;
  title: string;
  creativePartner: string;
  studio: string;
  project: string;
  partnerTier: 'ELITE' | 'CERTIFIED' | 'EMERGING';
  match: number;
  hub: string;
  rate: string;
  postedAt: string;
  tags: string[];
  logic: { skills: number; temporal: number; social: number; };
  description: string;
}

const INITIAL_JOBS: JobMatch[] = [
  { id: '1', title: 'Senior Nuke Artist', creativePartner: 'Vertex VFX', studio: 'Netflix', project: 'Neon Horizon', partnerTier: 'ELITE', match: 98, hub: 'London', rate: '$850/day', postedAt: '2h ago', tags: ['Nuke', 'BlinkScript', 'Deep Comp'], logic: { skills: 100, temporal: 100, social: 90 }, description: "Vertex is scaling for a major cyberpunk series. We need deep-comp experts for memory-auditing sequences." },
  { id: '2', title: 'Compositing Lead', creativePartner: 'Nebula Studios', studio: 'Disney', project: 'Dark Ocean', partnerTier: 'CERTIFIED', match: 94, hub: 'Sydney', rate: '$1,100/day', postedAt: '5h ago', tags: ['Sequence Lead', 'Nuke X', 'Maya Bridge'], logic: { skills: 88, temporal: 100, social: 95 }, description: "Leading a 15-artist team for underwater bioluminescence shots. Primary environment vendor." },
  { id: '3', title: 'LookDev / Lighting', creativePartner: 'Pixel Forge', studio: 'Amazon MGM', project: 'Lost Kingdom', partnerTier: 'CERTIFIED', match: 92, hub: 'London', rate: '$750/day', postedAt: '1d ago', tags: ['Solaris', 'USD', 'Arnold'], logic: { skills: 95, temporal: 80, social: 100 }, description: "Handling USD environment builds for the Ridley Scott epic. Requires architectural lighting skillsets." },
  { id: '4', title: 'FX Technical Director', creativePartner: 'Ironclad Post', studio: 'Sony Pictures', project: 'Untold Legends', partnerTier: 'EMERGING', match: 89, hub: 'London', rate: '$900/day', postedAt: '3h ago', tags: ['Houdini', 'Vex', 'Fluid Sims'], logic: { skills: 92, temporal: 70, social: 85 }, description: "Building custom solvers for high-resolution destruction sequences in an upcoming Sony tentpole." },
  { id: '5', title: 'Environment Lead', creativePartner: 'Framestore', studio: 'Apple TV+', project: 'Foundation S3', partnerTier: 'ELITE', match: 87, hub: 'London', rate: '$1,200/day', postedAt: '6h ago', tags: ['Unreal 5.4', 'Maya', 'USD'], logic: { skills: 85, temporal: 95, social: 100 }, description: "Overseeing massive-scale planetary environments for a prestige sci-fi series." },
  { id: '6', title: 'Senior Generalist', creativePartner: 'ILM', studio: 'Disney+', project: 'The Acolyte S2', partnerTier: 'ELITE', match: 84, hub: 'London', rate: '$950/day', postedAt: '12h ago', tags: ['3ds Max', 'V-Ray', 'Nuke'], logic: { skills: 80, temporal: 85, social: 90 }, description: "Join the legendary Generalist department in London for upcoming Star Wars content." }
];

interface CrewDiscoveryProps {
  onInitiateEngagement?: (job: JobMatch) => void;
}

export const CrewDiscovery: React.FC<CrewDiscoveryProps> = ({ onInitiateEngagement }) => {
  const [activeTab, setActiveTab] = useState<MatchTab>('DISCOVERY');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobMatch | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>(['3']); 
  const [filterHub, setFilterHub] = useState('All');

  const filteredJobs = useMemo(() => {
    return INITIAL_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesHub = filterHub === 'All' || job.hub === filterHub;
      return matchesSearch && matchesHub;
    }).sort((a, b) => b.match - a.match);
  }, [searchQuery, filterHub]);

  const toggleWatchlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWatchlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="p-10 max-w-[1600px] mx-auto space-y-10 animate-in fade-in duration-500 text-left pb-40 relative">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.5em]">The Match Board</span>
             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
             <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Scanning Partner Opportunities</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Job Discovery</h1>
        </div>
        <div className="bg-dark-base p-1 rounded-2xl border border-dark-border flex gap-1 shadow-2xl backdrop-blur-md">
          <button 
            onClick={() => setActiveTab('DISCOVERY')}
            className={`px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'DISCOVERY' ? 'bg-mota-pink text-dark-base shadow-xl' : 'text-gray-500 hover:text-white'}`}
          >
            Matches
          </button>
          <button 
            onClick={() => setActiveTab('WATCHLIST')} 
            className={`px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'WATCHLIST' ? 'bg-mota-pink text-dark-base shadow-xl' : 'text-gray-500 hover:text-white'}`}
          >
            Watchlist ({watchlist.length})
          </button>
        </div>
      </header>

      {activeTab === 'DISCOVERY' ? (
        <div className="grid grid-cols-12 gap-10 items-start animate-in slide-in-from-left duration-500">
          <div className="col-span-3 space-y-8 sticky top-10">
             <section className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-8">
                <div>
                   <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4">Tactical Search</h3>
                   <div className="relative">
                      <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      <input 
                        type="text" placeholder="Search role or tech..." 
                        value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-dark-base border border-dark-border rounded-xl pl-12 pr-4 py-3 text-sm focus:border-mota-pink outline-none transition-all"
                      />
                   </div>
                </div>
                <FilterSection title="Operational Hub" options={['All', 'London', 'Dublin', 'Sydney', 'Vancouver', 'Remote']} value={filterHub} onChange={setFilterHub} />
                <FilterSection title="Partner Tier" options={['All', 'ELITE', 'CERTIFIED', 'EMERGING']} />
             </section>
          </div>
          <div className="col-span-9 space-y-6">
             {filteredJobs.map(job => (
               <MatchCard 
                key={job.id} 
                job={job} 
                onSelect={() => setSelectedJob(job)} 
                isSaved={watchlist.includes(job.id)} 
                onToggleSave={(e) => toggleWatchlist(job.id, e)} 
               />
             ))}
          </div>
        </div>
      ) : (
        <div className="animate-in slide-in-from-bottom duration-500 space-y-8">
           <div className="bg-blue-500/5 p-8 rounded-[2.5rem] border border-blue-500/20 flex items-center justify-between">
              <div className="flex items-center gap-6">
                 <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" strokeWidth={2}/></svg>
                 </div>
                 <div>
                    <h3 className="text-xl font-oswald font-bold uppercase text-white tracking-tight">Active Watchlist</h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Tracking leads for potential engagement</p>
                 </div>
              </div>
              <button onClick={() => setWatchlist([])} className="bg-dark-base border border-dark-border px-8 py-3 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all">Clear All</button>
           </div>
           <div className="grid grid-cols-1 gap-6">
              {INITIAL_JOBS.filter(j => watchlist.includes(j.id)).map(job => (
                <MatchCard 
                  key={job.id} 
                  job={job} 
                  onSelect={() => setSelectedJob(job)} 
                  isSaved={true} 
                  onToggleSave={(e) => toggleWatchlist(job.id, e)} 
                />
              ))}
              {watchlist.length === 0 && (
                <div className="py-40 text-center opacity-20">
                   <svg className="w-20 h-20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" strokeWidth={1}/></svg>
                   <h2 className="text-2xl font-oswald font-bold uppercase tracking-widest">Watchlist Empty</h2>
                </div>
              )}
           </div>
        </div>
      )}

      {selectedJob && (
        <div className="fixed inset-0 z-[200] flex items-center justify-end">
           <div className="absolute inset-0 bg-dark-base/90 backdrop-blur-xl" onClick={() => setSelectedJob(null)}></div>
           <div className="relative w-full max-w-[800px] h-full bg-dark-surface border-l border-dark-border shadow-[0_0_100px_rgba(0,0,0,1)] animate-in slide-in-from-right duration-500 overflow-y-auto custom-scrollbar flex flex-col">
              <header className="p-10 border-b border-dark-border bg-dark-base/50 flex justify-between items-start text-left">
                 <div>
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.4em]">{selectedJob.creativePartner}</span>
                       <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                       <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">End Client: {selectedJob.studio}</span>
                    </div>
                    <h2 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">{selectedJob.title}</h2>
                 </div>
                 <button onClick={() => setSelectedJob(null)} className="p-3 bg-dark-base border border-dark-border rounded-full text-gray-500 hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={2}/></svg>
                 </button>
              </header>

              <div className="p-10 space-y-12 flex-1 text-left">
                 <section className="bg-dark-base/50 p-10 rounded-[2.5rem] border border-dark-border shadow-inner">
                    <div className="flex justify-between items-end mb-10">
                       <h3 className="text-xl font-oswald font-bold uppercase text-white tracking-tight">Mota Match Index</h3>
                       <span className="text-4xl font-oswald font-bold text-mota-pink">{selectedJob.match}%</span>
                    </div>
                    <div className="grid grid-cols-3 gap-8">
                       <MatchBar label="Skill Alignment" value={selectedJob.logic.skills} />
                       <MatchBar label="Temporal Match" value={selectedJob.logic.temporal} />
                       <MatchBar label="Partner History" value={selectedJob.logic.social} />
                    </div>
                 </section>

                 <section className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 border-b border-dark-border pb-3">Operational Brief</h3>
                    <p className="text-lg text-gray-300 leading-relaxed font-light">{selectedJob.description}</p>
                 </section>

                 <section className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 border-b border-dark-border pb-3">Technical Tags</h3>
                    <div className="flex flex-wrap gap-3">
                       {selectedJob.tags.map(t => (
                         <span key={t} className="px-5 py-2 bg-dark-base border border-dark-border rounded-xl text-[11px] font-bold text-white uppercase tracking-tighter">
                           {t}
                         </span>
                       ))}
                    </div>
                 </section>
              </div>

              <div className="p-10 bg-dark-base border-t border-dark-border flex gap-4 shadow-2xl">
                 <button 
                  onClick={(e) => { toggleWatchlist(selectedJob.id, e); setSelectedJob(null); }}
                  className={`flex-1 border py-5 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${watchlist.includes(selectedJob.id) ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-dark-surface border-dark-border text-white hover:border-white'}`}
                 >
                   {watchlist.includes(selectedJob.id) ? 'Saved ✓' : 'Save for later'}
                 </button>
                 <button 
                  onClick={() => onInitiateEngagement?.(selectedJob)}
                  className="flex-1 bg-mota-pink text-dark-base py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-[1.02] transition-all"
                 >
                   Initiate Outreach
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

// --- SUB-COMPONENTS ---

const MatchCard: React.FC<{ job: JobMatch; onSelect: () => void; isSaved: boolean; onToggleSave: (e: any) => void }> = ({ job, onSelect, isSaved, onToggleSave }) => (
  <div 
    onClick={onSelect}
    className="bg-dark-surface border border-dark-border rounded-[2.5rem] hover:border-mota-pink transition-all group flex flex-col shadow-2xl relative overflow-hidden cursor-pointer text-left"
  >
     <div className="p-8 flex items-center justify-between">
        <div className="flex gap-10 items-center">
           <div className="relative">
              <svg className="w-20 h-20 transform -rotate-90">
                 <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-dark-base" />
                 <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="226.2" strokeDashoffset={226.2 - (226.2 * job.match / 100)} className="text-mota-pink transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-xl font-oswald font-bold text-white leading-none">{job.match}%</span>
                 <span className="text-[7px] text-gray-500 font-black uppercase">FIT</span>
              </div>
           </div>
           <div>
              <div className="flex items-center gap-3 mb-1">
                 <h4 className="text-2xl font-oswald font-bold uppercase text-white group-hover:text-mota-pink transition-colors tracking-tight">{job.title}</h4>
                 <span className="text-[9px] font-black uppercase bg-mota-pink/10 text-mota-pink px-2 py-0.5 rounded border border-mota-pink/20">{job.partnerTier} PARTNER</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                 <span className="text-white bg-dark-base px-2 py-1 rounded">Hire by: {job.creativePartner}</span>
                 <span className="w-1 h-1 bg-dark-border rounded-full"></span>
                 <span className="text-blue-400">Project: {job.project}</span>
                 <span className="w-1 h-1 bg-dark-border rounded-full"></span>
                 <span>{job.hub} Hub</span>
              </div>
           </div>
        </div>
        <div className="flex items-center gap-10">
           <div className="text-right">
              <div className="text-2xl font-oswald font-bold text-white tracking-tight">{job.rate}</div>
              <div className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Posted {job.postedAt}</div>
           </div>
           <div className="flex gap-3">
              <button 
                onClick={onToggleSave}
                className={`p-3 rounded-2xl border transition-all ${isSaved ? 'bg-emerald-500 text-dark-base border-emerald-500 shadow-xl shadow-emerald-500/10' : 'bg-dark-base border-dark-border text-gray-500 hover:text-white'}`}
              >
                 <svg className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
              </button>
              <button className="bg-dark-base border border-dark-border px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-mota-pink transition-all shadow-xl group-hover:bg-mota-pink group-hover:text-dark-base">Review Breakdown</button>
           </div>
        </div>
     </div>
     <div className="px-8 pb-6 flex gap-2">
        {job.tags.map(t => (
          <span key={t} className="px-3 py-1 bg-dark-base border border-dark-border rounded-lg text-[9px] font-black text-gray-600 uppercase tracking-tighter group-hover:border-mota-pink/30 group-hover:text-mota-pink transition-all">
            {t}
          </span>
        ))}
     </div>
  </div>
);

const FilterSection: React.FC<{ title: string; options: string[]; value?: string; onChange?: (v: string) => void }> = ({ title, options, value, onChange }) => (
  <div className="space-y-4 text-left">
    <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-widest border-b border-dark-border pb-2">{title}</h3>
    <div className="flex flex-wrap gap-2">
       {options.map(opt => (
         <button 
          key={opt} onClick={() => onChange?.(opt)}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all border ${value === opt ? 'bg-mota-pink text-dark-base border-mota-pink shadow-lg shadow-mota-pink/20' : 'bg-dark-base text-gray-500 border-dark-border hover:border-gray-500'}`}
         >
           {opt}
         </button>
       ))}
    </div>
  </div>
);

const MatchBar: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="space-y-2">
     <div className="flex justify-between text-[9px] font-black text-gray-500 uppercase tracking-widest">
        <span>{label}</span>
        <span className="text-white">{value}%</span>
     </div>
     <div className="h-1.5 w-full bg-dark-surface rounded-full overflow-hidden shadow-inner">
        <div className="h-full bg-mota-pink transition-all duration-1000 shadow-[0_0_8px_#FF8585]" style={{ width: `${value}%` }}></div>
     </div>
  </div>
);
