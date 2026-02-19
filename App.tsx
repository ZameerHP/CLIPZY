
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { CreateAutomation } from './components/CreateAutomation';
import { Analytics } from './components/Analytics';
import { Channels } from './components/Channels';
import { EngineeringSpec } from './components/EngineeringSpec';
import { Billing } from './components/Billing';
import { VideoProject } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'create' | 'analytics' | 'channels' | 'spec' | 'billing'>('dashboard');
  const [projects, setProjects] = useState<VideoProject[]>([
    {
      id: '1',
      title: 'Top 10 AI Secrets',
      type: 'Long-form Faceless' as any,
      status: 'completed',
      progress: 100,
      thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
      createdAt: '2023-10-24 14:00',
      viralScore: 92
    },
    {
      id: '2',
      title: 'History of Space',
      type: 'Explainer Video' as any,
      status: 'processing',
      progress: 65,
      currentStep: 'Generating Assets' as any,
      createdAt: '2023-10-25 09:30',
      viralScore: 78
    }
  ]);

  const addProject = (project: VideoProject) => {
    setProjects(prev => [project, ...prev]);
  };

  const updateProject = (id: string, updates: Partial<VideoProject>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header activeTab={activeTab} />
        
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard projects={projects} />}
            {activeTab === 'create' && <CreateAutomation addProject={addProject} updateProject={updateProject} />}
            {activeTab === 'analytics' && <Analytics />}
            {activeTab === 'channels' && <Channels />}
            {activeTab === 'spec' && <EngineeringSpec />}
            {activeTab === 'billing' && <Billing />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
