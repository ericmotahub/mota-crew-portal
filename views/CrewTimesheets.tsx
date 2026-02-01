
import React, { useState } from 'react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const CrewTimesheets: React.FC = () => {
  const [hours, setHours] = useState<Record<string, number>>({
    'Mon': 8, 'Tue': 10, 'Wed': 8, 'Thu': 9, 'Fri': 8, 'Sat': 0, 'Sun': 0
  });

  const totalHours = Object.values(hours).reduce((a, b) => a + b, 0);
  const dayRate = 650;
  const estimatedPay = (totalHours / 8) * dayRate;

  return (
    <div className="p-10 max-w-[1400px] mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.5em]">Operational Logging</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">Timesheet Hub</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Log your production hours for Project Alpha (Vertex VFX).</p>
        </div>
        <div className="bg-dark-base p-1 rounded-xl border border-dark-border flex gap-1 shadow-2xl">
           <button className="px-6 py-2 bg-mota-pink text-dark-base rounded-lg text-[10px] font-black uppercase tracking-widest">Active Week</button>
           <button className="px-6 py-2 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:text-white">Submission History</button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
         <div className="col-span-8 space-y-8">
            <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl">
               <div className="flex justify-between items-center mb-10 border-b border-dark-border pb-6">
                  <div>
                    <h3 className="text-xl font-oswald font-bold uppercase text-white tracking-tight">Week of Oct 14 - Oct 20</h3>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-1">Contract: VX-ALPH-742 (Senior Nuke Artist)</p>
                  </div>
                  <div className="text-right">
                     <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">In Progress</span>
                  </div>
               </div>

               <div className="grid grid-cols-7 gap-4 mb-10">
                  {DAYS.map(day => (
                    <div key={day} className="space-y-4 text-center">
                       <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{day}</div>
                       <input 
                        type="number" 
                        value={hours[day]} 
                        onChange={(e) => setHours({...hours, [day]: Number(e.target.value)})}
                        className="w-full bg-dark-base border border-dark-border rounded-2xl py-6 text-center font-oswald text-2xl text-white focus:border-mota-pink focus:outline-none transition-all shadow-inner" 
                       />
                    </div>
                  ))}
               </div>

               <div className="bg-dark-base/50 p-8 rounded-3xl border border-dark-border space-y-6">
                  <div className="flex justify-between items-center">
                     <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">Daily Task Breakdown</h4>
                     <button className="text-[10px] font-bold text-mota-pink uppercase tracking-widest hover:underline">+ Add Entry</button>
                  </div>
                  <div className="space-y-3">
                     <TaskEntry code="SQ010_010" task="Comp / Neural R&D" hours={4} />
                     <TaskEntry code="SQ010_020" task="Master Lighting Prep" hours={4} />
                  </div>
               </div>

               <div className="mt-10 pt-10 border-t border-dark-border flex justify-end gap-6">
                  <button className="px-8 py-3 text-[10px] font-black uppercase text-gray-500 hover:text-white transition-all">Save Draft</button>
                  <button className="bg-mota-pink text-dark-base px-12 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-105 transition-all">Submit for Approval</button>
               </div>
            </section>
         </div>

         <div className="col-span-4 space-y-8">
            <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-8">
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 border-b border-dark-border pb-3">Financial Estimates</h3>
               <div className="space-y-6">
                  <PayStat label="Total Hours logged" value={`${totalHours} hrs`} />
                  <PayStat label="Billable Days" value={`${(totalHours / 8).toFixed(1)}`} />
                  <PayStat label="Projected Gross" value={`$${estimatedPay.toLocaleString()}`} color="text-emerald-400" />
               </div>
               <div className="pt-6 border-t border-dark-border">
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">"Estimates include regional Hub day rates and do not include VAT or Mota service fees."</p>
               </div>
            </section>

            <div className="bg-emerald-500/5 p-10 rounded-[2.5rem] border border-emerald-500/20 shadow-2xl space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">Approval Trail</h3>
               <div className="space-y-4">
                  <StatusStep label="Artist Submission" status="Pending" time="--" />
                  <StatusStep label="Prod Manager Review" status="Waiting" time="--" />
                  <StatusStep label="Financial Node Sync" status="Waiting" time="--" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const TaskEntry: React.FC<{ code: string; task: string; hours: number }> = ({ code, task, hours }) => (
  <div className="flex justify-between items-center p-4 bg-dark-surface border border-dark-border rounded-xl group hover:border-mota-pink transition-all">
     <div>
        <div className="text-[9px] font-black text-mota-pink uppercase tracking-widest mb-1">{code}</div>
        <div className="text-xs font-bold text-white uppercase">{task}</div>
     </div>
     <div className="text-xl font-oswald font-bold text-gray-500 group-hover:text-white transition-colors">{hours}h</div>
  </div>
);

const PayStat: React.FC<{ label: string; value: string; color?: string }> = ({ label, value, color = 'text-white' }) => (
  <div className="flex justify-between items-end">
     <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{label}</div>
     <div className={`text-2xl font-oswald font-bold tracking-tight ${color}`}>{value}</div>
  </div>
);

const StatusStep: React.FC<{ label: string; status: string; time: string }> = ({ label, status, time }) => (
  <div className="flex justify-between items-center">
     <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-dark-border"></div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
     </div>
     <span className="text-[10px] font-black text-gray-600 uppercase">{status}</span>
  </div>
);
