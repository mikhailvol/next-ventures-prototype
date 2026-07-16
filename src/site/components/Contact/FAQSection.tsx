import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const FAQSection = () => {
  const faqs: FAQ[] = [
    {
      id: 0,
      question: 'What should I include when I reach out?',
      answer:
        'A short note on what you are building and why now, plus a deck or memo if you have one. Two paragraphs in the body of an email is plenty. We read every cold inbound and reply, even when the answer is no.',
    },
    {
      id: 1,
      question: 'How quickly will I hear back?',
      answer:
        'A partner replies to most founder notes within five business days. If you have a live process or specific timing constraint, say so in the first line and we will move on the same clock you are.',
    },
    {
      id: 2,
      question: 'What stages and check sizes do you write?',
      answer:
        'We lead and co-lead at pre-seed and seed, with selective Series A participation. Initial checks land between 500K and 3M, and we hold meaningful reserves for follow-ons through the early growth rounds.',
    },
    {
      id: 3,
      question: 'What is in scope for whole-person health?',
      answer:
        'Prevention, performance, care delivery, mental health, diagnostics, nutrition, fitness, and the infrastructure that connects them. If your work integrates upstream behavior with downstream clinical care, you are likely in scope.',
    },
    {
      id: 4,
      question: 'Do I need a warm introduction?',
      answer:
        'No. Warm intros are useful but not required. We read every cold deck that lands in the inbox, and a clear note from the founder beats a polished forward from a third party every time.',
    },
    {
      id: 5,
      question: 'What happens after a first call?',
      answer:
        'If there is mutual interest, we move to diligence: deeper conversations with the team, customer and clinical references, and the underwriting work specific to your category. Most decisions land within two to three weeks of the first partner call.',
    },
  ];

  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]));

  const handleToggle = (id: number) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id='contact-faq-section'
      className='relative bg-canvas overflow-hidden'
      style={{ paddingTop: '128px', paddingBottom: '128px' }}
      aria-labelledby='contact-faq-headline'
    >
      <div
        id='contact-faq-mesh-field'
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-15'
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(var(--fg-default)) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        id='contact-faq-container'
        className='relative mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[8.3%]'
      >
        <div
          id='contact-faq-header'
          className='flex flex-col items-center text-center gap-6 mb-20 md:mb-24'
        >
          <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>
            Before you write
          </span>
          <h2
            className='text-strong'
            style={{
              fontSize: 'clamp(34px, 5vw, 49px)',
              fontWeight: 360,
              lineHeight: 1.15,
              letterSpacing: '0',
            }}
          >
            Questions founders ask before sending a deck
          </h2>
          <p
            className='text-default/75 max-w-[52ch]'
            style={{
              fontSize: '17px',
              lineHeight: 1.5,
              letterSpacing: '0.01em',
            }}
          >
            Direct answers on what we fund, how we work, and what to expect after you hit send. If yours is not here, write us anyway.
          </p>
          <div
            id='contact-faq-ember'
            aria-hidden='true'
            className='h-px w-12 bg-accent mt-2'
          />
        </div>

        <ul id='contact-faq-list' className='border-t border-default'>
          {faqs.map(faq => {
            const isOpen = openItems.has(faq.id);
            return (
              <li
                key={faq.id}
                id={`contact-faq-item-${faq.id}`}
                className='border-b border-default'
              >
                <button
                  id={`contact-faq-trigger-${faq.id}`}
                  onClick={() => handleToggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`contact-faq-panel-${faq.id}`}
                  className='group w-full flex items-start justify-between gap-6 py-7 text-left transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#12284B]'
                >
                  <h3
                    className='text-strong pr-4'
                    style={{
                      fontSize: 'clamp(19px, 2vw, 24px)',
                      fontWeight: 480,
                      lineHeight: 1.25,
                    }}
                  >
                    {faq.question}
                  </h3>
                  <span
                    id={`contact-faq-icon-wrap-${faq.id}`}
                    className='mt-1 flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-default text-default transition-colors duration-200 ease-out group-hover:border-strong group-hover:text-strong'
                  >
                    {isOpen ? (
                      <Minus
                        id={`contact-faq-minus-${faq.id}`}
                        size={16}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Plus
                        id={`contact-faq-plus-${faq.id}`}
                        size={16}
                        strokeWidth={1.5}
                      />
                    )}
                  </span>
                </button>

                <div
                  id={`contact-faq-panel-${faq.id}`}
                  role='region'
                  aria-labelledby={`contact-faq-trigger-${faq.id}`}
                  className='grid transition-[grid-template-rows,opacity] duration-[600ms] ease-out'
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div
                    id={`contact-faq-panel-inner-${faq.id}`}
                    className='overflow-hidden'
                  >
                    <p
                      className='text-default/80 pb-7 pr-12 max-w-[60ch]'
                      style={{
                        fontSize: '16px',
                        lineHeight: 1.55,
                        letterSpacing: '0.01em',
                      }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
