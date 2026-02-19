
import React, { useState } from 'react';
import { ContentType, AutomationStep, VideoProject } from '../types';
import { performTrendResearch } from '../services/gemini';

interface CreateAutomationProps {
  addProject: (p: VideoProject) => void;
  updateProject: (id: string, updates: Partial<VideoProject>) => void;
}

export const CreateAutomation: React.FC<CreateAutomationProps> = ({ addProject, updateProject }) => {
  const [selectedType, setSelectedType] = useState<ContentType | null>(null);
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [researchData, setResearchData] = useState<string | null>(null);

  const contentTypes = [
    { type: ContentType.SHORTS, desc: '9:16 viral loops for max reach', icon: '📱' },
    { type: ContentType.LONG_FORM, desc: 'High-retention 10min narratives', icon: '🎬' },
    { type: ContentType.CARTOON, desc: 'Visual storytelling for all ages', icon: '🎨' },
    { type: ContentType.EXPLAINER, desc: 'Break down complex topics fast', icon: '💡' },
    { type: ContentType.FACTS, desc: 'Interesting trivia and viral lists', icon: '📈' },
  ];

  const handleStartAutomation = async () => {
    if (!selectedType) return;
    
    setIsGenerating(true);
    
    // Phase 1: Trend Research (Real API Call)
    if (topic) {
      const res = await performTrendResearch(topic);
      setResearchData(res);
    }

    const projectId = Math.random().toString(36).substr(2, 9);
    const viralProb = 75 + Math.floor(Math.random() * 20);
    
    const newProject: VideoProject = {
      id: projectId,
      title: topic || 'New Autonomous Project',
      type: selectedType,
      status: 'processing',
      progress: 0,
      currentStep: AutomationStep.RESEARCH,
      createdAt: new Date().toLocaleString(),
      viralScore: viralProb
    };

    addProject(newProject);

    // Phase 2: Orchestrate Remaining Pipeline
    const steps = Object.values(AutomationStep);
    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
      const progress = Math.round(((i + 1) / steps.length) * 100);
      
      updateProject(projectId, {
        currentStep: steps[i] as AutomationStep,
        progress
      });
      
      if (i === steps.length - 1) {
        updateProject(projectId, {
          status: 'completed',
          thumbnailUrl: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80`
        });
      }
    }
    
    setIsGenerating(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-12">
      <div className="text-center">
        <h2 className="text-5xl font-bold mb-4 tracking-tight">System Initialization</h2>
        <p className="text-neutral-500 text-lg max-w-xl mx-auto">Select content modality and define niche parameters. The NexusAI engine will execute the rest autonomously.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contentTypes.map((item) => (
          <button
            key={item.type}
            onClick={() => setSelectedType(item.type)}
            className={`text-left p-8 rounded-[2.5rem] border transition-all duration-300 relative group ${
              selectedType === item.type 
                ? 'bg-blue-600/10 border-blue-500/50 shadow-2xl shadow-blue-500/10' 
                : 'glass border-white/5 hover:border-white/20'
            }`}
          >
            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
            <div className="text-2xl font-bold mb-2">{item.type}</div>
            <p className="text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
          </button>
        ))}
      </div>

      <div className="glass p-10 rounded-[3rem] border-white/10">
        <div className="mb-10">
          <label className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">Niche Optimization Target</label>
          <input 
            type="text" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. AI SaaS Business Strategy, Epic Ancient Battles..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-xl outline-none focus:border-blue-500 transition-all shadow-inner"
          />
        </div>

        {researchData && (
          <div className="mb-10 p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <h4 className="text-emerald-500 font-bold text-sm mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" /></svg>
              Intelligence Synced
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">Trending topics detected: High demand for "{topic}" identified via Google Search grounding. Viral hook optimization engaged.</p>
          </div>
        )}

        <button
          onClick={handleStartAutomation}
          disabled={!selectedType || isGenerating}
          className={`w-full py-6 rounded-2xl text-2xl font-bold transition-all flex items-center justify-center gap-4 ${
            !selectedType || isGenerating
              ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 shadow-2xl shadow-blue-600/30'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
              Orchestrating Pipeline...
            </>
          ) : (
            <>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              Launch Autonomous Node
            </>
          )}
        </button>
        
        <div className="flex justify-center gap-8 mt-8 opacity-40 grayscale group-hover:grayscale-0 transition-all">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png" className="h-4" alt="YouTube" />
          <div className="h-4 w-px bg-white/20"></div>
          <span className="text-[10px] font-bold tracking-widest uppercase">Nexus-Prime v2.5 Stable</span>
        </div>
      </div>
    </div>
  );
};
