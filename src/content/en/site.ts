import type { SiteContent } from '../types';

export const siteContent: SiteContent = {
  brand: 'Suntek',
  hero: {
    eyebrow: 'Enterprise Software / Ready Products',
    title: 'Move your operations forward with intelligent software systems.',
    summary: 'From AI to order and logistics management, we launch ready products or design end-to-end systems tailored to your organization.',
  },
  primaryCta: 'Discuss Your Project',
  secondaryCta: 'Request a Demo',
  differentiators: [
    { title: 'Sector expertise', description: 'We design software architectures aligned with the needs of different operations.' },
    { title: 'End-to-end approach', description: 'We run analysis, design, development, integration and support as one coherent process.' },
    { title: 'Scalable systems', description: 'We build flexible structures that can adapt to growing operations.' },
    { title: 'AI focus', description: 'We develop applications that accelerate processes and support decision-making.' },
    { title: 'Product and custom development', description: 'We launch ready products or build custom solutions according to the need.' },
  ],
  process: ['Analysis', 'Design', 'Development', 'Integration', 'Support'],
};
