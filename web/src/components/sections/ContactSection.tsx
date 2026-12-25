import { FormEvent, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  CONSULTATION_REF_PRESETS,
  INQUIRY_INTERESTS,
  STUDIO,
  type ConsultationRefPreset,
  type InquiryDraft,
} from '../../data/nas';
import { lockScroll, scrollToTarget, unlockScroll } from '../../hooks/useLenis';
import {
  persistRefKeyword,
  readPersistedRefKeyword,
  setAttributionTag,
  trackEvent,
} from '../../lib/analytics';
import { useArchitecturalReveal, useMagneticButton } from '../../hooks/useMotionPrimitives';

interface ContactSectionProps {
  externalDraft?: InquiryDraft | null;
}

export function ContactSection({ externalDraft }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);
  const whatsappBtnRef = useRef<HTMLAnchorElement>(null);

  const [selectedInterest, setSelectedInterest] = useState<string>(INQUIRY_INTERESTS[0]);
  const [activeRef, setActiveRef] = useState<ConsultationRefPreset | null>(null);
  const [activeCtaDraft, setActiveCtaDraft] = useState<InquiryDraft | null>(null);
  const [messageText, setMessageText] = useState('');
  const lastAutoFilledRef = useRef('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>(STUDIO.whatsappHref);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useArchitecturalReveal(sectionRef);
  useMagneticButton(submitBtnRef, 5);
  useMagneticButton(whatsappBtnRef, 5);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRef = (params.get('ref') || params.get('kw') || params.get('campaign') || '').trim().toUpperCase();
    const rawRef = urlRef || readPersistedRefKeyword();
    if (!rawRef) return;

    if (urlRef) persistRefKeyword(urlRef);

    const matched: ConsultationRefPreset =
      CONSULTATION_REF_PRESETS[rawRef] || {
        keyword: rawRef,
        title: `Social Reel Inquiry (${rawRef})`,
        scope: INQUIRY_INTERESTS[0],
        promptHint: `Came from NAS video keyword "${rawRef}". Sharing my Chennai project details (plot/area & locality): `,
      };

    setActiveRef(matched);
    setActiveCtaDraft(null);
    setSelectedInterest(matched.scope);
    setMessageText((prev) => {
      if (!prev.trim() || prev === lastAutoFilledRef.current) {
        lastAutoFilledRef.current = matched.promptHint;
        return matched.promptHint;
      }
      return prev;
    });
    setAttributionTag('ref_keyword', matched.keyword);
    setAttributionTag('inquiry_scope', matched.scope);

    // Only fire landing event & auto-scroll when arriving fresh with a URL query param
    if (!urlRef) return;

    trackEvent('ref_keyword_landed', { keyword: matched.keyword, scope: matched.scope });

    // Smoothly bring the consultation form into view after ScrollTrigger settles
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        scrollToTarget(contactEl, { offset: -84, duration: 0.9 });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!externalDraft) return;
    setActiveRef(null);
    setActiveCtaDraft(externalDraft);
    setSelectedInterest(externalDraft.scope);
    setMessageText((prev) => {
      if (!prev.trim() || prev === lastAutoFilledRef.current) {
        lastAutoFilledRef.current = externalDraft.promptHint;
        return externalDraft.promptHint;
      }
      return prev;
    });
  }, [externalDraft]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen) {
      if (!dialog.open) dialog.showModal();
      lockScroll();
      return () => {
        unlockScroll();
      };
    }
    if (dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  const buildWhatsappHref = (name: string, phone: string, scope: string, details: string) => {
    const refLine = activeRef ? `\nReel Keyword: ${activeRef.keyword}` : '';
    const text = [
      'Hello NAS Design & Construction,',
      `Name: ${name || 'Website Visitor'}`,
      phone ? `Phone: ${phone}` : '',
      `Scope: ${scope}${refLine}`,
      details ? `Brief: ${details}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/919952240055?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    const formEl = e.currentTarget;
    trackEvent('lead_form_submit_start', {
      scope: selectedInterest,
      ref_keyword: activeRef?.keyword || 'direct',
    });

    try {
      const formData = new FormData(formEl);
      const nameVal = String(formData.get('Name') || '');
      const phoneVal = String(formData.get('Phone') || '');
      const msgVal = String(formData.get('Message') || '');
      const refCode = activeRef?.keyword || readPersistedRefKeyword() || 'direct';
      formData.set('Inquiry Type', selectedInterest);
      formData.set('ref_keyword', refCode);
      setAttributionTag('inquiry_scope', selectedInterest);
      const leadSource = activeRef
        ? `Auto-DM / Reel Keyword: ${activeRef.keyword} (${activeRef.title})`
        : activeCtaDraft
          ? `Website CTA: ${activeCtaDraft.sourceLabel} (${activeCtaDraft.title})`
          : 'Direct Website Visit';
      formData.set('Lead Source', leadSource);
      formData.set(
        'subject',
        activeRef
          ? `[${activeRef.keyword}] New Consultation Inquiry | NAS Design & Construction`
          : activeCtaDraft
            ? `[${activeCtaDraft.title}] New Consultation Inquiry | NAS Design & Construction`
            : 'New Consultation Inquiry | NAS Design & Construction'
      );

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const data = await res.json();

      if (res.ok && data.success) {
        trackEvent('lead_form_submit_success', {
          scope: selectedInterest,
          ref_keyword: activeRef?.keyword || 'direct',
        });
        setLastWhatsappUrl(buildWhatsappHref(nameVal, phoneVal, selectedInterest, msgVal));
        formEl.reset();
        setMessageText('');
        lastAutoFilledRef.current = '';
        setActiveCtaDraft(null);
        setModalOpen(true);
      } else {
        trackEvent('lead_form_submit_error', { reason: 'api_error' });
        setErrorMsg('Could not send right now. Please try again or message us directly on WhatsApp.');
      }
    } catch {
      trackEvent('lead_form_submit_error', { reason: 'network_error' });
      setErrorMsg('Network issue while sending inquiry. Please message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-nas-midnight text-white overflow-hidden pt-24 sm:pt-32 pb-20"
    >
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Studio Invitation */}
          <div className="lg:col-span-5">
            <div data-reveal="heading">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-nas-amber mb-4">
                08 // Get In Touch
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.04]">
                Begin your{' '}
                <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                  NAS
                </span>{' '}
                journey.
              </h2>
            </div>
            <div data-reveal="rule" className="w-16 h-[2px] bg-nas-amber mt-6 mb-7" />
            <p data-reveal="up" className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Share your Chennai plot dimensions, location, or interior brief to schedule a feasibility review at our Nungambakkam studio.
            </p>

            {/* Studio Contact Ledger */}
            <div data-reveal="up" className="mt-10 divide-y divide-white/12 border-t border-white/12">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Studio Office
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 mt-1 leading-snug">
                    {STUDIO.address}
                  </p>
                  <a
                    href={STUDIO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 font-mono text-xs font-bold text-nas-amber hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Direct Studio Line
                  </div>
                  <a
                    href={STUDIO.phoneHref}
                    onClick={() => trackEvent('phone_click', { placement: 'contact_card' })}
                    className="font-display text-lg font-bold text-white hover:text-nas-amber transition-colors block mt-0.5"
                  >
                    {STUDIO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Email Desk
                  </div>
                  <a
                    href={`mailto:${STUDIO.primaryEmail}`}
                    onClick={() => trackEvent('email_click', { placement: 'contact_card' })}
                    className="text-sm sm:text-base font-medium text-white hover:text-nas-amber transition-colors block break-all mt-0.5"
                  >
                    {STUDIO.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${STUDIO.secondaryEmail}`}
                    className="text-xs sm:text-sm text-slate-400 hover:text-nas-amber transition-colors block break-all mt-0.5"
                  >
                    {STUDIO.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>

            <div data-reveal="up" className="mt-7 flex flex-col gap-5">
              <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Studio Hours: {STUDIO.hoursDetail} (IST)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-nas-amber shrink-0" aria-hidden="true" />
                  <span>Direct B.Arch + B.Tech feasibility review &amp; line-item BOQ</span>
                </div>
              </div>

              <a
                ref={whatsappBtnRef}
                href={STUDIO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'contact_cta' })}
                className="nas-cta-sheen inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-7 py-3.5 rounded-full font-display text-sm font-extrabold uppercase tracking-wider shadow-[0_12px_28px_rgba(253,165,2,0.28)] transition-colors"
              >
                <MessageCircle className="relative z-10 w-4 h-4" aria-hidden="true" />
                <span className="relative z-10">Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Consultation Form with Interest Pills (Web3Forms) */}
          <div
            data-reveal="up"
            className="lg:col-span-7 bg-white/[0.04] border border-white/12 rounded-3xl p-6 sm:p-10 backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-white/10">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nas-amber">
                  Project Brief Desk
                </div>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Request a Feasibility Review
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] font-bold text-nas-amber tracking-wider">
                RESPONSE WITHIN 24H
              </span>
            </div>

            {(activeRef || activeCtaDraft) && (
              <div className="nas-stage-enter mb-7 rounded-2xl border border-nas-amber/55 bg-nas-amber/12 px-4 py-3.5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs sm:text-sm">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber">
                      {activeRef
                        ? `Direct Consultation Link · Keyword: ${activeRef.keyword}`
                        : `Pre-Filled From ${activeCtaDraft?.sourceLabel}`}
                    </div>
                    <p className="text-slate-100 mt-0.5 leading-snug">
                      {activeRef ? activeRef.title : activeCtaDraft?.title} pre-selected below. Add your Chennai locality and number to lock your studio review.
                    </p>
                  </div>
                </div>
                {!activeRef && activeCtaDraft && (
                  <button
                    type="button"
                    onClick={() => setActiveCtaDraft(null)}
                    aria-label="Dismiss pre-filled notice"
                    className="p-1 text-slate-300 hover:text-white cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7">
              <input type="hidden" name="access_key" value={STUDIO.web3formsKey} />
              <input
                type="hidden"
                name="subject"
                value="New Consultation Inquiry | NAS Design & Construction"
              />
              <input type="hidden" name="from_name" value="NAS Design & Construction Website" />
              <input type="hidden" name="ref_keyword" value={activeRef?.keyword || 'direct'} />
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="nas-name"
                    className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="nas-name"
                    name="Name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your full name"
                    className="nas-field w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-400 rounded-sm transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="nas-phone"
                    className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-2"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="nas-phone"
                    name="Phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="[+0-9\s\-()]{8,20}"
                    title="Enter a valid phone or WhatsApp number (e.g. +91 98400 12345)"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className="nas-field w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-400 rounded-sm transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="nas-email"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="nas-email"
                  name="Email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="nas-field w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-400 rounded-sm transition-colors"
                />
              </div>

              {/* Project Scope Selection Pills */}
              <fieldset>
                <legend className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-3">
                  Project Scope
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_INTERESTS.map((pill) => {
                    const active = selectedInterest === pill;
                    return (
                      <button
                        key={pill}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedInterest(pill)}
                        className={`min-h-[38px] px-4 py-2 rounded-full text-xs font-display font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-nas-amber text-nas-navy border-nas-amber shadow-sm scale-[1.02]'
                            : 'bg-white/6 text-slate-200 border-white/18 hover:border-nas-amber/60 hover:text-white'
                        }`}
                      >
                        {pill}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Project Brief */}
              <div>
                <label
                  htmlFor="nas-message"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="nas-message"
                  name="Message"
                  rows={3}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share your plot size, Chennai neighborhood (e.g. Anna Nagar, Adyar, Nungambakkam), built-up area, or renovation goals..."
                  className="nas-field w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-400 rounded-sm transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-nas-coral/60 bg-nas-coral/20 px-4 py-3 text-sm text-rose-100"
                >
                  {errorMsg}{' '}
                  <a
                    href={STUDIO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-nas-amber"
                  >
                    WhatsApp {STUDIO.phoneDisplay}
                  </a>
                </div>
              )}

              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    ref={submitBtnRef}
                    type="submit"
                    disabled={submitting}
                    className="nas-cta-sheen inline-flex items-center gap-3 bg-white hover:bg-nas-amber text-nas-navy px-7 py-3.5 rounded-full font-display text-sm font-extrabold tracking-tight transition-colors shadow-lg disabled:opacity-60 cursor-pointer"
                  >
                    <span className="relative z-10">
                      {submitting ? 'Sending Inquiry...' : 'Send Studio Enquiry'}
                    </span>
                    <span className="relative z-10 w-6 h-6 rounded-full bg-nas-navy text-nas-amber flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <span className="font-mono text-[11px] text-slate-400">
                    Direct to studio desk · Zero spam
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Privacy note: By submitting, you agree to our{' '}
                  <a
                    href={STUDIO.privacyPolicyUrl}
                    onClick={() => trackEvent('privacy_policy_click', { placement: 'contact_form' })}
                    className="text-nas-amber underline underline-offset-2 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>{' '}
                  (DPDP Act 2023). Your contact details are used solely by NAS Design &amp; Construction to respond to your project inquiry and are never sold or shared with third-party lead aggregators.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Native Top-Layer Success Feedback Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="nas-success-title"
        className="nas-dialog"
        onCancel={(e) => {
          e.preventDefault();
          setModalOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
      >
        <div className="max-w-md mx-auto bg-white text-nas-ink rounded-3xl p-8 sm:p-10 text-center shadow-2xl border-2 border-nas-amber max-h-[90svh] overflow-y-auto">
          <div className="w-16 h-16 bg-nas-navy text-nas-amber rounded-full flex items-center justify-center mx-auto mb-5 shadow-md">
            <Check className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-nas-amber-text mb-1.5">
            Studio Desk Confirmed
          </p>
          <h3 id="nas-success-title" className="font-display text-2xl font-extrabold text-nas-navy mb-2">
            Inquiry Received
          </h3>
          <p className="text-sm sm:text-base text-nas-slate mb-7 leading-relaxed">
            Thank you. Our Nungambakkam architecture and civil engineering team has received your project brief and will respond within 24 hours.
          </p>
          <div className="space-y-3">
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { placement: 'success_modal' })}
              className="w-full inline-flex items-center justify-center gap-2 bg-nas-amber hover:bg-nas-amber-hover text-nas-navy py-3.5 px-6 rounded-full font-display text-sm font-extrabold uppercase tracking-wider transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Also Send Brief on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="w-full bg-nas-navy hover:bg-nas-navy/90 text-white py-3 px-6 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
