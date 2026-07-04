import type { ContentPage } from '../types';

const rows = [
  ['healthcare', 'Healthcare', 'Software solutions for reporting, laboratories and internal digital workflows in healthcare operations.', 'High information flow and critical processes require consistent, traceable digital experiences.', ['Medical reporting', 'Mobile applications', 'Digital signage']],
  ['logistics-cargo', 'Logistics and Cargo', 'Gain visibility across logistics processes with distribution, routing, delivery and operation dashboards.', 'Fragmented field data reduces planning quality and delivery visibility.', ['Logistics distribution', 'Map applications', 'Mobile applications']],
  ['retail-corporate-spaces', 'Retail and Corporate Spaces', 'Solutions that centrally manage screens, orders and mobile experiences.', 'Distributed touchpoints make content and operational consistency difficult.', ['Digital signage', 'Order management', 'Mobile applications']],
  ['corporate-offices', 'Corporate Offices', 'Improve resource usage with meeting rooms, internal screens and management dashboards.', 'When reservation and internal communication processes are not visible, resources are used inefficiently.', ['Meeting room reservation', 'Digital signage', 'Management dashboards']],
  ['parking-security', 'Parking and Security', 'Solutions that record vehicle recognition, access and authorization processes.', 'Manual access and scattered records make secure and fast access difficult.', ['License plate recognition', 'Vehicle authorization', 'Central reporting']],
] as const;

export const sectors: ContentPage[] = rows.map(([slug, title, summary, problem, capabilities]) => ({
  slug,
  title,
  eyebrow: 'Sector Solution',
  summary,
  problem,
  approach: 'We bring together relevant product and custom development capabilities according to the sector’s operational, user and integration needs.',
  outcomes: ['Operational visibility', 'More efficient planning', 'Fit-for-purpose digital workflow'],
  capabilities: [...capabilities],
  questions: [
    { question: `Which solutions are offered for ${title}?`, shortAnswer: `${capabilities.join(', ')} needs can be addressed together.`, detail: 'The exact scope is defined according to the organization’s current process and goals.' },
    { question: 'Can the solution be customized?', shortAnswer: 'Yes. Roles, integrations and business rules can be adapted.', detail: 'The balance between ready products and custom development is shaped during analysis.' },
    { question: 'How does a project start?', shortAnswer: 'The first step is operational and needs analysis.', detail: 'After the initial meeting, scope, integrations and implementation approach are clarified.' },
  ],
  claimStatus: 'validated',
  seo: { title: `${title} Software Solutions`, description: summary },
}));
