
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const EARNINGS_DATA = [
  { month: 'Jan', amount: 5200 },
  { month: 'Feb', amount: 6800 },
  { month: 'Mar', amount: 7500 },
  { month: 'Apr', amount: 8200 },
  { month: 'May', amount: 6000 },
  { month: 'Jun', amount: 9500 },
];

interface CrewDashboardProps {
  setView: (view: string) => void;
  onOpenEngagement?: (partner: string) => void;
}

export const CrewDashboard: React.FC<CrewDashboardProps> = ({ setView, onOpenEngagement }) => {
  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500 pb-24 text-left">
      {/* HEADER */}
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.4em]">Artist Command</span>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Status: Active Service</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tighter">Personnel Pulse</h1>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setView('crew-timeline')}
            className="bg-dark-surface border border-dark-border px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-mota-pink transition-all"
           >
             Update Availability
           </button>
           <button 
            onClick={() => setView('crew-timesheets')}
            className="bg-mota-pink text-dark-base px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-105 transition-all"
           >
             Submit Timesheet
           </button>
        </div>
      </header>

      {/* TOP ROW: VITALS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
        <VitalCard label="YTD Earnings" value="$84,250" trend="+12.4%" subValue="USD Gross" />
        <VitalCard label="Next Payout" value="$3,200" trend="OCT 15" subValue="Vertex VFX / Alpha" color="text-mota-pink" />
        <VitalCard label="Market Pulse" value="HIGH" trend="NUKE" subValue="Demand up 14% in London" color="text-blue-400" />
        <VitalCard label="Academy Credit" value="Level 4" trend="+85xp" subValue="Mastering Unreal 5.4" color="text-emerald-400" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* LEFT: FINANCIALS & MARKET INTEL (8/12) */}
        <div className="col-span-8 space-y-8">
          
          <div className="grid grid-cols-2 gap-8">
             {/* ACTIVE ENGAGEMENT CARD */}
            <div className="bg-dark-surface rounded-3xl border border-dark-border overflow-hidden shadow-2xl flex flex-col">
               <div className="bg-mota-pink p-8 text-dark-base relative overflow-hidden h-48 flex flex-col justify-between">
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                     <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                  </div>
                  <div>
                     <div className="text-[10px] font-black uppercase tracking-[0.3em] mb-2">Current Deployment</div>
                     <h3 className="text-3xl font-oswald font-bold uppercase tracking-tighter leading-none">Project Alpha</h3>
                  </div>
                  <div className="flex justify-between items-end">
                     <div className="space-y-1">
                        <div className="text-[9px] font-black uppercase opacity-60">Lead Supervisor</div>
                        <div className="text-sm font-bold underline">David Chen</div>
                     </div>
                     <div className="text-right">
                        <div className="text-[9px] font-black uppercase opacity-60">Sequence</div>
                        <div className="text-sm font-bold">SQ010 - Hero</div>
                     </div>
                  </div>
               </div>
               <div className="p-8 bg-dark-base/40 space-y-6 flex-1 text-left">
                  <div className="flex justify-between items-center">
                     <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Contract Progress</h4>
                     <span className="text-[10px] font-mono text-gray-500 uppercase">74% Utilized</span>
                  </div>
                  <div className="space-y-4">
                     <div className="h-3 w-full bg-dark-surface rounded-full overflow-hidden border border-dark-border flex">
                        <div className="h-full bg-mota-pink shadow-[0_0_10px_#FF8585]" style={{ width: '74%' }}></div>
                     </div>
                     <div className="flex justify-between text-[9px] font-bold text-gray-600 uppercase tracking-widest">
                        <span>Nov 15</span>
                        <span>Mar 01</span>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => onOpenEngagement?.('Vertex VFX')}
                      className="w-full bg-dark-surface border border-dark-border py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-mota-pink transition-all"
                    >
                      Open Comms
                    </button>
                    <button 
                      onClick={() => setView('crew-timeline')}
                      className="w-full bg-dark-surface border border-dark-border py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-white transition-all"
                    >
                      View Timeline
                    </button>
                  </div>
               </div>
            </div>

            {/* MARKET HEAT SIGNALS */}
            <div className="bg-dark-surface p-8 rounded-3xl border border-dark-border shadow-2xl space-y-6 text-left relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
               <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">Territory Insights</h3>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]"></div>
               </div>
               <div className="space-y-4 relative z-10">
                  <MarketHeatRow hub="London" status="SCARCE" load={92} signal="Tax Update Positive" />
                  <MarketHeatRow hub="Dublin" status="NOMINAL" load={64} signal="Netflix Vol Up" />
                  <MarketHeatRow hub="Vancouver" status="NOMINAL" load={78} signal="Labor Neutral" />
                  <MarketHeatRow hub="Sydney" status="TIGHT" load={88} signal="Disney Post Inbound" />
               </div>
               <div className="pt-4 border-t border-dark-border relative z-10">
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">"Deep Comp skills are currently commanding a 12% premium in London."</p>
               </div>
            </div>
          </div>

          {/* EARNINGS GRAPH */}
          <div className="bg-dark-surface p-8 rounded-3xl border border-dark-border shadow-2xl relative overflow-hidden group text-left">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-oswald font-bold uppercase tracking-tight text-white">Revenue Performance</h3>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Gross Artist Revenue History</p>
              </div>
              <div className="text-right">
                 <div className="text-2xl font-oswald font-bold text-emerald-400">$7,133</div>
                 <div className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Avg Monthly Yield</div>
              </div>
            </div>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={EARNINGS_DATA}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF8585" stopOpacity={0.2}/><stop offset="95%" stopColor="#FF8585" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="month" stroke="#555" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#555" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #3d3d3d', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="amount" stroke="#FF8585" fill="url(#colorRev)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* RIGHT: PROFILE & ACADEMY (4/12) */}
        <div className="col-span-4 space-y-8">
          
          {/* PROFILE CARD */}
          <div className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-mota-pink opacity-[0.03] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-all duration-700"></div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-500 mb-8">Personal Dossier</h3>
            <div className="relative w-40 h-40 mx-auto mb-10">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-dark-base" />
                 <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="464.7" strokeDashoffset="46.4" className="text-mota-pink transition-all duration-1000" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-oswald font-bold text-white tracking-tighter">982</span>
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest">INDEX</span>
               </div>
            </div>
            <h2 className="text-2xl font-oswald font-bold uppercase text-white mb-2">Sarah Jenkins</h2>
            <p className="text-[10px] text-mota-pink font-bold uppercase tracking-widest mb-10">Senior Nuke Compositor (ELITE)</p>
            
            <button 
              onClick={() => setView('crew-profile')}
              className="w-full bg-dark-base border border-dark-border py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:border-mota-pink transition-all shadow-xl"
            >
              Manage Personal Dossier &rarr;
            </button>
          </div>

          {/* ACADEMY BLOCK */}
          <div className="bg-blue-500/5 p-10 rounded-[2.5rem] border border-blue-500/20 shadow-2xl space-y-8 relative overflow-hidden text-left">
             <div className="absolute top-0 right-0 p-6">
                <svg className="w-8 h-8 text-blue-400 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
             </div>
             <div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-400 mb-2">Mota Academy</h3>
                <h4 className="text-xl font-oswald font-bold uppercase tracking-tight text-white">Advanced Learning Path</h4>
             </div>
             <div className="space-y-6">
                <AcademyItem title="Unreal 5.4 for Compositors" date="OCT 12" status="Active" progress={85} />
                <AcademyItem title="BlinkScript Masterclass" date="OCT 24" status="Pending" progress={0} />
             </div>
             <button 
              onClick={() => setView('crew-academy')}
              className="w-full text-center text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 hover:text-white transition-all pt-4"
             >
               Explore Workshops &rarr;
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const VitalCard: React.FC<{ label: string; value: string; trend: string; subValue: string; color?: string }> = ({ label, value, trend, subValue, color = 'text-white' }) => (
  <div className="bg-dark-surface p-7 rounded-[2rem] border border-dark-border shadow-xl hover:border-mota-pink/30 transition-all group text-left">
    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-3">{label}</div>
    <div className={`text-4xl font-oswald font-bold tracking-tight mb-2 group-hover:text-white transition-colors ${color}`}>{value}</div>
    <div className="flex justify-between items-center">
      <div className="text-[11px] text-gray-500 font-medium">{subValue}</div>
      <div className={`text-[10px] font-bold uppercase ${trend.includes('+') ? 'text-emerald-400' : 'text-gray-400'}`}>{trend}</div>
    </div>
  </div>
);

const AcademyItem: React.FC<{ title: string; date: string; status: string; progress: number }> = ({ title, date, status, progress }) => (
  <div className="group cursor-pointer text-left">
    <div className="flex justify-between items-start mb-3">
       <div className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{title}</div>
       <div className="text-[9px] font-mono text-blue-400/60 uppercase">{date}</div>
    </div>
    <div className="h-1 w-full bg-dark-base rounded-full overflow-hidden flex shadow-inner">
       <div className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

const MarketHeatRow: React.FC<{ hub: string; status: string; load: number; signal: string }> = ({ hub, status, load, signal }) => (
  <div className="space-y-1.5 text-left">
     <div className="flex justify-between text-[10px] font-black uppercase tracking-tight">
        <span className="text-gray-400">{hub}</span>
        <span className={load > 85 ? 'text-mota-pink' : 'text-blue-400'}>{status} ({load}%)</span>
     </div>
     <div className="h-1 w-full bg-dark-base rounded-full overflow-hidden flex shadow-inner">
        <div className={`h-full transition-all duration-1000 ${load > 85 ? 'bg-mota-pink' : 'bg-blue-500'}`} style={{ width: `${load}%` }}></div>
     </div>
     <div className="text-[8px] text-gray-600 uppercase font-bold tracking-widest">{signal}</div>
  </div>
);
