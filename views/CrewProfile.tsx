
import React, { useState } from 'react';

interface Credit {
  id: string;
  title: string;
  partner: string;
  studio: string;
  year: string;
  role: string;
  techFeat: string;
  verified: boolean;
}

const INITIAL_CREDITS: Credit[] = [
  { id: 'c1', title: 'Project Alpha', partner: 'Vertex VFX', studio: 'Sony', year: '2024', role: 'Senior Compositor', techFeat: 'BlinkScript node optimization for volumetric passes.', verified: true },
  { id: 'c2', title: 'Neon Horizon', partner: 'Netflix Internal', studio: 'Netflix', year: '2024', role: 'Environment Lead', techFeat: 'Procedural city-builder toolkit deployment in Dublin.', verified: true },
  { id: 'c3', title: 'Dark Ocean', partner: 'Nebula Studios', studio: 'Disney', year: '2023', role: 'Senior Artist', techFeat: 'Sub-surface light scatter shaders for alien bioluminescence.', verified: true }
];

interface CrewProfileProps {
  setView: (view: string) => void;
}

export const CrewProfile: React.FC<CrewProfileProps> = ({ setView }) => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [credits, setCredits] = useState<Credit[]>(INITIAL_CREDITS);

  return (
    <div className="p-10 max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end border-b border-dark-border pb-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
             <div className={`w-2 h-2 rounded-full shadow-[0_0_10px_#fff] ${isAvailable ? 'bg-emerald-500 shadow-emerald-500' : 'bg-gray-500'}`}></div>
             <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em]">Personal Profile Management</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight leading-none text-white">Manage Profile</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Verified by Mota Infrastructure. Organizing {credits.length} global production credits.</p>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setView('crew-public-profile')}
            className="px-8 py-4 bg-dark-surface border border-dark-border rounded-2xl text-[10px] font-black uppercase tracking-widest text-white hover:border-white transition-all shadow-xl"
           >
             View Live Public Page
           </button>
           <button className="px-10 py-4 bg-mota-pink text-dark-base rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 transition-all hover:scale-[1.02]">Sync Changes</button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-8 space-y-16">
          {/* Availability Control */}
          <section className={`p-8 rounded-3xl border transition-all ${isAvailable ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-dark-surface border-dark-border opacity-60'}`}>
             <div className="flex justify-between items-center">
                <div>
                   <h3 className="text-lg font-oswald font-bold uppercase tracking-tight text-white mb-1">Network Visibility Signal</h3>
                   <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">When active, Creative Partners can discover you in strategic searches</p>
                </div>
                <button 
                  onClick={() => setIsAvailable(!isAvailable)}
                  className={`px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${isAvailable ? 'bg-emerald-500 text-dark-base shadow-xl shadow-emerald-500/10' : 'bg-dark-base border border-dark-border text-gray-500'}`}
                >
                  {isAvailable ? 'SIGNAL: ACTIVE' : 'SIGNAL: MASKED'}
                </button>
             </div>
          </section>

          {/* VERIFIED CREDITS / WORK HISTORY */}
          <section className="space-y-8">
             <div className="flex justify-between items-end border-b border-dark-border pb-4">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500">Verified Credit Archive</h2>
                <button className="text-[9px] font-black text-mota-pink uppercase tracking-widest hover:underline">+ Request Verification</button>
             </div>
             <div className="space-y-4">
                {credits.map(credit => (
                  <div key={credit.id} className="bg-dark-surface p-8 rounded-[2rem] border border-dark-border shadow-xl group hover:border-mota-pink transition-all">
                     <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-6">
                           <div className="w-12 h-12 bg-dark-base rounded-2xl flex items-center justify-center font-oswald font-bold text-gray-600 group-hover:text-mota-pink">
                              {credit.year}
                           </div>
                           <div>
                              <h3 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight">{credit.title}</h3>
                              <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{credit.role} — {credit.partner} ({credit.studio})</p>
                           </div>
                        </div>
                        {credit.verified && (
                          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                             <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Verified</span>
                          </div>
                        )}
                     </div>
                     <div className="bg-dark-base/50 p-6 rounded-2xl border border-dark-border">
                        <div className="text-[8px] font-black text-mota-pink uppercase tracking-widest mb-2">Technical Feat / Breakthrough</div>
                        <p className="text-sm text-gray-300 font-medium leading-relaxed italic">"{credit.techFeat}"</p>
                     </div>
                  </div>
                ))}
             </div>
          </section>

          {/* Core Identity Form */}
          <section className="bg-dark-surface/40 p-12 rounded-[2.5rem] border border-dark-border space-y-10 shadow-2xl">
             <div className="flex items-center gap-5 border-b border-dark-border pb-6 mb-6">
                <div className="w-2 h-12 bg-mota-pink rounded-full"></div>
                <h3 className="text-2xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Core Talent DNA</h3>
             </div>
             <div className="grid grid-cols-2 gap-8">
                <FormGroup label="Professional Alias" defaultValue="Sarah Jenkins" />
                <FormGroup label="Primary Tier" defaultValue="Senior Nuke Compositor" />
                <FormGroup label="Contractual Hub" defaultValue="London, Soho" />
                <FormGroup label="Day Rate Benchmark (USD)" defaultValue="$650" />
             </div>
          </section>
        </div>

        {/* Sidebar Controls */}
        <div className="col-span-4 space-y-10">
           <section className="bg-dark-surface/40 p-10 rounded-[2.5rem] border border-dark-border space-y-8 shadow-2xl">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 border-b border-dark-border pb-3">Operational Meta-Tags</h3>
              <div className="flex flex-wrap gap-3">
                 {['Deep Comp', 'BlinkScript', 'Gizmo Dev', 'Python', 'OCIO', 'Unreal 5.4'].map(tag => (
                   <div key={tag} className="px-4 py-2 bg-dark-base border border-dark-border rounded-2xl text-[11px] font-bold text-mota-pink flex items-center gap-3 shadow-lg">
                     {tag} <button className="hover:text-white opacity-40 hover:opacity-100 transition-all">×</button>
                   </div>
                 ))}
                 <button className="px-4 py-2 bg-mota-pink/10 border border-mota-pink/30 rounded-2xl text-[11px] font-black text-mota-pink uppercase hover:bg-mota-pink hover:text-dark-base transition-all">+</button>
              </div>
           </section>

           <section className="bg-blue-500/5 p-10 rounded-[2.5rem] border border-blue-500/20 space-y-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 opacity-[0.03] rounded-full -mr-20 -mt-20"></div>
              <div className="flex justify-between items-center">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Career Momentum</h3>
                <span className="text-blue-400 font-oswald font-bold text-xl">+14% Growth</span>
              </div>
              <div className="space-y-4">
                 <div className="h-2.5 w-full bg-dark-base rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-1000" style={{ width: '84%' }}></div>
                 </div>
                 <p className="text-[11px] text-gray-500 italic leading-relaxed font-medium">"Your verified credits at Vertex have increased your Mota Index to the top 2% of Soho Hub artists."</p>
              </div>
           </section>

           <div className="bg-dark-base p-8 rounded-[2rem] border border-dark-border space-y-6 shadow-2xl opacity-60">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Mota Badge Status</h3>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/40 rounded-xl flex items-center justify-center text-emerald-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                 </div>
                 <div>
                    <div className="text-xs font-bold text-white uppercase">Elite Verified Artist</div>
                    <div className="text-[9px] text-gray-500 font-medium uppercase tracking-widest">ID: MOTA-V-7429</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const FormGroup: React.FC<{ label: string; defaultValue: string }> = ({ label, defaultValue }) => (
  <div className="space-y-3 flex-1 text-left">
    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type="text" 
      defaultValue={defaultValue} 
      className="w-full bg-dark-base border border-dark-border rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-mota-pink transition-all font-medium shadow-inner"
    />
  </div>
);
