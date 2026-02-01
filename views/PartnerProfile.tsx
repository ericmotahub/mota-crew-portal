
import React, { useState } from 'react';

interface StudioData {
  name: string;
  tagline: string;
  description: string;
  hubs: { location: string; totalFte: number; bookedPercent: number; rebateRate: string }[];
  leadership: { name: string; role: string; bio: string }[];
  specialties: string[];
  credits: { title: string; studio: string; year: string }[];
  tech: {
    cloudRender: string;
    pipelineVer: string;
    storageTotal: string;
    connectivity: string;
  };
  sustainability: {
    carbonScore: number;
    renewablePct: number;
    certification: string;
  };
}

const INITIAL_DATA: StudioData = {
  name: "Vertex VFX",
  tagline: "Global Visual Effects Infrastructure & Creative Artistry",
  description: "Vertex VFX is a premier global visual effects studio with primary hubs in London, Dublin, and Los Angeles. We specialize in photoreal creature work, massive-scale environment simulations, and high-end compositing for major streaming platforms and theatrical releases.",
  hubs: [
    { location: "London (Soho)", totalFte: 185, bookedPercent: 92, rebateRate: "34%" },
    { location: "Dublin (IE)", totalFte: 120, bookedPercent: 64, rebateRate: "32-34%" },
    { location: "Los Angeles (CA)", totalFte: 65, bookedPercent: 78, rebateRate: "20-25%" }
  ],
  leadership: [
    { name: "Sarah Connor", role: "Head of Studio (Global)", bio: "20+ years in VFX management." },
    { name: "James Miller", role: "VFX Supervisor (LA/UK)", bio: "Oscar-winning creative lead." },
    { name: "Emily Zhang", role: "Head of Production (IE)", bio: "Specialist in regional incentives." }
  ],
  specialties: ["Photoreal Creatures", "Unreal Engine 5.4", "Complex FX Sims", "Global Tax Optimization", "Deep Compositing"],
  credits: [
    { title: "Project Alpha", studio: "Sony Pictures", year: "2024" },
    { title: "Neon Horizon", studio: "Netflix", year: "2024" },
    { title: "The Void", studio: "Warner Bros.", year: "2025" }
  ],
  tech: {
    cloudRender: "4,000 Nodes (AWS/Azure Hybrid)",
    pipelineVer: "Mota-Core v2.1 (OpenUSD Native)",
    storageTotal: "8.2PB TIER-1 Flash",
    connectivity: "100GbE Optical Backbone"
  },
  sustainability: {
    carbonScore: 84,
    renewablePct: 78,
    certification: "LEED GOLD Certified Hubs"
  }
};

export const PartnerProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [studioData, setStudioData] = useState<StudioData>(INITIAL_DATA);
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setIsEditing(false);
    }, 1500);
  };

  if (!isEditing) {
    return (
      <div className="p-10 max-w-[1600px] mx-auto animate-in fade-in duration-700 text-left pb-40">
        <header className="flex justify-between items-center mb-12 bg-dark-surface/50 p-8 rounded-3xl border border-dark-border backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
            <div>
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Facility Intelligence Dossier</span>
               <div className="text-[11px] text-emerald-400 font-bold uppercase tracking-widest mt-1">Status: High Visibility / Strategic Partner</div>
            </div>
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="px-10 py-3 bg-mota-pink text-dark-base rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-105 transition-all"
          >
            Update Command Data
          </button>
        </header>

        <div className="grid grid-cols-12 gap-12">
           <div className="col-span-8 space-y-16">
              
              <section className="relative h-[400px] rounded-[3rem] overflow-hidden border border-dark-border shadow-[0_0_100px_rgba(0,0,0,0.5)] group">
                 <img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover grayscale opacity-20 group-hover:scale-105 transition-all duration-[30s]" alt="Studio Cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/40 to-transparent"></div>
                 <div className="absolute bottom-12 left-12 flex items-end gap-12">
                    <div className="w-56 h-56 bg-white rounded-[4rem] flex items-center justify-center font-oswald text-8xl text-dark-base font-bold shadow-2xl border-[12px] border-dark-surface">VX</div>
                    <div className="pb-6">
                       <h1 className="text-8xl font-oswald font-bold tracking-tighter uppercase leading-none text-white mb-4">{studioData.name}</h1>
                       <div className="flex items-center gap-10">
                          {studioData.hubs.map(h => (
                            <span key={h.location} className="flex items-center gap-3 text-lg font-light text-gray-400 uppercase tracking-widest">
                               <div className="w-2 h-2 bg-mota-pink rounded-full shadow-[0_0_8px_#FF8585]"></div> {h.location.split(' ')[0]}
                            </span>
                          ))}
                       </div>
                    </div>
                 </div>
              </section>

              <section>
                 <h2 className="text-xs font-black uppercase tracking-[0.5em] text-gray-600 mb-8 border-b border-dark-border pb-4">Creative Intent & Pedigree</h2>
                 <p className="text-3xl text-gray-300 leading-relaxed font-light italic max-w-5xl">"{studioData.description}"</p>
              </section>

              <section className="bg-dark-surface/30 p-12 rounded-[3rem] border border-dark-border shadow-2xl space-y-12">
                 <h2 className="text-xs font-black uppercase tracking-[0.5em] text-gray-600 border-b border-dark-border pb-4">Facility Intelligence Infrastructure</h2>
                 <div className="grid grid-cols-2 gap-x-16 gap-y-12">
                    <TechPoint icon="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" label="Compute Topology" value={studioData.tech.cloudRender} />
                    <TechPoint icon="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" label="Pipeline Architecture" value={studioData.tech.pipelineVer} />
                    <TechPoint icon="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" label="Real-time Storage" value={studioData.tech.storageTotal} />
                    <TechPoint icon="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a11 11 0 0115.556 0" label="Global Optical Mesh" value={studioData.tech.connectivity} />
                 </div>
              </section>
           </div>

           <div className="col-span-4 space-y-10">
              <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full -mr-20 -mt-20"></div>
                 <h2 className="text-2xl font-oswald font-bold uppercase tracking-tight text-white mb-12 flex items-center gap-4 border-b border-dark-border pb-4">
                    <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth={2}/></svg>
                    Live Operational Load
                 </h2>
                 <div className="space-y-10">
                    {studioData.hubs.map(hub => (
                      <div key={hub.location} className="space-y-3">
                         <div className="flex justify-between items-end">
                            <div className="text-left">
                               <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{hub.location}</div>
                               <div className="text-sm font-bold text-white uppercase tracking-tight">{hub.totalFte} ACTIVE FTE</div>
                            </div>
                            <div className="text-right">
                               <div className="text-2xl font-oswald font-bold text-emerald-400">{hub.bookedPercent}%</div>
                               <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Load Factor</div>
                            </div>
                         </div>
                         <div className="h-2 w-full bg-dark-base rounded-full overflow-hidden shadow-inner flex">
                            <div className={`h-full transition-all duration-1000 ${hub.bookedPercent > 90 ? 'bg-mota-pink shadow-[0_0_10px_#FF8585]' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'}`} style={{ width: `${hub.bookedPercent}%` }}></div>
                         </div>
                         <div className="flex justify-between text-[9px] font-bold text-gray-600 uppercase tracking-widest">
                            <span>Rebate Target: {hub.rebateRate}</span>
                            <span>Sourcing: Active</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-8">
                 <h2 className="text-xs font-black uppercase tracking-[0.5em] text-gray-600 border-b border-dark-border pb-4">ESG Benchmark Score</h2>
                 <div className="flex justify-between items-center">
                    <div className="text-5xl font-oswald font-bold text-emerald-400">{studioData.sustainability.carbonScore}%</div>
                    <div className="text-right">
                       <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">CERTIFICATION</div>
                       <div className="text-sm font-bold text-white uppercase mt-1">{studioData.sustainability.certification}</div>
                    </div>
                 </div>
                 <p className="text-[11px] text-gray-500 leading-relaxed italic font-medium">"Facility is operating at 78% renewable energy utilization as verified by Mota Green Node."</p>
              </section>

              <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6">
                 <h2 className="text-xs font-black uppercase tracking-[0.5em] text-gray-600 border-b border-dark-border pb-4">Skill Matrix</h2>
                 <div className="flex flex-wrap gap-3">
                    {studioData.specialties.map(s => (
                      <span key={s} className="px-5 py-2.5 bg-dark-base border border-dark-border rounded-2xl text-[11px] font-bold text-white uppercase tracking-tight shadow-xl hover:border-mota-pink transition-all cursor-default">{s}</span>
                    ))}
                 </div>
              </section>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end border-b border-dark-border pb-10">
        <div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight leading-none text-white">Facility Data Entry</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Updating operational architecture to reflect global hub adjustments.</p>
        </div>
        <div className="flex gap-4">
           <button onClick={() => setIsEditing(false)} className="px-8 py-4 bg-dark-surface border border-dark-border rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:border-white transition-all shadow-xl">Abort Changes</button>
           <button onClick={handlePublish} disabled={isPublishing} className="px-12 py-4 bg-mota-pink text-dark-base rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-[1.02] transition-all disabled:opacity-50">{isPublishing ? 'SYNCING TO GLOBAL NODES...' : 'PUBLISH DATA'}</button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-12">
         <section className="bg-dark-surface/40 p-12 rounded-[3rem] border border-dark-border space-y-10 shadow-2xl">
            <h3 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight leading-none border-b border-dark-border pb-6">Facility Technical Specs</h3>
            <div className="grid grid-cols-2 gap-10">
               <FormGroup label="Cloud Render Capacity" value={studioData.tech.cloudRender} onChange={(v) => setStudioData({...studioData, tech: {...studioData.tech, cloudRender: v}})} />
               <FormGroup label="Mota Pipeline Version" value={studioData.tech.pipelineVer} onChange={(v) => setStudioData({...studioData, tech: {...studioData.tech, pipelineVer: v}})} />
               <FormGroup label="Real-time Storage" value={studioData.tech.storageTotal} onChange={(v) => setStudioData({...studioData, tech: {...studioData.tech, storageTotal: v}})} />
               <FormGroup label="Global Connectivity" value={studioData.tech.connectivity} onChange={(v) => setStudioData({...studioData, tech: {...studioData.tech, connectivity: v}})} />
            </div>
         </section>

         <section className="bg-dark-surface/40 p-12 rounded-[3rem] border border-dark-border space-y-10 shadow-2xl">
            <h3 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight leading-none border-b border-dark-border pb-6">Hub Operational Management</h3>
            <div className="space-y-8">
               {studioData.hubs.map((hub, idx) => (
                 <div key={idx} className="grid grid-cols-4 gap-8 p-10 bg-dark-base/40 border border-dark-border rounded-[2rem] relative shadow-xl">
                    <FormGroup label="Hub Location" value={hub.location} onChange={() => {}} />
                    <FormGroup label="Active FTE" value={hub.totalFte} type="number" onChange={() => {}} />
                    <FormGroup label="Booked %" value={hub.bookedPercent} type="number" onChange={() => {}} />
                    <FormGroup label="Rebate Factor" value={hub.rebateRate} onChange={() => {}} />
                 </div>
               ))}
               <button className="w-full py-6 border-2 border-dashed border-dark-border rounded-[2rem] text-[11px] font-black uppercase text-gray-500 hover:border-mota-pink hover:text-mota-pink transition-all bg-dark-base/20 tracking-[0.2em]">+ Add Global Satellite Hub</button>
            </div>
         </section>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const TechPoint: React.FC<{ label: string; value: string; icon: string }> = ({ label, value, icon }) => (
  <div className="flex gap-6 items-start group">
     <div className="w-14 h-14 bg-dark-base rounded-2xl border border-dark-border flex items-center justify-center text-gray-600 group-hover:text-emerald-400 transition-all shadow-xl">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d={icon} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
     </div>
     <div className="text-left">
        <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1 group-hover:text-emerald-500 transition-colors">{label}</div>
        <div className="text-xl font-bold text-white uppercase tracking-tighter leading-tight">{value}</div>
     </div>
  </div>
);

const FormGroup: React.FC<{ label: string; value: any; type?: string; onChange: (v: string) => void }> = ({ label, value, type = 'text', onChange }) => (
  <div className="space-y-3 flex-1 text-left">
    <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] ml-1">{label}</label>
    <input 
      type={type} 
      defaultValue={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-dark-base border border-dark-border rounded-2xl px-6 py-5 text-sm text-white focus:outline-none focus:border-mota-pink transition-all font-medium shadow-inner"
    />
  </div>
);
