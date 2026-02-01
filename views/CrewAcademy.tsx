
import React from 'react';

const COURSES = [
  { id: '1', title: 'Deep Compositing in Nuke 15', instructor: 'Janice K. (Industrial Light & Magic)', duration: '12h', level: 'ADVANCED', tags: ['Nuke', 'Pipeline'], price: 'Included' },
  { id: '2', title: 'Unreal 5.4: Virtual Production for Artists', instructor: 'Mark S. (Epic Games)', duration: '24h', level: 'INTERMEDIATE', tags: ['Real-time', 'UE5'], price: 'Included' },
  { id: '3', title: 'The Business of Freelance VFX', instructor: 'Eric Kohler (Mota)', duration: '4h', level: 'CORE', tags: ['Finance', 'Legal'], price: 'Included' },
];

export const CrewAcademy: React.FC = () => {
  return (
    <div className="p-10 max-w-[1400px] mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.5em]">Career Growth Engine</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Mota Academy</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Upskilling verified against real-world production demand signals.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-2.5 bg-dark-surface border border-dark-border rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">My Learning Path</button>
           <button className="px-8 py-2.5 bg-blue-500 text-dark-base rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20">Become a Mentor</button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
         {/* MAIN LEARNING FEED */}
         <div className="col-span-8 space-y-10">
            <section className="space-y-6">
               <div className="flex justify-between items-center border-b border-dark-border pb-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Trending Disciplines</h3>
                  <div className="flex gap-4 text-[9px] font-bold text-blue-400 uppercase tracking-widest">
                     <span>Latest Release</span>
                     <span>Popular</span>
                     <span>Highest Demand</span>
                  </div>
               </div>
               <div className="grid grid-cols-1 gap-6">
                  {COURSES.map(course => (
                    <div key={course.id} className="p-8 bg-dark-surface border border-dark-border rounded-[2.5rem] hover:border-blue-500 transition-all group flex items-center justify-between shadow-2xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-[0.02] rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-all"></div>
                       <div className="flex gap-10 items-center">
                          <div className="w-20 h-20 bg-dark-base rounded-3xl flex items-center justify-center border border-dark-border group-hover:border-blue-500/50 transition-all">
                             <svg className="w-8 h-8 text-gray-600 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          </div>
                          <div>
                             <div className="flex items-center gap-3 mb-1">
                                <span className="text-[9px] font-black uppercase bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">{course.level}</span>
                                <h4 className="text-2xl font-oswald font-bold uppercase text-white group-hover:text-blue-400 transition-colors">{course.title}</h4>
                             </div>
                             <div className="flex items-center gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2">
                                <span>{course.instructor}</span>
                                <span className="w-1 h-1 bg-dark-border rounded-full"></span>
                                <span>{course.duration}</span>
                                <span className="w-1 h-1 bg-dark-border rounded-full"></span>
                                <span className="text-emerald-400">{course.price}</span>
                             </div>
                          </div>
                       </div>
                       <button className="bg-dark-base border border-dark-border px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-blue-500 transition-all shadow-xl">Enroll Now</button>
                    </div>
                  ))}
               </div>
            </section>

            <section className="bg-dark-surface/50 p-12 rounded-[2.5rem] border border-dark-border shadow-2xl text-center space-y-6">
               <h3 className="text-xl font-oswald font-bold uppercase tracking-tight text-white">Live Industry Workshops</h3>
               <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed italic">"Join weekly live sessions with Academy Award-winning supervisors to breakdown the latest technical innovations in the industry."</p>
               <div className="flex justify-center gap-4 pt-4">
                  <div className="bg-dark-base px-6 py-4 rounded-3xl border border-dark-border text-left">
                     <div className="text-blue-400 text-[10px] font-black uppercase mb-1">THIS THURSDAY</div>
                     <div className="text-white font-bold text-sm uppercase">Solaris/USD Workflow Deep Dive</div>
                  </div>
                  <div className="bg-dark-base px-6 py-4 rounded-3xl border border-dark-border text-left">
                     <div className="text-emerald-400 text-[10px] font-black uppercase mb-1">NEXT WEEK</div>
                     <div className="text-white font-bold text-sm uppercase">Global Tax Strategy for Freelancers</div>
                  </div>
               </div>
            </section>
         </div>

         {/* SIDEBAR INTEL */}
         <div className="col-span-4 space-y-8">
            <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 opacity-[0.03] rounded-full -mr-20 -mt-20"></div>
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 border-b border-dark-border pb-3">Skill Demand Signals</h3>
               <div className="space-y-6">
                  <SkillSignal label="BlinkScript" demand="+24%" trend="up" />
                  <SkillSignal label="USD Overrides" demand="+18%" trend="up" />
                  <SkillSignal label="Katana Lighting" demand="-4%" trend="down" />
                  <SkillSignal label="Unreal 5.4" demand="+42%" trend="up" />
               </div>
               <div className="p-6 bg-blue-500/5 border border-blue-500/20 rounded-2xl">
                  <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">Academy Insight</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed italic font-medium">"Artists with 'Unreal 5.4' tags are currently matching with 3x more opportunities in the Pilot Season slate."</p>
               </div>
            </section>

            <section className="bg-emerald-500/5 p-10 rounded-[2.5rem] border border-emerald-500/20 shadow-2xl space-y-8">
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-emerald-400 border-b border-emerald-500/20 pb-3">Mota Mentorship</h3>
               <div className="space-y-6">
                  <div className="flex items-center gap-5">
                     <img src="https://i.pravatar.cc/150?u=1" className="w-12 h-12 rounded-2xl border border-emerald-500/30 grayscale" />
                     <div>
                        <div className="text-xs font-bold text-white uppercase">Sarah Connor</div>
                        <div className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Head of Studio @ Vertex</div>
                     </div>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed italic">"Mentorships provide a direct pathway to Lead roles within the Vertex global network."</p>
                  <button className="w-full bg-emerald-500 text-dark-base px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/10">Apply for Session</button>
               </div>
            </section>
         </div>
      </div>
    </div>
  );
};

const SkillSignal: React.FC<{ label: string; demand: string; trend: 'up' | 'down' }> = ({ label, demand, trend }) => (
  <div className="flex justify-between items-center">
     <div className="text-sm font-bold text-white uppercase tracking-tight">{label}</div>
     <div className={`flex items-center gap-2 text-[10px] font-black font-mono ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
        {trend === 'up' ? '▲' : '▼'} {demand}
     </div>
  </div>
);
