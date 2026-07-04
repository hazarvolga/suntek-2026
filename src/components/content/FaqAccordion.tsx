import type { Answer, Locale } from '@/content';

export default function FaqAccordion({
  answers,
  locale,
}: {
  answers: Answer[];
  locale: Locale;
}) {
  return (
    <div className="faq-accordion">
      {answers.map((answer, index) => (
        <details className="faq-panel" key={answer.question} name={`faq-${locale}`} open={index === 0}>
          <summary>
            <span>{answer.question}</span>
            <span className="faq-icon" aria-hidden="true">+</span>
          </summary>
          <div className="faq-panel-body">
            <p>{answer.shortAnswer}</p>
            <p>{answer.detail}</p>
          </div>
        </details>
      ))}
      <p className="faq-note">
        {locale === 'tr'
          ? 'Yanıtlar proje kapsamı ve entegrasyon ihtiyaçları netleştikçe detaylandırılır.'
          : 'Answers are refined as project scope and integration needs become clear.'}
      </p>
    </div>
  );
}
