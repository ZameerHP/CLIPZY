
export enum ContentType {
  SHORTS = 'YouTube Shorts',
  LONG_FORM = 'Long-form Faceless',
  CARTOON = 'Cartoon Story',
  EXPLAINER = 'Explainer Video',
  FACTS = 'Viral Facts'
}

export enum AutomationStep {
  RESEARCH = 'Researching Trends',
  SCRIPTING = 'Generating Script',
  VOICEOVER = 'Synthesizing Voice',
  SCENE_GEN = 'Generating Assets',
  EDITING = 'Assembling Timeline',
  THUMBNAIL = 'Designing Thumbnail',
  SEO = 'Optimizing SEO',
  UPLOADING = 'Finalizing Export'
}

export interface VideoProject {
  id: string;
  title: string;
  type: ContentType;
  status: 'draft' | 'processing' | 'completed' | 'failed';
  currentStep?: AutomationStep;
  progress: number;
  thumbnailUrl?: string;
  createdAt: string;
  viralScore?: number;
}

export interface Channel {
  id: string;
  name: string;
  subscriberCount: number;
  avatarUrl: string;
  linked: boolean;
}

export interface AnalyticsData {
  views: number[];
  dates: string[];
  totalViews: number;
  growth: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  limit: string;
  isPopular?: boolean;
}
