import type { ContentPage } from '../types';

export const products: ContentPage[] = [
  {
    slug: 'ai-medical-reporting',
    title: 'AI-Powered Medical Reporting Assistant',
    eyebrow: 'Ready Software Product',
    summary: 'A voice dictation supported reporting and text editing experience for pathology and radiology teams.',
    problem: 'Heavy reporting workloads, repeated text operations and standardization needs create pressure on clinical teams.',
    approach: 'We align voice dictation, text editing suggestions and enterprise integration options with the existing workflow.',
    outcomes: ['Faster reporting workflow', 'More consistent text structure', 'Reduced repetitive workload'],
    capabilities: ['Voice dictation', 'Text editing suggestions', 'Pathology and radiology workflows', 'Enterprise integration'],
    questions: [
      { question: 'How does the medical reporting assistant work?', shortAnswer: 'It helps prepare report drafts with voice dictation and AI-supported text processing.', detail: 'Final clinical validation and approval remains with the authorized healthcare professional.' },
      { question: 'Which laboratories is it suitable for?', shortAnswer: 'It targets pathology and radiology reporting processes.', detail: 'Compatibility, integration and data requirements are evaluated per institution.' },
      { question: 'Can it connect to existing systems?', shortAnswer: 'Integration can be planned when technical access and security conditions are suitable.', detail: 'Scope is clarified after demo and technical analysis.' },
    ],
    claimStatus: 'validated',
    seo: { title: 'AI-Powered Medical Reporting', description: 'Voice dictation supported reporting assistant for pathology and radiology.' },
  },
  {
    slug: 'license-plate-parking-management',
    title: 'License Plate Recognition and Parking Management',
    eyebrow: 'Ready Software Product',
    summary: 'A parking solution that centralizes vehicle entry-exit, authorization, subscriptions, records and reporting.',
    problem: 'Manual vehicle control and scattered records slow down access and reduce operational visibility.',
    approach: 'We combine license plate recognition data with authorization, visitor, subscription and reporting flows in one management panel.',
    outcomes: ['Controlled access', 'Fast vehicle passage', 'Recorded and traceable operation'],
    capabilities: ['Automatic plate recognition', 'Entry-exit records', 'Subscriber and visitor management', 'Central reporting'],
    questions: [
      { question: 'What does the parking management system manage?', shortAnswer: 'It manages vehicle access, authorization, subscriptions, visitors and record processes.', detail: 'Field hardware and software scope is defined after discovery.' },
      { question: 'Can it integrate with an existing parking area?', shortAnswer: 'Integration can be evaluated with suitable barriers, cameras and system interfaces.', detail: 'Compatibility is verified during technical discovery.' },
      { question: 'Can multiple locations be managed?', shortAnswer: 'Central management needs can be included in the solution scope.', detail: 'Location, role and reporting models are clarified during project analysis.' },
    ],
    claimStatus: 'validated',
    seo: { title: 'License Plate Recognition and Parking Management', description: 'Central management solution for vehicle access and parking operations.' },
  },
];
