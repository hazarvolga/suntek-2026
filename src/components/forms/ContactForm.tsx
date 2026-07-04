'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import VisualImage from '@/components/media/VisualImage';
import { getVisual, operationsVisual } from '@/content/visuals';
import { LeadSubmissionError, submitLead, type LeadInput, type LeadIntent } from '@/services/leadService';

type LeadFormErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const copy = {
  tr: {
    intentTitle: 'Seçili talep tipi',
    projectLabel: 'Özel yazılım projesi',
    demoLabel: 'Hazır ürün demosu',
    projectSummary: 'İhtiyacınızın kapsamını, entegrasyon noktalarını ve hızlı MVP yolunu birlikte çıkaralım.',
    demoSummary: 'Hazır ürün demosu, uygunluk değerlendirmesi ve devreye alma senaryosunu netleştirelim.',
    legend: 'Talep türü',
    name: 'Ad soyad veya kurum adı',
    email: 'E-posta',
    company: 'Şirket',
    message: 'Mesaj',
    submit: 'Gönder',
    submitting: 'Gönderiliyor...',
    success: 'Talebiniz alındı. Suntek ekibi sizinle iletişime geçecek.',
    genericError: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin.',
    validation: {
      name: 'Ad soyad veya kurum adı gerekli.',
      email: 'E-posta adresi gerekli.',
      message: 'Mesaj alanı gerekli.',
    },
  },
  en: {
    intentTitle: 'Selected request type',
    projectLabel: 'Custom software project',
    demoLabel: 'Ready product demo',
    projectSummary: 'Let’s define your scope, integration points and fastest MVP path together.',
    demoSummary: 'Let’s clarify product fit, demo flow and rollout scenario.',
    legend: 'Request type',
    name: 'Full name or company name',
    email: 'Email',
    company: 'Company',
    message: 'Message',
    submit: 'Send',
    submitting: 'Sending...',
    success: 'Your request has been received. The Suntek team will contact you.',
    genericError: 'Your request could not be sent. Please try again.',
    validation: {
      name: 'Full name or company name is required.',
      email: 'Email address is required.',
      message: 'Message is required.',
    },
  },
} as const;

function createInitialLead(intent: LeadIntent = 'project'): LeadInput {
  return {
    intent,
    name: '',
    email: '',
    company: '',
    message: '',
  };
}

function getIntentFromLocation(): LeadIntent {
  if (typeof window === 'undefined') return 'project';
  return new URLSearchParams(window.location.search).get('intent') === 'demo' ? 'demo' : 'project';
}

export default function ContactForm({ locale }: { locale: 'tr' | 'en' }) {
  const t = copy[locale];
  const [routeIntent, setRouteIntent] = useState<LeadIntent>('project');
  const [lead, setLead] = useState<LeadInput>(() => createInitialLead('project'));
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const intent = getIntentFromLocation();
      setRouteIntent(intent);
      setLead(current => current.intent === intent ? current : { ...current, intent });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const isPending = status === 'pending';
  const intentLabel = useMemo(
    () => lead.intent === 'project' ? t.projectLabel : t.demoLabel,
    [lead.intent, t.demoLabel, t.projectLabel],
  );
  const intentSummary = lead.intent === 'project' ? t.projectSummary : t.demoSummary;
  const intentVisual = lead.intent === 'demo' ? getVisual('order-management') : operationsVisual;

  function validateLead(input: LeadInput): LeadFormErrors {
    const nextErrors: LeadFormErrors = {};
    if (!input.name.trim()) nextErrors.name = t.validation.name;
    if (!input.email.trim()) nextErrors.email = t.validation.email;
    if (!input.message.trim()) nextErrors.message = t.validation.message;
    return nextErrors;
  }

  function updateField(field: keyof LeadInput, value: string) {
    setLead(current => ({ ...current, [field]: value }));
    setErrors(current => {
      const next = { ...current };
      delete next[field as keyof LeadFormErrors];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateLead(lead);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('pending');
    setStatusText('');
    try {
      await submitLead({
        ...lead,
        name: lead.name.trim(),
        email: lead.email.trim(),
        company: lead.company.trim(),
        message: lead.message.trim(),
      });
      setLead(createInitialLead(routeIntent));
      setStatus('success');
      setStatusText(t.success);
    } catch (error) {
      setStatus('error');
      setStatusText(error instanceof LeadSubmissionError ? error.message : t.genericError);
    }
  }

  return (
    <div className="contact-form-grid">
      <div>
        <div className="contact-intent-card">
          <VisualImage
            src={intentVisual.src}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 860px) 100vw, 45vw"
            className="contact-intent-media"
          />
          <div className="contact-intent-content">
            <p>{t.intentTitle}</p>
            <h2>{intentLabel}</h2>
            <p>{intentSummary}</p>
          </div>
        </div>
      </div>
      <form onSubmit={onSubmit} noValidate className="contact-form">
        <fieldset className="intent-fieldset">
          <legend>{t.legend}</legend>
          {(['project', 'demo'] as LeadIntent[]).map(intent => (
            <label key={intent} className={`intent-option ${lead.intent === intent ? 'is-active' : ''}`}>
              <input
                type="radio"
                name="intent"
                value={intent}
                checked={lead.intent === intent}
                onChange={() => updateField('intent', intent)}
              />
              {intent === 'project' ? t.projectLabel : t.demoLabel}
            </label>
          ))}
        </fieldset>

        <div className="form-fields">
          <label>
            <span>{t.name}</span>
            <input aria-invalid={Boolean(errors.name)} value={lead.name} onChange={event => updateField('name', event.target.value)} />
            {errors.name ? <small>{errors.name}</small> : null}
          </label>
          <label>
            <span>{t.email}</span>
            <input aria-invalid={Boolean(errors.email)} type="email" value={lead.email} onChange={event => updateField('email', event.target.value)} />
            {errors.email ? <small>{errors.email}</small> : null}
          </label>
          <label>
            <span>{t.company}</span>
            <input value={lead.company} onChange={event => updateField('company', event.target.value)} />
          </label>
          <label>
            <span>{t.message}</span>
            <textarea aria-invalid={Boolean(errors.message)} value={lead.message} onChange={event => updateField('message', event.target.value)} rows={5} />
            {errors.message ? <small>{errors.message}</small> : null}
          </label>
        </div>

        <div aria-live="polite" className={`form-status ${status === 'error' ? 'is-error' : ''}`}>
          {statusText}
        </div>
        <button disabled={isPending} className="button contact-submit">
          {isPending ? t.submitting : t.submit}
        </button>
      </form>
    </div>
  );
}
