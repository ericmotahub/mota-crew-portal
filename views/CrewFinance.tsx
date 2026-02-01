
import React from 'react';

export const CrewFinance: React.FC = () => {
  return (
    <div className="p-10 max-w-[1400px] mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header>
        <div className="flex items-center gap-3 mb-2">
           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.5em]">Personal Financial Operations</span>
        </div>
        <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">The Artist Ledger</h1>
      </header>

      <div className="grid grid-cols-3 gap-8">
         <FinanceStat label="Total Lifetime Earnings" value="$482,900" subValue="Across all Mota Studio Partners" />
         <FinanceStat label="Current Tax Reserve" value="$21,062" subValue="Estimated 25% set aside" color="text-yellow-500" />
         <FinanceStat label="Invoiced / Pending" value="$9,400" subValue="Net 30 Payout Cycle" color="text-mota-pink" />
      </div>

      <section className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl overflow-hidden">
         <div className="flex justify-between items-center mb-10 pb-6 border-b border-dark-border">
            <h3 className="text-xl font-oswald font-bold uppercase tracking-tight text-white">Payout History</h3>
            <button className="bg-dark-base border border-dark-border px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-white transition-all text-gray-400">Export CSV for Tax</button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="text-[10px] font-black text-gray-600 uppercase tracking-widest border-b border-dark-border/40">
                  <tr>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4">Project / Studio</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4">Gross Amount</th>
                     <th className="px-6 py-4 text-right">Reference</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-dark-border/20 text-sm">
                  <PayoutRow date="OCT 15, 2024" show="Project Alpha" studio="Vertex VFX" status="Pending" amount="$3,200.00" ref="VX-A-092" />
                  <PayoutRow date="SEP 30, 2024" show="Project Alpha" studio="Vertex VFX" status="Paid" amount="$3,200.00" ref="VX-A-081" />
                  <PayoutRow date="SEP 15, 2024" show="Project Alpha" studio="Vertex VFX" status="Paid" amount="$3,200.00" ref="VX-A-070" />
                  <PayoutRow date="AUG 30, 2024" show="Neon Horizon" studio="Netflix" status="Paid" amount="$4,500.00" ref="NFLX-N-22" />
               </tbody>
            </table>
         </div>
      </section>

      <div className="grid grid-cols-2 gap-8">
         <div className="bg-emerald-500/5 p-10 rounded-[2.5rem] border border-emerald-500/20 shadow-2xl space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">Contract Archive</h3>
            <div className="space-y-3">
               <ContractItem title="Project Alpha Master SOW" date="Nov 2024" />
               <ContractItem title="Vertex VFX - General MSA" date="Oct 2024" />
               <ContractItem title="Netflix Global NDA" date="Aug 2024" />
            </div>
         </div>
         <div className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl space-y-6 flex flex-col justify-center items-center text-center">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">Mota Auto-Tax</h3>
            <p className="text-sm text-gray-400 font-medium leading-relaxed italic max-w-xs">"Mota automatically calculates your regional tax liability based on your primary hub (UK) and suggests a set-aside amount."</p>
            <button className="bg-emerald-500 text-dark-base px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/10">Configure Tax Engine</button>
         </div>
      </div>
    </div>
  );
};

const FinanceStat: React.FC<{ label: string; value: string; subValue: string; color?: string }> = ({ label, value, subValue, color = 'text-white' }) => (
  <div className="bg-dark-surface p-10 rounded-[2.5rem] border border-dark-border shadow-2xl text-left hover:border-emerald-500/30 transition-all group">
     <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">{label}</div>
     <div className={`text-5xl font-oswald font-bold tracking-tighter mb-2 group-hover:text-white transition-colors ${color}`}>{value}</div>
     <div className="text-[11px] font-bold text-gray-600 uppercase tracking-tight">{subValue}</div>
  </div>
);

const PayoutRow: React.FC<{ date: string; show: string; studio: string; status: string; amount: string; ref: string }> = ({ date, show, studio, status, amount, ref }) => (
  <tr className="hover:bg-white/5 transition-colors group">
     <td className="px-6 py-6 font-mono text-[11px] text-gray-500 uppercase">{date}</td>
     <td className="px-6 py-6">
        <div className="text-white font-bold uppercase text-sm tracking-tight">{show}</div>
        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{studio}</div>
     </td>
     <td className="px-6 py-6">
        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border ${status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.1)]'}`}>
           {status}
        </span>
     </td>
     <td className="px-6 py-6 font-oswald font-bold text-white text-lg">{amount}</td>
     <td className="px-6 py-6 text-right font-mono text-[10px] text-gray-600 uppercase font-bold tracking-widest">{ref}</td>
  </tr>
);

const ContractItem: React.FC<{ title: string; date: string }> = ({ title, date }) => (
  <div className="p-4 bg-dark-base border border-dark-border rounded-2xl flex justify-between items-center group hover:border-emerald-400 transition-all cursor-pointer">
     <div>
        <div className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors uppercase">{title}</div>
        <div className="text-[9px] text-gray-600 font-bold uppercase">{date}</div>
     </div>
     <svg className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" strokeWidth={2}/></svg>
  </div>
);
