
import React, { useState, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, 
  CartesianGrid, Tooltip, BarChart, Bar, Cell, 
  ComposedChart, Line
} from 'recharts';
import { TrackedOpportunity, STATUS_CONFIG } from './PipelineManager';
import { MASTER_DATA } from './BizDevCenter';

const CAPACITY_TIMELINE = [
  { month: 'Oct', London: 92, Dublin: 64, LA: 78, Market: 85 },
  { month: 'Nov', London: 88, Dublin: 70, LA: 82, Market: 80 },
  { month: 'Dec', London: 95, Dublin: 85, LA: 90, Market: 75 },
  { month: 'Jan', London: 60, Dublin: 45, LA: 55, Market: 90 },
  { month: 'Feb', London: 40, Dublin: 30, LA: 25, Market: 95 },
  { month: 'Mar', London: 20, Dublin: 15, LA: 10, Market: 98 },
];

const REVENUE_BURN = [
  { month: 'Oct', awarded: 2.1, speculative: 0.5 },
  { month: 'Nov', awarded: 2.8, speculative: 1.2 },
  { month: 'Dec', awarded: 1.9, speculative: 2.4 },
  { month: 'Jan', awarded: 0.8, speculative: 4.2 },
  { month: 'Feb', awarded: 0.3, speculative: 5.8 },
];

const STUDIO_PENETRATION = [
  { studio: 'Disney', total: 18, vertex: 4 },
  { studio: 'Netflix', total: 42, vertex: 6 },
  { studio: 'Sony', total: 12, vertex: 5 },
  { studio: 'Warner', total: 24, vertex: 2 },
  { studio: 'Apple', total: 15, vertex: 1 },
];

interface PartnerDashboardProps {
  pipeline: TrackedOpportunity[];
  onOpenWorkroom: (id: string) => void;
  setView: (view: string) => void;
}

export const PartnerDashboard: React.FC<PartnerDashboardProps> = ({ pipeline, onOpenWorkroom, setView }) => {
  const currentProjects = pipeline.filter(o => o.status === 'CURRENT_PROJ');
  const activeBids = pipeline.filter(o => o.status === 'ACTIVE_OPP');
  const leadProspects = pipeline.filter(o => o.status === 'LEAD');
  
  const hotLeads = MASTER_DATA.people.filter(p => p.relationship === 'Hot').slice(0, 3);

  return (
    <div className="p-8 max-w-[1750px] mx-auto space-y-8 animate-in fade-in duration-500 pb-24 text-white text-left">
      {/* EXECUTIVE HEADER */}
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.5em]">Vertex Global Infrastructure</span>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Global Studio Operations</span>
          </div>
          <h1 className="text-6xl font-oswald font-bold uppercase tracking-tighter">Command Center</h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('pipeline')}
            className="bg-dark-surface border border-dark-border px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-mota-pink transition-all shadow-xl"
          >
            Pipeline Review
          </button>
          <button 
            onClick={() => setView('biz-dev')}
            className="bg-mota-pink text-dark-base px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-mota-pink/20 hover:scale-[1.02] transition-all"
          >
            Capture Market Opportunity
          </button>
        </div>
      </header>

      {/* TOP ROW: GLOBAL HUB VITALITY */}
      <div className="grid grid-cols-4 gap-6">
        <HubVitalityCard hub="London (Soho)" utilization={92} capacity={185} trend="+12%" status="CRITICAL" color="text-mota-pink" />
        <HubVitalityCard hub="Dublin (IE)" utilization={64} capacity={120} trend="+4%" status="NOMINAL" color="text-blue-400" />
        <HubVitalityCard hub="Los Angeles" utilization={78} capacity={65} trend="STABLE" status="TIGHT" color="text-yellow-500" />
        <HubVitalityCard hub="Global Speculative" utilization={14} capacity={840} trend="SCALING" status="LIQUID" color="text-emerald-400" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* LEFT COLUMN: CORE BUSINESS (8/12) */}
        <div className="col-span-8 space-y-8">
          
          {/* REVENUE BURN & PIPELINE OVERLAY */}
          <div className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
            </div>
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-2xl font-oswald font-bold uppercase tracking-tight text-white">Global Revenue Realization</h3>
                <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-1">Cross-Hub Awarded Burn vs. Speculative Pipeline</p>
              </div>
              <div className="flex gap-8">
                <LegendItem color="bg-mota-pink" label="Awarded Rev" />
                <LegendItem color="bg-blue-500" label="Speculative" />
                <LegendItem color="bg-white" label="Hub Capacity %" isLine />
              </div>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={REVENUE_BURN}>
                  <defs>
                    <linearGradient id="colorAwarded" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF8585" stopOpacity={0.3}/><stop offset="95%" stopColor="#FF8585" stopOpacity={0}/></linearGradient>
                    <linearGradient id="colorSpec" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="month" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" stroke="#666" fontSize={10} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}M`} />
                  <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #3d3d3d', borderRadius: '16px' }} />
                  <Area yAxisId="left" type="monotone" dataKey="awarded" stroke="#FF8585" fill="url(#colorAwarded)" strokeWidth={4} stackId="1" />
                  <Area yAxisId="left" type="monotone" dataKey="speculative" stroke="#3b82f6" fill="url(#colorSpec)" strokeWidth={4} stackId="1" />
                  <Line yAxisId="right" type="monotone" dataKey={(v) => CAPACITY_TIMELINE.find(c => c.month === v.month)?.London} stroke="#fff" strokeWidth={3} strokeDasharray="8 8" name="Capacity" dot={{ r: 4, fill: '#fff' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ACTIVE WAR ROOMS */}
          <div className="grid grid-cols-2 gap-8">
             <section className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500">Live Project Health</h3>
                   <button onClick={() => setView('pipeline')} className="text-[10px] font-black text-mota-pink uppercase hover:underline">All Projects &rarr;</button>
                </div>
                <div className="space-y-4">
                   {currentProjects.slice(0, 2).map(p => (
                     <div key={p.id} onClick={() => onOpenWorkroom(p.id)} className="p-5 bg-dark-base rounded-2xl border border-dark-border hover:border-mota-pink transition-all cursor-pointer group flex justify-between items-center shadow-lg">
                        <div>
                           <div className="text-lg font-oswald font-bold uppercase text-white group-hover:text-mota-pink transition-colors tracking-tight">{p.entityName}</div>
                           <div className="text-[9px] text-gray-500 uppercase font-black tracking-widest mt-1">Margin: <span className="text-emerald-400">32.4%</span> • UK Hub</div>
                        </div>
                        <div className="text-right">
                           <div className="text-sm font-bold text-white uppercase tracking-tighter">{p.value}</div>
                           <div className="w-20 h-1 bg-dark-surface rounded-full mt-2 overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: '74%' }}></div></div>
                        </div>
                     </div>
                   ))}
                </div>
             </section>

             <section className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500">Facility ESG Rating</h3>
                   <span className="text-emerald-400 font-bold text-xs">LEED GOLD</span>
                </div>
                <div className="bg-dark-base/50 p-6 rounded-3xl space-y-6 border border-dark-border">
                   <StatRow label="Carbon Yield (Month)" value="420kg CO2e" trend="-4%" />
                   <StatRow label="Renewable Mix" value="84%" trend="+12%" />
                   <StatRow label="Resource Efficiency" value="98.2%" trend="STABLE" />
                </div>
             </section>
          </div>
        </div>

        {/* RIGHT COLUMN: EXECUTIVE INTEL (4/12) */}
        <div className="col-span-4 space-y-8">
          
          {/* FINANCIAL VITALS */}
          <div className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-8">
             <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 border-b border-dark-border pb-3">Financial Vitals</h3>
             <div className="space-y-6">
                <KPIRow label="Weighted Pipeline" value="$14.2M" sub="Target: $12.5M" color="text-white" />
                <KPIRow label="Unbilled WIP (30d)" value="$4.8M" sub="Verified Actuals" color="text-mota-pink" />
                <KPIRow label="Pending Rebate" value="$1.12M" sub="UK/IE Capture" color="text-emerald-400" />
             </div>
             <button className="w-full bg-dark-base border border-dark-border py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:border-mota-pink transition-all shadow-xl">
               Download Operational Audit
             </button>
          </div>

          {/* AI MARKET SIGNALS */}
          <div className="bg-blue-500/5 p-8 rounded-[2.5rem] border border-blue-500/20 shadow-2xl space-y-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-20">
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth={2}/></svg>
             </div>
             <div>
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-blue-400 mb-2">Market Intelligence</h3>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]"></div>
             </div>
             <div className="space-y-4">
                <MarketSignal desc="Netflix shifting environment volume to Dublin Hub for Q1 2025." urgency="HIGH" />
                <MarketSignal desc="Disney seeking long-term capacity reservation for 2026 tentpoles." urgency="MED" />
                <MarketSignal desc="UK Labor threshold update: AVEC uplift criteria adjusted." urgency="INFO" />
             </div>
             <button onClick={() => setView('biz-dev')} className="text-[10px] font-black uppercase text-blue-400 hover:text-white transition-all pt-4 block tracking-[0.2em]">Explore Slate Logic &rarr;</button>
          </div>

          {/* STRATEGIC CONTACTS */}
          <div className="bg-dark-surface p-8 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6">
             <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 border-b border-dark-border pb-3">Active Champions</h3>
             <div className="space-y-4">
                {hotLeads.map(lead => (
                  <div key={lead.id} onClick={() => setView('biz-dev')} className="flex items-center gap-4 p-3 bg-dark-base/40 rounded-2xl border border-dark-border hover:border-mota-pink transition-all cursor-pointer group">
                     <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white text-xs shadow-lg">{lead.name[0]}</div>
                     <div>
                        <div className="text-sm font-bold text-white group-hover:text-mota-pink transition-colors uppercase font-oswald">{lead.name}</div>
                        <div className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{lead.company} • {lead.title}</div>
                     </div>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const HubVitalityCard: React.FC<{ hub: string; utilization: number; capacity: number; trend: string; status: string; color: string }> = ({ hub, utilization, capacity, trend, status, color }) => (
  <div className="bg-dark-surface p-7 rounded-[2rem] border border-dark-border shadow-xl hover:border-mota-pink/30 transition-all group text-left relative overflow-hidden">
     <div className="flex justify-between items-start mb-4">
        <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{hub}</div>
        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${color.replace('text', 'bg')}/10 ${color.replace('text', 'border')}/30 ${color}`}>{status}</span>
     </div>
     <div className={`text-4xl font-oswald font-bold tracking-tight mb-1 group-hover:text-white transition-colors ${color}`}>{utilization}%</div>
     <div className="flex justify-between items-center border-t border-dark-border/40 pt-3 mt-3">
        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{capacity} ARTISTS</div>
        <div className={`text-[9px] font-black ${trend === 'STABLE' ? 'text-gray-500' : 'text-emerald-400'}`}>{trend}</div>
     </div>
  </div>
);

const LegendItem: React.FC<{ color: string; label: string; isLine?: boolean }> = ({ color, label, isLine }) => (
  <div className="flex items-center gap-3">
    {isLine ? <div className={`w-5 h-0.5 ${color} shadow-lg`}></div> : <div className={`w-2 h-2 rounded-full ${color} shadow-xl`}></div>}
    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
  </div>
);

const KPIRow: React.FC<{ label: string; value: string; sub: string; color: string }> = ({ label, value, sub, color }) => (
  <div className="flex justify-between items-end border-b border-dark-border/40 pb-4 last:border-0 last:pb-0">
     <div className="text-left">
        <div className="text-[9px] text-gray-600 font-black uppercase tracking-widest mb-1">{label}</div>
        <div className={`text-3xl font-oswald font-bold uppercase tracking-tight ${color}`}>{value}</div>
     </div>
     <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter mb-1">{sub}</div>
  </div>
);

const StatRow: React.FC<{ label: string; value: string; trend: string }> = ({ label, value, trend }) => (
  <div className="flex justify-between items-center text-left">
     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</span>
     <div className="text-right">
        <div className="text-sm font-bold text-white uppercase tracking-tighter leading-none">{value}</div>
        <div className={`text-[8px] font-black uppercase mt-1 ${trend.includes('+') ? 'text-blue-400' : trend === 'STABLE' ? 'text-gray-600' : 'text-emerald-400'}`}>{trend}</div>
     </div>
  </div>
);

const MarketSignal: React.FC<{ desc: string; urgency: 'HIGH' | 'MED' | 'INFO' }> = ({ desc, urgency }) => (
  <div className={`p-4 bg-dark-base rounded-2xl border transition-all ${urgency === 'HIGH' ? 'border-blue-500/40 bg-blue-500/5 shadow-lg shadow-blue-500/5' : 'border-dark-border'}`}>
     <div className="flex items-center gap-3 mb-2">
        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${urgency === 'HIGH' ? 'bg-blue-500 text-dark-base' : 'bg-dark-surface text-gray-500 border border-dark-border'} uppercase tracking-widest`}>{urgency} SIGNAL</span>
     </div>
     <p className="text-[11px] text-gray-400 font-medium leading-relaxed italic">"{desc}"</p>
  </div>
);
