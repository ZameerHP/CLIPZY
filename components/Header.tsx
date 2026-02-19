
import React from 'react';

interface HeaderProps {
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Operational Overview';
      case 'create': return 'New Automation Pipeline';
      case 'analytics': return 'Performance Metrics';
      case 'channels': return 'Network Management';
      case 'spec': return 'Engineering & Architecture';
      default: return 'NexusAI';
    }
  };

  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 glass z-10 sticky top-0">
      <div>
        <h1 className="text-xl font-semibold text-white/90">{getTitle()}</h1>
        <p className="text-sm text-neutral-500">Autonomous systems online.</p>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-neutral-400 hover:text-white transition-colors relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0a0a0a]"></span>
        </button>
        
        <div className="h-8 w-px bg-white/10"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium">Alex Rivera</div>
            <div className="text-xs text-neutral-500">Pro Operator</div>
          </div>
          <img 
            src="https://picsum.photos/seed/user/100" 
            className="w-10 h-10 rounded-xl border border-white/10" 
            alt="Profile"
          />
        </div>
      </div>
    </header>
  );
};
