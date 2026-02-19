
import React from 'react';

export const EngineeringSpec: React.FC = () => {
  return (
    <div className="space-y-16 pb-20">
      <header className="max-w-3xl">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">NexusAI: Operational Whitepaper</h2>
        <p className="text-neutral-400 text-xl">The engineering blueprint for a fully autonomous, event-driven video production ecosystem.</p>
      </header>

      {/* 1. Full System Architecture */}
      <section>
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm">01</span>
          System Architecture
        </h3>
        <div className="glass p-10 rounded-[2.5rem] border-white/10 space-y-8">
          <p className="text-neutral-300">
            NexusAI employs a <strong>Micro-Agentic Architecture</strong>. Each stage of the pipeline is an independent microservice communicating via a <strong>Cloud Pub/Sub</strong> backbone. This ensures fault tolerance and modularity.
          </p>
          <div className="bg-black/40 p-8 rounded-2xl border border-white/5 font-mono text-sm overflow-x-auto">
            <pre className="text-blue-400">
{`[User Input] -> [Trend Analyzer (Python/Scrapy)] 
    |
    v
[Script Agent (Gemini 3 Pro)] -> [Asset Search Agent (SerpAPI/Pexels)]
    |
    v
[Media Compiler (Node.js/FFmpeg)] <-> [Voice Synth (ElevenLabs)]
    |
    v
[Optimization Engine (LLM-based SEO)] -> [YouTube Data API V3]`}
            </pre>
          </div>
        </div>
      </section>

      {/* 2. API Integration Map */}
      <section>
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm">02</span>
          API Integration Map
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: 'Gemini 3 Pro', purpose: 'Scripting, Scene Segmentation, SEO, Visual Prompts', type: 'LLM' },
            { name: 'ElevenLabs WebSocket', purpose: 'Streaming Ultra-low Latency Voice Synthesis', type: 'Audio' },
            { name: 'SerpAPI / Google Search', purpose: 'Real-time Trend Research & Competitor Analysis', type: 'Search' },
            { name: 'YouTube Data API V3', purpose: 'Automated Uploads, Scheduling, & Analytics Sync', type: 'Social' },
            { name: 'DALL-E 3 / Midjourney', purpose: 'Fallback Asset Generation & Professional Thumbnails', type: 'Images' },
            { name: 'Pexels / Pixabay', purpose: 'Dynamic Stock Footage Retrieval', type: 'Media' }
          ].map((api, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-white/5">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-white">{api.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded">{api.type}</span>
              </div>
              <p className="text-xs text-neutral-500">{api.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Database Schema */}
      <section>
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-sm">03</span>
          Relational Schema (PostgreSQL)
        </h3>
        <div className="glass p-10 rounded-[2.5rem] border-white/10 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 font-bold text-neutral-400">
                <th className="pb-4 pr-4">Table</th>
                <th className="pb-4 px-4">Description</th>
                <th className="pb-4 px-4">Primary Fields</th>
              </tr>
            </thead>
            <tbody className="text-neutral-300">
              <tr className="border-b border-white/5">
                <td className="py-4 pr-4 font-mono text-blue-400">users</td>
                <td className="py-4 px-4">Auth & Credit Ledger</td>
                <td className="py-4 px-4">id, email, stripe_id, credits_bal</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-4 pr-4 font-mono text-blue-400">projects</td>
                <td className="py-4 px-4">Lifecycle of a video</td>
                <td className="py-4 px-4">id, user_id, status, asset_log_url</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-4 pr-4 font-mono text-blue-400">channels</td>
                <td className="py-4 px-4">Linked YouTube Identities</td>
                <td className="py-4 px-4">id, oauth_token, refresh_token, yt_id</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-mono text-blue-400">assets</td>
                <td className="py-4 px-4">Generated scripts, audio, frames</td>
                <td className="py-4 px-4">id, project_id, s3_uri, type</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Security & Scalability */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-2xl font-bold mb-6">Scalability Strategy</h3>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex gap-3"><span className="text-blue-500 font-bold">01</span> K8s-based FFmpeg horizontal pod autoscaling for sudden render spikes.</li>
            <li className="flex gap-3"><span className="text-blue-500 font-bold">02</span> Multi-region asset buckets with Cloudflare R2 for zero-egress cost.</li>
            <li className="flex gap-3"><span className="text-blue-500 font-bold">03</span> Redis-based rate limiting to protect external API quota consumption.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-6">Security Considerations</h3>
          <ul className="space-y-4 text-sm text-neutral-400">
            <li className="flex gap-3"><span className="text-indigo-500 font-bold">01</span> AES-256 Encryption for stored OAuth refresh tokens.</li>
            <li className="flex gap-3"><span className="text-indigo-500 font-bold">02</span> Zero-Trust access model between internal microservices (mTLS).</li>
            <li className="flex gap-3"><span className="text-indigo-500 font-bold">03</span> Periodic security audits and SOC2 compliance roadmap.</li>
          </ul>
        </div>
      </section>

      {/* 5. Differentiation Strategy */}
      <section className="bg-gradient-to-br from-neutral-900 to-black p-12 rounded-[3rem] border border-white/5">
        <h3 className="text-3xl font-bold mb-6 text-center">Differentiation Strategy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-blue-500 font-bold text-xl mb-2">Feedback Loop</div>
            <p className="text-sm text-neutral-500">Automatically retrains script generation based on actual retention graphs of previous videos.</p>
          </div>
          <div>
            <div className="text-blue-500 font-bold text-xl mb-2">Native Rendering</div>
            <p className="text-sm text-neutral-500">Zero-template rendering. Every video is unique, bypassing YT's "repetitive content" flags.</p>
          </div>
          <div>
            <div className="text-blue-500 font-bold text-xl mb-2">CTO Intelligence</div>
            <p className="text-sm text-neutral-500">Integrated SEO and Viral Probability scoring for predictive success metrics.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
