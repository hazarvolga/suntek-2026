import type { ContentPage } from '../types';

const createQuestions = (title: string, subject: string) => [
  { question: `What need does ${title} address?`, shortAnswer: `It helps manage ${subject} processes in a single, traceable structure.`, detail: 'Scope is defined after analyzing existing workflows and integration needs.' },
  { question: 'Can it integrate with existing systems?', shortAnswer: 'Integration can be planned with enterprise systems that provide suitable API and data access.', detail: 'Data sources, permissions and security requirements are clarified during analysis.' },
  { question: 'Can it be customized for the organization?', shortAnswer: 'Yes. Roles, business rules, screens and reports can be configured according to your operation.', detail: 'The balance between ready components and custom development is shaped around time, cost and sustainability goals.' },
];

const data = [
  ['order-management', 'End-to-End Order Management', 'Systems that make the operation visible from order intake to delivery and reporting.', 'Disconnected order, inventory and delivery data causes delays and manual tracking.', 'We combine order, inventory, workflow, integration and status monitoring in one management experience.', ['Real-time operational visibility', 'Less manual tracking', 'Scalable workflows'], ['Order flows', 'Inventory tracking', 'Status monitoring', 'Reporting']],
  ['ai-applications', 'AI Applications', 'Data-driven decision support, automated reporting, natural language processing and intelligent assistant solutions.', 'Repeated information work and scattered data slow down team decisions.', 'We design verifiable use cases together with data, user and system flows.', ['Faster information processing', 'Consistent outputs', 'Decision support'], ['Natural language processing', 'Intelligent assistants', 'Automated reporting', 'Voice dictation']],
  ['mobile-app-development', 'Mobile Application Development', 'Secure iOS and Android experiences for field teams, customers and internal users.', 'Desktop-bound processes create data loss and delays in the field.', 'We develop mobile usage scenarios with workflows suitable for online and field conditions.', ['Fast field operations', 'Consistent user experience', 'Centralized data flow'], ['iOS and Android', 'Role-based experience', 'Notifications', 'Enterprise integration']],
  ['digital-signage', 'Digital Signage Management', 'Centrally manage screen content for stores, offices, hospitals, factories and public spaces.', 'Distributed screens create operational load for content and broadcast tracking.', 'We bring content planning, scheduling, device management and remote publishing into one panel.', ['Centralized broadcast control', 'Consistent content', 'Faster updates'], ['Content planning', 'Scheduling', 'Device management', 'Remote publishing']],
  ['meeting-room-reservation', 'Meeting Room Reservation', 'Simplify resource planning with room availability, calendar integration and usage reporting.', 'Invisible occupancy and conflicting reservations make office resources inefficient.', 'We combine reservation, screen notifications, calendars and reporting in a shared flow.', ['Fewer conflicts', 'Easy planning', 'Measurable utilization'], ['Room availability', 'Calendar integration', 'Screen notifications', 'Usage reports']],
  ['map-based-applications', 'Map-Based Applications', 'Visual applications for field, route, territory and tracking processes powered by location data.', 'Location-based operations are difficult to monitor and plan without map context.', 'We turn location data into usable operations with business rules, field tasks and analytics.', ['Visual operation tracking', 'Better territory planning', 'Field visibility'], ['Map layers', 'Route planning', 'Territory management', 'Location analytics']],
  ['logistics-distribution', 'Cargo and Logistics Distribution', 'Manage distribution operations with planning, tracking, delivery management and reporting modules.', 'Fragmented tracking and delayed delivery information create pressure on cost and service quality.', 'We bring planning, field movement, delivery status and operational dashboards into a shared data flow.', ['Real-time visibility', 'Efficient planning', 'Cost control'], ['Distribution planning', 'Delivery tracking', 'Operation dashboards', 'Reporting']],
] as const;

export const solutions: ContentPage[] = data.map(([slug, title, summary, problem, approach, outcomes, capabilities]) => ({
  slug,
  title,
  eyebrow: 'Custom Software Solution',
  summary,
  problem,
  approach,
  outcomes: [...outcomes],
  capabilities: [...capabilities],
  questions: createQuestions(title, title),
  claimStatus: 'validated',
  seo: { title, description: summary },
}));
