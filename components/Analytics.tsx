
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', views: 4000, subs: 240 },
  { name: 'Tue', views: 3000, subs: 139 },
  { name: 'Wed', views: 2000, subs: 980 },
  { name: 'Thu', views: 2780, subs: 390 },
  { name: 'Fri', views: 1890, subs: 480 },
  { name: 'Sat', views: 2390, subs: 380 },
  { name: 'Sun', views: 3490, subs: 430 },
];

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-8 rounded-3xl border-white/10">
          <div className="text-neutral-500 text-sm mb-1 uppercase font-bold tracking-widest">Growth Rate</div>
          <div className="text-4xl font-bold">+42.5%</div>
          <div className="text-xs text-emerald-500 mt-2 font-medium">↑ High performing month</div>
        </div>
        <div className="glass p-8 rounded-3xl border-white/10">
          <div className="text-neutral-500 text-sm mb-1 uppercase font-bold tracking-widest">Avg. Watch Time</div>
          <div className="text-4xl font-bold">7:24m</div>
          <div className="text-xs text-blue-500 mt-2 font-medium">85th percentile for Explainer Videos</div>
        </div>
        <div className="glass p-8 rounded-3xl border-white/10">
          <div className="text-neutral-500 text-sm mb-1 uppercase font-bold tracking-widest">Click-Through Rate</div>
          <div className="text-4xl font-bold">12.8%</div>
          <div className="text-xs text-purple-500 mt-2 font-medium">AI-optimized thumbnails active</div>
        </div>
      </div>

      <div className="glass p-8 rounded-[2rem] border-white/10 h-[500px]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold">Traffic Source Dynamics</h3>
            <p className="text-sm text-neutral-500">Cross-channel reach and attribution</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/5 rounded-xl text-xs font-bold hover:bg-white/10">7D</button>
            <button className="px-4 py-2 bg-blue-600 rounded-xl text-xs font-bold">30D</button>
            <button className="px-4 py-2 bg-white/5 rounded-xl text-xs font-bold hover:bg-white/10">90D</button>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <Tooltip 
              contentStyle={{backgroundColor: '#171717', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
              itemStyle={{color: '#fff'}}
            />
            <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
