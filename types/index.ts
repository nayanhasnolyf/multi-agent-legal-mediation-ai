export interface Agent {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'pending' | 'processing' | 'complete' | 'error';
  output?: AgentOutput;
}

export interface AgentOutput {
  summary: string;
  details: any;
  sources?: Source[];
  confidence?: number;
  fairnessScore?: number;
}

export interface Source {
  type: 'article' | 'case' | 'act';
  title: string;
  reference: string;
  url?: string;
}

export interface MediationSession {
  id: string;
  query: string;
  timestamp: Date;
  status: 'processing' | 'complete' | 'error';
  agents: Agent[];
  finalReport?: FinalReport;
}

export interface FinalReport {
  summary: string;
  recommendedOption: SettlementOption;
  allOptions: SettlementOption[];
  nextSteps: string[];
  legalDisclaimer: string;
}

export interface SettlementOption {
  id: string;
  title: string;
  description: string;
  legalityScore: number;
  fairnessScore: number;
  socialAcceptanceScore: number;
  compositeScore: number;
}

export interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  session?: MediationSession;
}

export interface Article {
  number: string;
  title: string;
  summary: string;
  fullText: string;
  part: string;
  relatedQA: QAPair[];
}

export interface QAPair {
  question: string;
  answer: string;
}

export interface SavedReport {
  id: string;
  title: string;
  summary: string;
  topOption: SettlementOption;
  timestamp: Date;
  tags: string[];
  notes?: string;
}

export interface AppSettings {
  language: 'en' | 'hi';
  theme: 'light' | 'dark';
  voiceEnabled: boolean;
  privacyOptOut: boolean;
}