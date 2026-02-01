
import React from 'react';
import { Persona } from '../types';

interface SidebarProps {
  persona: Persona;
  activeView: string;
  setView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Artist Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 v4a1 1 0 001 1m-6 0h6' },
    { id: 'crew-discovery', label: 'Match Board', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
    { id: 'crew-engagements', label: 'The Bridge', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'crew-academy', label: 'Mota Academy', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'crew-social', label: 'The Network', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'crew-finance', label: 'The Ledger', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'crew-profile', label: 'Personal Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  ];

  return (
    <aside className="w-64 bg-[#1a1a1a] border-r border-dark-border flex flex-col h-full shrink-0 shadow-2xl relative z-[100]">
      <div className="p-6">
        <div className="text-mota-pink font-oswald text-2xl font-bold tracking-tighter flex items-center gap-2">
          MOTA <span className="text-white opacity-40 text-sm font-sans tracking-normal uppercase">| CREW</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
              activeView === item.id 
                ? 'bg-dark-surface text-mota-pink border-l-4 border-mota-pink shadow-xl' 
                : 'text-gray-400 hover:text-white hover:bg-dark-surface/50'
            }`}
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className="truncate text-left">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 mt-auto border-t border-dark-border bg-dark-base/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-mota-pink flex items-center justify-center text-dark-base font-bold shadow-lg text-xs">
            SJ
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-sm font-semibold truncate text-left text-white">Sarah Jenkins</div>
            <div className="text-[10px] text-gray-500 truncate text-left uppercase font-black tracking-widest">Elite Artist</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
