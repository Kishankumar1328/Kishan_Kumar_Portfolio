'use client';

import { useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { FaGithub, FaGitlab, FaLinkedin } from 'react-icons/fa6';
import { CONTACT_LINKS, CONTACT_SERVICES, PERSON } from '@/data/social-links';
import {
  contactFormSchema,
  type ContactFormValues,
} from '@/lib/validations';
import type { ContactApiResponse } from '@/types/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const SOCIAL_RAIL_ITEMS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kishankumar1328/',
    icon: FaLinkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Kishankumar1328',
    icon: FaGithub,
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    href: 'https://gitlab.com/krss132005',
    icon: FaGitlab,
  },
] as const;

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<ContactApiResponse | null>(null);

  const otherInputRef = useRef<HTMLInputElement>(null);

  const emailLink = CONTACT_LINKS.find((l) => l.id === 'email');
  const phoneLink = CONTACT_LINKS.find((l) => l.id === 'phone');

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      services: [],
      otherService: '',
      message: '',
    },
  });

  const watchedName = useWatch({ control, name: 'name' });
  const watchedEmail = useWatch({ control, name: 'email' });
  const watchedServices = useWatch({ control, name: 'services' });
  const watchedOther = useWatch({ control, name: 'otherService' });
  const watchedMessage = useWatch({ control, name: 'message' });

  const requiredFilled =
    ((watchedName ?? '').trim().length > 0 ? 1 : 0) +
    ((watchedEmail ?? '').trim().length > 0 ? 1 : 0) +
    ((watchedMessage ?? '').trim().length > 0 ? 1 : 0);
  const serviceSelected = (watchedServices ?? []).length > 0 ? 1 : 0;
  const progress =
    requiredFilled === 3
      ? 100
      : Math.round(((requiredFilled + serviceSelected) / 4) * 100);

  const toggleService = (service: string) => {
    const current = watchedServices ?? [];
    const next = current.includes(service)
      ? current.filter((item) => item !== service)
      : [...current, service];
    setValue('services', next, { shouldDirty: true });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        emailLink?.value ?? 'krss132005@gmail.com'
      );
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setSubmission(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse & {
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setServerError(
          data.error ||
            'Unable to send your inquiry right now. Please try again.'
        );
        return;
      }

      setSubmission(data);
      if (data.mode === 'gmail-fallback' && data.gmailUrl) {
        window.open(data.gmailUrl, '_blank', 'noopener,noreferrer');
      } else {
        reset();
      }
    } catch {
      setServerError(
        'Network error while submitting your inquiry. Please try again or email krss132005@gmail.com directly.'
      );
    }
  };

  const hasOtherSelected = (watchedServices ?? []).includes('Other');

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing scroll-mt-[60px] md:scroll-mt-[72px]"
      style={{
        background:
          'radial-gradient(circle at 18% 18%, rgba(209,227,245,0.42) 0%, transparent 45%), radial-gradient(circle at 86% 84%, rgba(205,233,227,0.34) 0%, transparent 45%), linear-gradient(180deg, #F2F6FB 0%, var(--bg-primary) 100%)',
      }}
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 md:px-[4%] flex flex-col gap-7">
        {/* Centered Condensed Section Heading */}
        <h2
          id="contact-heading"
          className="text-center font-[family-name:var(--font-barlow)] font-extrabold text-[44px] sm:text-[54px] lg:text-[62px] leading-none tracking-[0.02em] uppercase text-[var(--accent-primary)]"
        >
          LET&apos;S CONNECT
        </h2>

        {/* Unified Outer Bento Container (max-width ~1480px, 44px radius, 12px outer padding) */}
        <Reveal>
          <div className="mx-auto w-full rounded-[30px] lg:rounded-[44px] border border-[rgba(16,28,42,0.11)] bg-white p-[12px] shadow-[0_12px_36px_-18px_rgba(16,28,42,0.10)]">
            <div className="contact-bento-grid grid grid-cols-1 gap-[12px]">
              {/* 1. Social Media Sidebar (Left 7% rail with outward protrusion on desktop) */}
              <aside
                aria-label="Social Profiles"
                className="lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-4 relative z-[3] rounded-[22px] lg:rounded-l-[32px] lg:rounded-r-[26px] border border-[rgba(16,28,42,0.11)] bg-[var(--palette-mist-ivory)] px-3 py-4 lg:py-16 flex flex-row lg:flex-col items-center justify-evenly gap-3"
              >
                <span aria-hidden="true" className="bento-social-bump" />
                {SOCIAL_RAIL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1.5 px-2 py-2 rounded-[12px] text-[var(--text-primary)] hover:bg-white/85 hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <Icon
                        className="size-6 lg:size-7 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] sm:text-xs font-semibold tracking-tight">
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </aside>

              {/* 2. Introduction Panel (Extended top-right wing + concave elbow & left notch) */}
              <div className="lg:col-start-2 lg:col-end-4 lg:row-start-1 lg:row-end-3 relative z-[1] lg:min-h-[412px]">
                <div
                  aria-hidden="true"
                  className="bento-intro-border pointer-events-none absolute inset-0 bg-[#C7DCEF]"
                />
                <div
                  aria-hidden="true"
                  className="bento-intro-fill pointer-events-none absolute inset-[1px]"
                  style={{
                    background:
                      'linear-gradient(148deg, #EDF4FB 0%, #E5F0FA 64%, #DCEAFB 100%)',
                  }}
                />

                <div className="relative z-[2] h-full p-6 sm:p-7 lg:pt-7 lg:pb-7 lg:pl-8 lg:pr-[24px] flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[17px] sm:text-[18px] font-bold text-[var(--text-primary)] leading-snug">
                      {PERSON.firstName} {PERSON.lastName}
                    </p>
                    <p className="text-[13px] font-medium text-[var(--text-secondary)] mt-0.5">
                      AI / ML Engineer
                    </p>

                    <div className="mt-4 lg:mt-5 lg:pr-[74px]">
                      <h3 className="font-[family-name:var(--font-barlow)] font-extrabold text-[44px] sm:text-[54px] lg:text-[58px] xl:text-[62px] leading-[0.95] tracking-[-0.01em] uppercase text-[var(--text-primary)]">
                        <span className="block">LET&apos;S BUILD</span>
                        <span className="block">SOMETHING</span>
                        <span className="block">INTELLIGENT.</span>
                      </h3>
                    </div>
                  </div>

                  <p className="lg:pl-2 lg:pr-[74px] text-[13.5px] sm:text-[14px] leading-[1.52] text-[var(--text-primary)]/90">
                    <span className="block border-l-2 border-[var(--accent-primary)] pl-3.5">
                      Open to AI engineering roles, agentic AI collaborations,
                      RAG architecture consulting, and production ML systems.
                    </span>
                  </p>
                </div>
              </div>

              {/* 3. Services & Focus Areas (Bottom of 33% column, 3x2 grid) */}
              <div className="lg:col-start-2 lg:col-end-3 lg:row-start-3 lg:row-end-4 rounded-[22px] lg:rounded-[26px] border border-[rgba(16,28,42,0.11)] bg-[var(--palette-mist-ivory)] p-5 sm:p-6">
                <h3 className="font-display text-[17px] sm:text-[19px] font-bold text-[var(--text-primary)] mb-3.5">
                  Services &amp; Focus Areas
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CONTACT_SERVICES.filter((s) => s !== 'Other').map(
                    (service) => {
                      const active = (watchedServices ?? []).includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          role="checkbox"
                          aria-checked={active}
                          onClick={() => toggleService(service)}
                          className={`min-h-[46px] px-2.5 py-2 rounded-[14px] text-[11.5px] sm:text-[12px] font-semibold leading-tight text-center border transition-all flex items-center justify-center gap-1 cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] shadow-xs'
                              : 'bg-white text-[var(--text-primary)] border-[rgba(16,28,42,0.10)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
                          }`}
                        >
                          {active && (
                            <Check
                              className="size-3 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{service}</span>
                        </button>
                      );
                    }
                  )}

                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={hasOtherSelected}
                    onClick={() => {
                      const willEnable = !hasOtherSelected;
                      toggleService('Other');
                      if (willEnable) {
                        setTimeout(() => otherInputRef.current?.focus(), 40);
                      }
                    }}
                    className={`min-h-[46px] px-2.5 py-2 rounded-[14px] text-[11.5px] sm:text-[12px] font-semibold leading-tight text-center border transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      hasOtherSelected
                        ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] shadow-xs'
                        : 'bg-white text-[var(--text-primary)] border-[rgba(16,28,42,0.10)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
                    }`}
                  >
                    {hasOtherSelected && (
                      <Check className="size-3 shrink-0" aria-hidden="true" />
                    )}
                    <span>Other</span>
                  </button>
                </div>

                {hasOtherSelected && (
                  <div className="mt-3">
                    <input
                      ref={otherInputRef}
                      type="text"
                      aria-label="Specify custom service requirement"
                      placeholder="Specify your custom requirement..."
                      value={watchedOther ?? ''}
                      onChange={(e) => setValue('otherService', e.target.value)}
                      className="w-full rounded-[10px] bg-white border border-[var(--accent-primary)]/50 px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                )}
              </div>

              {/* 4. Email Card (Top-right left slot) */}
              <div className="lg:col-start-4 lg:col-end-5 lg:row-start-1 lg:row-end-2 rounded-[22px] lg:rounded-[26px] border border-[rgba(16,28,42,0.11)] bg-[var(--palette-mist-ivory)] px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail
                    className="size-5.5 text-[var(--text-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[13px] font-bold text-[var(--text-primary)]">
                      Email
                    </span>
                    <a
                      href={emailLink?.href ?? 'mailto:krss132005@gmail.com'}
                      className="block text-[13px] sm:text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] truncate transition-colors"
                    >
                      {emailLink?.value ?? 'krss132005@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="h-7 w-px bg-[rgba(16,28,42,0.12)]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copiedEmail
                        ? 'Email copied to clipboard'
                        : 'Copy email address'
                    }
                    title={copiedEmail ? 'Copied!' : 'Copy email'}
                    className="size-8 rounded-[8px] flex items-center justify-center text-[var(--text-secondary)] hover:bg-white hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check
                        className="size-4 text-[var(--accent-secondary)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* 5. Phone Card (Top-right right slot, concentric 32px top-right corner) */}
              <a
                href={phoneLink?.href ?? 'tel:+916380383183'}
                className="lg:col-start-5 lg:col-end-6 lg:row-start-1 lg:row-end-2 group rounded-[22px] lg:rounded-[26px] lg:rounded-tr-[32px] border border-[rgba(16,28,42,0.11)] bg-[var(--palette-mist-ivory)] px-5 py-4 flex items-center gap-3.5 hover:border-[var(--accent-primary)]/50 transition-colors"
              >
                <Phone
                  className="size-5.5 text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] shrink-0 transition-colors"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-[13px] font-bold text-[var(--text-primary)]">
                    Phone
                  </span>
                  <span className="block text-[13px] sm:text-[13.5px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                    {phoneLink?.value ?? '+91 63803 83183'}
                  </span>
                </div>
              </a>

              {/* 6. Project Inquiry Form (Interlocking 60% right panel with 38px top-left curve) */}
              <form
                name="contact_inquiry"
                itemScope
                itemType="https://schema.org/ContactAction"
                data-mcp-tool="submit_project_inquiry"
                data-mcp-description="Direct project inquiry form to contact Kishankumar Sureshkumar with name, email, target AI/Web services, and project details."
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="lg:col-start-3 lg:col-end-6 lg:row-start-2 lg:row-end-4 relative z-[2] rounded-[22px] lg:rounded-[26px] lg:rounded-tl-[38px] lg:rounded-br-[32px] border border-[rgba(16,28,42,0.11)] bg-white p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[22px] sm:text-[25px] font-bold text-[var(--text-primary)]">
                      Project Inquiry
                    </h3>
                    {progress > 0 && (
                      <span
                        aria-live="polite"
                        className="font-mono text-[11px] px-2.5 py-1 rounded-[8px] bg-[var(--bg-muted)] border border-[var(--border-color)] text-[var(--accent-primary)] font-semibold shrink-0"
                      >
                        {progress}% COMPLETE
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="contact-name">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-name"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        {...register('name')}
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs font-medium text-red-700">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="contact-email">
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs font-medium text-red-700">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="contact-message">
                      Project Details <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell me about your project, goals, requirements, timeline, or the kind of help you're looking for..."
                      aria-invalid={Boolean(errors.message)}
                      {...register('message')}
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs font-medium text-red-700">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 px-4 py-3 rounded-[10px] bg-red-50 border border-red-300 text-sm text-red-800"
                    >
                      <AlertCircle
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {submission && (
                    <div
                      role="status"
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-[10px] bg-[var(--palette-pastel-mint)]/55 border border-[var(--accent-secondary)] text-sm text-[var(--text-primary)]"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2
                          className="size-4 text-[var(--accent-primary)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{submission.message}</span>
                      </div>
                      <a
                        href={submission.gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4 shrink-0"
                      >
                        Open Gmail draft
                      </a>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-[14px] text-[15px] font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Inquiry</span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
