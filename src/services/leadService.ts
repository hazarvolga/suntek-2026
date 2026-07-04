export type LeadIntent = 'project' | 'demo';

export interface LeadInput {
  intent: LeadIntent;
  name: string;
  email: string;
  company: string;
  message: string;
}

export class LeadSubmissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LeadSubmissionError';
  }
}

export async function submitLead(input: LeadInput) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

  if (!endpoint) {
    throw new LeadSubmissionError('Form bağlantısı henüz yapılandırılmadı.');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new LeadSubmissionError('Talebiniz gönderilemedi. Lütfen tekrar deneyin.');
  }
}
