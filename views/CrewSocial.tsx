
import React from 'react';

const FEED = [
  { id: '1', user: 'David Chen', avatar: 'DC', hub: 'Vertex VFX', role: 'VFX Supervisor', text: "Just completed the final sequence wrap on Project Alpha. Massive shoutout to the lighting team for the deep comp integration on the memory auditing shots. The BlinkScript optimization saved us 12 hours per render node.", image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800', likes: 124, comments: 12, time: '2h' },
  { id: '2', user: 'Elena Voronova', avatar: 'EV', hub: 'Netflix', role: 'Matte Painter', text: "Working on some procedural city-building tools for Neon Horizon in Ireland. S481 is keeping us busy! Any Nuke environment leads looking for a challenge in Q4?", likes: 84, comments: 5, time: '5h' },
];

export const CrewSocial: React.FC = () => {
  return (
    <div className="p-10 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 text-left pb-40">
      <header className="flex justify-between items-end border-b border-dark-border pb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="text-[10px] font-black text-mota-pink uppercase tracking-[0.5em]">Industry Pulse</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tight text-white leading-none">The Network</h1>
          <p className="text-sm text-gray-500 font-medium mt-3">Verified connections across the global VFX pipeline.</p>
        </div>
        <button className="bg-mota-pink text-dark-base px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-mota-pink/20 hover:scale-105 transition-all">New Post</button>
      </header>

      <div className="space-y-12">
         {FEED.map(post => (
           <div key={post.id} className="bg-dark-surface rounded-[2.5rem] border border-dark-border shadow-2xl overflow-hidden group">
              <div className="p-8 space-y-6">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-5">
                       <div className="w-14 h-14 rounded-2xl bg-dark-base border border-dark-border flex items-center justify-center font-oswald text-2xl font-bold text-gray-500 group-hover:text-mota-pink transition-all">{post.avatar}</div>
                       <div>
                          <div className="text-lg font-bold text-white uppercase font-oswald tracking-tight">{post.user}</div>
                          <div className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{post.role} @ {post.hub}</div>
                       </div>
                    </div>
                    <span className="text-[10px] font-mono text-gray-600">{post.time} AGO</span>
                 </div>
                 <p className="text-gray-300 leading-relaxed text-base">{post.text}</p>
                 {post.image && (
                   <div className="aspect-video rounded-3xl overflow-hidden border border-dark-border/40 grayscale group-hover:grayscale-0 transition-all duration-700">
                      <img src={post.image} className="w-full h-full object-cover" />
                   </div>
                 )}
                 <div className="flex gap-10 pt-4 border-t border-dark-border/40">
                    <button className="flex items-center gap-3 text-xs font-bold text-gray-500 hover:text-mota-pink transition-all">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeWidth={2}/></svg>
                       {post.likes}
                    </button>
                    <button className="flex items-center gap-3 text-xs font-bold text-gray-500 hover:text-white transition-all">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeWidth={2}/></svg>
                       {post.comments}
                    </button>
                    <button className="flex items-center gap-3 text-xs font-bold text-gray-500 hover:text-white transition-all ml-auto">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeWidth={2}/></svg>
                    </button>
                 </div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};
