
import React from 'react';
import { PricingPlan } from '../types';

export const Billing: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$49',
      limit: '10 Renders / mo',
      features: ['1 YouTube Channel', '720p Resolution', 'Standard Voices', 'Basic SEO']
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$149',
      limit: '50 Renders / mo',
      features: ['3 YouTube Channels', '1080p Resolution', 'ElevenLabs Premium', 'Advanced SEO', 'Thumbnail A/B Testing'],
      isPopular: true
    },
    {
      id: 'agency',
      name: 'Agency',
      price: '$499',
      limit: '200 Renders / mo',
      features: ['Unlimited Channels', '4K Resolution', 'Clone Your Own Voice', 'Competitor Content Scraping', 'API Access']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      limit: 'Infinite Scale',
      features: ['White-label Dashboard', 'Dedicated Rendering Cluster', 'Custom AI Model Training', '24/7 Dedicated Architect']
    }
  ];

  return (
    <div className="space-y-12 py-6">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Scalable Autonomy</h2>
        <p className="text-neutral-500">Select the fuel for your content machine. Every plan includes our core autonomous engine.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`glass p-8 rounded-[2rem] border transition-all duration-300 relative overflow-hidden flex flex-col ${
              plan.isPopular ? 'border-blue-500/50 bg-blue-500/5' : 'border-white/5'
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-0 bg-blue-600 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                Most Popular
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-neutral-500 text-sm">/month</span>}
              </div>
              <div className="text-sm font-medium text-blue-500">{plan.limit}</div>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-neutral-400">
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
              plan.isPopular ? 'bg-blue-600 hover:bg-blue-500' : 'bg-white/5 hover:bg-white/10'
            }`}>
              {plan.id === 'enterprise' ? 'Contact Sales' : 'Upgrade Now'}
            </button>
          </div>
        ))}
      </div>

      <div className="glass p-10 rounded-[3rem] border-white/10 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold mb-2">Usage Summary</h3>
            <p className="text-neutral-500">Track your computational usage across all linked neural nodes.</p>
          </div>
          <div className="text-right">
             <button className="text-blue-500 font-bold hover:underline">Download Invoices</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-10">
          {[
            { label: 'Render Minutes', used: 1420, total: 5000 },
            { label: 'AI Image Gens', used: 850, total: 1000 },
            { label: 'ElevenLabs Chars', used: '240k', total: '500k' },
            { label: 'Cloud Storage', used: '45GB', total: '100GB' }
          ].map((metric, i) => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-neutral-500">
                <span>{metric.label}</span>
                <span>{metric.used} / {metric.total}</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                 <div className="bg-blue-600 h-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
