
import React from 'react';

const CREDITS = [
  { id: '1', title: 'Project Alpha', partner: 'Vertex VFX', studio: 'Sony', year: '2024', role: 'Senior Compositor', tech: 'Deep Comp, BlinkScript' },
  { id: '2', title: 'Neon Horizon', partner: 'Netflix Internal', studio: 'Netflix', year: '2024', role: 'Environment Lead', tech: 'Unreal 5.4, Procedural Env' },
  { id: '3', title: 'Dark Ocean', partner: 'Nebula Studios', studio: 'Disney', year: '2023', role: 'Senior Artist', tech: 'Nuke X, Sub-surface Scattering' }
];

interface CrewPublicProfileProps {
  setView: (view: string) => void;
}

export const CrewPublicProfile: React.FC<CrewPublicProfileProps> = ({ setView }) => {
  return (
    <div className="bg-dark-base min-h-full pb-32 animate-in fade-in duration-700 text-left">
      {/* PREVIEW TOP BAR */}
      <div className="bg-mota-pink p-3 flex justify-between items-center px-10 sticky top-0 z-50 shadow-2xl">
         <div className="flex items-center gap-3">
            <svg className="w-4 h-4 text-dark-base" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeWidth={2}/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeWidth={2}/></svg>
            <span className="text-[10px] font-black uppercase text-dark-base tracking-widest leading-none">Public Page Preview</span>
         </div>
         <button 
          onClick={() => setView('crew-profile')}
          className="bg-dark-base text-mota-pink px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
         >
           Exit Preview
         </button>
      </div>

      {/* HERO SECTION */}
      <div className="relative h-[450px] overflow-hidden">
         <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover grayscale opacity-20" alt="Portfolio BG" />
         <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/60 to-transparent"></div>
         
         <div className="absolute bottom-0 left-0 right-0 p-16 flex items-end justify-between max-w-7xl mx-auto">
            <div className="flex items-end gap-10">
               <div className="w-48 h-48 bg-mota-pink rounded-[3rem] border-8 border-dark-base flex items-center justify-center font-oswald text-7xl font-bold text-dark-base shadow-2xl relative">
                  SJ
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-xl border-4 border-dark-base">
                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
               </div>
               <div className="pb-4">
                  <div className="flex items-center gap-4 mb-2">
                     <h1 className="text-7xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Sarah Jenkins</h1>
                  </div>
                  <div className="flex items-center gap-6">
                     <span className="text-2xl text-mota-pink font-light tracking-widest uppercase">Senior Nuke Compositor • ELITE</span>
                     <span className="w-1.5 h-1.5 bg-gray-700 rounded-full"></span>
                     <span className="text-xl text-gray-500 uppercase font-medium">London / Global Remote</span>
                  </div>
               </div>
            </div>
            <div className="flex flex-col items-end gap-4 pb-4">
               <div className="text-right">
                  <div className="text-xs font-black text-gray-600 uppercase tracking-widest mb-1">Mota Index</div>
                  <div className="text-5xl font-oswald font-bold text-white">982</div>
               </div>
               <button className="bg-emerald-500 text-dark-base px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all">Connect via Mota</button>
            </div>
         </div>
      </div>

      {/* CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-16 mt-20 grid grid-cols-12 gap-16">
         <div className="col-span-8 space-y-20">
            {/* SHOWREEL PLAYER PLACEHOLDER */}
            <section>
               <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-8 border-b border-dark-border pb-3">Professional Showreel 2024</h3>
               <div className="aspect-video bg-dark-surface rounded-[2.5rem] border border-dark-border flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-[20s]" alt="Reel Thumbnail" />
                  <div className="w-24 h-24 bg-mota-pink rounded-full flex items-center justify-center text-dark-base relative z-10 group-hover:scale-110 transition-all shadow-2xl">
                     <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <span className="mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-white relative z-10">Launch 4K Player</span>
               </div>
            </section>

            {/* VERIFIED CREDITS */}
            <section>
               <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-8 border-b border-dark-border pb-3">Verified Production Archive</h3>
               <div className="space-y-6">
                  {CREDITS.map(c => (
                    <div key={c.id} className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border flex justify-between items-center group hover:border-emerald-500 transition-all shadow-xl">
                       <div className="flex items-center gap-8">
                          <div className="w-20 h-20 bg-dark-base rounded-3xl flex items-center justify-center font-oswald text-4xl font-bold text-gray-700 group-hover:text-emerald-500 transition-colors">{c.year.slice(-2)}</div>
                          <div>
                             <h4 className="text-3xl font-oswald font-bold uppercase text-white group-hover:text-mota-pink transition-colors">{c.title}</h4>
                             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">{c.role} — {c.partner} ({c.studio})</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className="flex gap-2 mb-2 justify-end">
                             {c.tech.split(', ').map(t => <span key={t} className="px-3 py-1 bg-dark-base border border-dark-border rounded-lg text-[9px] font-black text-gray-500 uppercase">{t}</span>)}
                          </div>
                          <div className="text-[10px] text-emerald-500 font-black uppercase tracking-widest flex items-center gap-2 justify-end">
                             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Verified on Ledger
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
         </div>

         <div className="col-span-4 space-y-12">
            <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16"></div>
               <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-8">Performance DNA</h3>
               <div className="space-y-8">
                  <StatBar label="Technical Integrity" value={98} />
                  <StatBar label="Creative Yield" value={94} />
                  <StatBar label="Pipeline Alignment" value={96} />
                  <StatBar label="Reliability Score" value={100} />
               </div>
            </section>

            <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl">
               <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-8">Artist Specialties</h3>
               <div className="flex flex-wrap gap-3">
                  {['Deep Comp', 'Neural Rendering', 'OCIO v2', 'Python', 'Maya Bridge', 'USD Solaris', 'BlinkScript'].map(tag => (
                    <span key={tag} className="px-5 py-2.5 bg-dark-base border border-dark-border rounded-2xl text-[11px] font-bold text-mota-pink uppercase tracking-tight shadow-xl">{tag}</span>
                  ))}
               </div>
            </section>

            <div className="p-10 border-2 border-dashed border-dark-border rounded-[2.5rem] text-center opacity-40">
               <p className="text-xs font-black uppercase tracking-widest text-gray-500">Mota Verification Node: London-042</p>
            </div>
         </div>
      </div>
    </div>
  );
};

const StatBar: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="space-y-3">
     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
        <span className="text-gray-500">{label}</span>
        <span className="text-white">{value}%</span>
     </div>
     <div className="h-1.5 w-full bg-dark-base rounded-full overflow-hidden flex">
        <div className="h-full bg-emerald-500 shadow-[0_0_8px_#10b981]" style={{ width: `${value}%` }}></div>
     </div>
  </div>
);
