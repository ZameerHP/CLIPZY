
import React from 'react';

export const Channels: React.FC = () => {
  const channels = [
    { name: 'Quantum Explains', subs: '1.2M', status: 'Active', avatar: 'https://picsum.photos/seed/q/100' },
    { name: 'Daily Facts AI', subs: '840K', status: 'Active', avatar: 'https://picsum.photos/seed/df/100' },
    { name: 'Space Stories', subs: '12K', status: 'Optimizing', avatar: 'https://picsum.photos/seed/ss/100' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Channel Network</h2>
          <p className="text-neutral-500">Manage multiple properties from a single nexus.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-blue-500/20">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Link New Channel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {channels.map((ch, i) => (
          <div key={i} className="glass p-8 rounded-[2rem] border-white/10 group hover:border-blue-500/30 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <img src={ch.avatar} className="w-16 h-16 rounded-2xl border border-white/10" alt={ch.name} />
              <div>
                <h3 className="text-xl font-bold">{ch.name}</h3>
                <div className="text-sm text-neutral-500">{ch.subs} Subscribers</div>
              </div>
            </div>
            
            <div className="flex justify-between items-center py-4 border-t border-white/5 mb-6">
              <span className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Autonomous Sync</span>
              <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${ch.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}`}>
                {ch.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 bg-white/5 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">Settings</button>
              <button className="py-3 bg-white/5 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors text-blue-500">View Logs</button>
            </div>
          </div>
        ))}
        
        <div className="glass rounded-[2rem] border-dashed border-white/10 flex flex-col items-center justify-center p-8 text-neutral-500 hover:border-white/20 transition-all cursor-pointer">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          </div>
          <span className="font-bold">Add Network Node</span>
        </div>
      </div>
    </div>
  );
};
