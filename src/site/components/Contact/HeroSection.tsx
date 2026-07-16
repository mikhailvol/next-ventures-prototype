import { Sparkles, HeartPulse, Activity, Microscope, Network, Users } from 'lucide-react';

const FormInput = ({
  id,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  id: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) => {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      className='palette-small-text w-full rounded-full px-5 py-3 bg-subtle border border-default text-strong placeholder:text-default/50 focus:outline-none focus:ring-1 focus:ring-strong transition-colors'
    />
  );
};

const FormSelect = ({
  id,
  name,
  placeholder,
  options,
  required,
}: {
  id: string;
  name: string;
  placeholder: string;
  options: { value: string }[];
  required?: boolean;
}) => {
  return (
    <div id={`${id}-wrapper`} className='relative w-full'>
      <select
        id={id}
        name={name}
        defaultValue=''
        required={required}
        className='palette-small-text w-full appearance-none rounded-full px-5 py-3 pr-10 bg-subtle border border-default text-default focus:outline-none focus:ring-1 focus:ring-strong transition-colors cursor-pointer'
      >
        <option value='' disabled>
          {placeholder}
        </option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.value}
          </option>
        ))}
      </select>
      <svg
        id={`${id}-chevron`}
        className='pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-default/60'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        viewBox='0 0 24 24'
      >
        <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
      </svg>
    </div>
  );
};

const FocusItem = ({
  id,
  icon: Icon,
  label,
}: {
  id: string;
  icon: React.ElementType;
  label: string;
}) => (
  <div id={id} className='flex items-start gap-3 border-t border-default pt-4'>
    <span
      id={`${id}-icon-wrapper`}
      className='flex-shrink-0 mt-0.5 text-strong'
    >
      <Icon className='w-5 h-5' strokeWidth={1.5} />
    </span>
    <span className='text-default/85 palette-small-text'>{label}</span>
  </div>
);

export const HeroSection = () => {
  const focusAreas = [
    { id: 'contact-hero-focus-prevention', icon: HeartPulse, label: 'Prevention and proactive engagement' },
    { id: 'contact-hero-focus-performance', icon: Activity, label: 'Performance, fitness, and nutrition' },
    { id: 'contact-hero-focus-care', icon: Sparkles, label: 'Care delivery and mental health' },
    { id: 'contact-hero-focus-diagnostics', icon: Microscope, label: 'Diagnostics and continuous sensing' },
    { id: 'contact-hero-focus-infrastructure', icon: Network, label: 'Healthcare infrastructure and rails' },
    { id: 'contact-hero-focus-founders', icon: Users, label: 'Pre-seed and seed founders, decade horizons' },
  ];

  const stageOptions = [
    { value: 'Pre-seed' },
    { value: 'Seed' },
    { value: 'Series A' },
    { value: 'Exploring / not yet raising' },
  ];

  const categoryOptions = [
    { value: 'Prevention and proactive engagement' },
    { value: 'Performance, fitness, nutrition' },
    { value: 'Care delivery and mental health' },
    { value: 'Diagnostics and sensing' },
    { value: 'Healthcare infrastructure' },
    { value: 'Other' },
  ];

  return (
    <section id='contact-hero-section' className='bg-canvas w-full relative overflow-hidden'>
      <div
        id='contact-hero-mesh-field'
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-15'
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(var(--fg-default)) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        id='contact-hero-inner'
        className='relative max-w-[1200px] mx-auto px-6 md:px-12 lg:px-[8.3%] pt-40 lg:pt-48 pb-24 lg:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20'
      >
        <div
          id='contact-hero-left'
          className='lg:col-span-6 flex flex-col justify-between gap-12'
        >
          <div id='contact-hero-copy' className='flex flex-col gap-8'>
            <div id='contact-hero-eyebrow-row' className='flex items-center gap-3'>
              <span
                id='contact-hero-eyebrow-dot'
                aria-hidden='true'
                className='inline-block w-1.5 h-1.5 rounded-full bg-accent'
              />
              <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>Send us your deck</span>
            </div>

            <h1
              className='text-strong'
              style={{
                fontSize: 'clamp(40px, 6vw, 72px)',
                fontWeight: 360,
                lineHeight: 1.1,
                letterSpacing: '0',
              }}
            >Tell us what you are building.</h1>

            <p
              className='text-default max-w-[52ch]'
              style={{
                fontSize: '18px',
                lineHeight: 1.5,
                letterSpacing: '0.01em',
              }}
            >We read every founder note that lands in the inbox. If you are working across prevention, performance, care delivery, diagnostics, or the infrastructure connecting them, we want to hear what you are seeing on the ground, before the polished memo is ready.</p>
          </div>

          <div id='contact-hero-focus-block' className='flex flex-col gap-6'>
            <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>Where we invest</span>
            <div
              id='contact-hero-focus-grid'
              className='grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2'
            >
              {focusAreas.map(area => (
                <FocusItem
                  key={area.id}
                  id={area.id}
                  icon={area.icon}
                  label={area.label}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          id='contact-hero-right'
          className='lg:col-span-6 flex flex-col'
        >
          <div
            id='contact-hero-form-card'
            className='bg-subtle/60 border border-default p-8 md:p-10 flex flex-col gap-6'
          >
            <div id='contact-hero-form-header' className='flex flex-col gap-2'>
              <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>Founders</span>
              <h2
                className='text-strong'
                style={{
                  fontSize: 'clamp(24px, 2.4vw, 32px)',
                  fontWeight: 480,
                  lineHeight: 1.2,
                }}
              >Start a conversation</h2>
            </div>

            <form
              id='contact-hero-form'
              className='cc-contact-form flex flex-col gap-4'
              onSubmit={(event) => { event.preventDefault(); alert('TODO: Replace with embed form link'); }}
            >
              <div id='contact-hero-name-row' className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <FormInput
                  id='contact-hero-form-first-name'
                  name='first_name'
                  placeholder='First name*'
                  required
                />
                <FormInput
                  id='contact-hero-form-last-name'
                  name='last_name'
                  placeholder='Last name*'
                  required
                />
              </div>

              <FormInput
                id='contact-hero-form-email'
                name='business_email'
                type='email'
                placeholder='Work email*'
                required
              />

              <FormInput
                id='contact-hero-form-company'
                name='company'
                placeholder='Company*'
                required
              />

              <FormSelect
                id='contact-hero-form-stage'
                name='stage'
                placeholder='Stage you are raising at*'
                options={stageOptions}
                required
              />

              <FormSelect
                id='contact-hero-form-category'
                name='category'
                placeholder='Category you are building in*'
                options={categoryOptions}
                required
              />

              <textarea
                id='contact-hero-form-notes'
                name='notes'
                placeholder='What are you building, and why now?'
                rows={3}
                className='palette-small-text w-full rounded-2xl px-5 py-3 bg-subtle border border-default text-strong placeholder:text-default/50 focus:outline-none focus:ring-1 focus:ring-strong transition-colors resize-none'
              />

              <button
                id='contact-hero-form-submit'
                type='submit'
                className='palette-small-text w-full rounded-full py-3.5 font-medium transition-colors duration-200 bg-accent text-on-accent hover:brightness-110'
              >
                <span>Send to a partner</span>
              </button>
            </form>

            <p className='palette-small-text text-muted leading-relaxed'>First reply comes from a partner, not an associate, usually within five business days. Anything you send is treated as confidential and is never shared outside the firm without your written consent.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
