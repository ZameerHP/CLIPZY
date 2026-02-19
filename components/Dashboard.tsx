
import React from 'react';
import { VideoProject } from '../types';

interface DashboardProps {
  projects: VideoProject[];
}

export const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Live Videos', value: '142', growth: '+12%', color: 'blue' },
          { label: 'Total Views', value: '4.8M', growth: '+24%', color: 'purple' },
          { label: 'Automation Savings', value: '380h', growth: '∞', color: 'emerald' },
          { label: 'Revenue (Est.)', value: '$12.4k', growth: '+8%', color: 'blue' }
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl group hover:border-white/20 transition-all duration-300">
            <div className="text-neutral-500 text-sm mb-1 font-medium">{stat.label}</div>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold">{stat.value}</span>
              <span className={`text-xs mb-1 font-medium ${stat.growth.startsWith('+') ? 'text-emerald-500' : 'text-blue-500'}`}>
                {stat.growth}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Active Pipeline */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            Active Pipelines
            <span className="bg-blue-600/10 text-blue-500 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-widest border border-blue-500/20">Live</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.filter(p => p.status === 'processing').map(project => (
            <div key={project.id} className="glass p-8 rounded-[2rem] border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8">
                <div className="w-10 h-10 rounded-full border-2 border-white/5 border-t-blue-500 animate-spin"></div>
              </div>
              
              <div className="relative z-10">
                <div className="text-xs text-blue-500 font-bold tracking-widest uppercase mb-2">{project.type}</div>
                <h3 className="text-2xl font-bold mb-6">{project.title}</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-neutral-400">Current Phase</span>
                    <span className="text-white font-medium">{project.currentStep}</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full transition-all duration-1000"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                    <span>Researching</span>
                    <span>Uploading</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-[#0a0a0a] bg-neutral-800 flex items-center justify-center text-[8px] font-bold">AI</div>)}
                  </div>
                  <span className="text-xs text-neutral-500 italic">Predicting viral hook probability... <span className="text-emerald-500 font-bold">84%</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Deliveries */}
      <div>
        <h2 className="text-lg font-semibold mb-6">Recent Deliveries</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.filter(p => p.status === 'completed').map(project => (
            <div key={project.id} className="glass rounded-3xl overflow-hidden group hover:border-white/20 transition-all duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img src={project.thumbnailUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="bg-white text-black p-3 rounded-full hover:scale-110 transition-transform shadow-xl">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>
                   </button>
                </div>
                {project.viralScore && (
                  <div className="absolute bottom-2 right-2 px-2 py-1 glass rounded-lg text-[10px] font-bold text-emerald-400">
                    {project.viralScore}% Viral Score
                  </div>
                )}
              </div>
              <div className="p-5">
                <h4 className="font-semibold mb-1 line-clamp-1">{project.title}</h4>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  <span>{project.type}</span>
                  <span>{project.createdAt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
