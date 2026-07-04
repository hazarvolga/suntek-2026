export type ClaimStatus = 'validated' | 'pending';

export interface Answer {
  question: string;
  shortAnswer: string;
  detail: string;
}

export interface ContentPage {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  problem: string;
  approach: string;
  outcomes: string[];
  capabilities: string[];
  questions: Answer[];
  claimStatus: ClaimStatus;
  seo: { title: string; description: string };
}

export interface SiteContent {
  brand: string;
  hero: { eyebrow: string; title: string; summary: string };
  primaryCta: string;
  secondaryCta: string;
  differentiators: Array<{ title: string; description: string }>;
  process: string[];
}
