import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import {
  CONSULTATION_REF_PRESETS,
  INQUIRY_INTERESTS,
  STUDIO,
  type ConsultationRefPreset,
} from '../../data/nas';

export function ContactSection() {
  const [selectedInterest, setSelectedInterest] = useState<string>(INQUIRY_INTERESTS[0]);
  const [activeRef, setActiveRef] = useState<ConsultationRefPreset | null>(null);
  const [messageText, setMessageText] = useState('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>(STUDIO.whatsappHref);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawRef = (params.get('ref') || params.get('kw') || params.get('campaign') || '').trim().toUpperCase();
    if (!rawRef) return;

    const matched: ConsultationRefPreset =
      CONSULTATION_REF_PRESETS[rawRef] || {
        keyword: rawRef,
        title: `Social Reel Inquiry (${rawRef})`,
        scope: INQUIRY_INTERESTS[0],
        promptHint: `Came from NAS video keyword "${rawRef}". Sharing my Chennai project details (plot/area & locality): `,
      };

    setActiveRef(matched);
    setSelectedInterest(matched.scope);
    setMessageText(matched.promptHint);

    // Smoothly bring the consultation form into view for DM / Bio deep-link traffic
    const timer = window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) dialog.showModal();
    else if (!modalOpen && dialog.open) dialog.close();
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

    try {
      const formData = new FormData(formEl);
      const nameVal = String(formData.get('Name') || '');
      const phoneVal = String(formData.get('Phone') || '');
      const msgVal = String(formData.get('Message') || '');
      formData.set('Inquiry Type', selectedInterest);
      formData.set(
        'Lead Source',
        activeRef ? `Auto-DM / Reel Keyword: ${activeRef.keyword} (${activeRef.title})` : 'Direct Website Visit'
      );
      formData.set(
        'subject',
        activeRef
          ? `[${activeRef.keyword}] New Consultation Inquiry | NAS Design & Construction`
          : 'New Consultation Inquiry | NAS Design & Construction'
      );

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setLastWhatsappUrl(buildWhatsappHref(nameVal, phoneVal, selectedInterest, msgVal));
        formEl.reset();
        setMessageText('');
        setModalOpen(true);
      } else {
        setErrorMsg('Could not send right now. Please try again or message us directly on WhatsApp.');
      }
    } catch {
      setErrorMsg('Network issue while sending inquiry. Please message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-nas-midnight text-white overflow-hidden pt-24 sm:pt-32 pb-24 md:pb-14"
    >
      {/* Subtle Blueprint Grid + Giant Editorial NAS Watermark (meridian-dev inspiration) */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-4 font-serif italic text-[14rem] sm:text-[22rem] leading-none text-white/[0.035] tracking-tight"
      >
        NAS
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-white/12">
          {/* Left Column: Meridian-Inspired Editorial Studio Invitation */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-nas-amber mb-4">
              07 // Get In Touch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.04]">
              Begin your{' '}
              <span className="font-serif italic font-normal text-nas-amber tracking-normal">
                NAS
              </span>{' '}
              journey.
            </h2>
            <div className="w-16 h-[2px] bg-nas-amber mt-6 mb-7" />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Share your Chennai plot dimensions, location, or interior brief to schedule a feasibility review at our Nungambakkam studio.
            </p>

            {/* Studio Contact Ledger */}
            <div className="mt-10 divide-y divide-white/12 border-t border-white/12">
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

            <div className="mt-7">
              <a
                href={STUDIO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-nas-amber hover:bg-nas-amber-hover text-nas-navy px-7 py-3.5 rounded-full font-display text-sm font-extrabold uppercase tracking-wider shadow-[0_12px_28px_rgba(253,165,2,0.28)] transition-all"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Consultation Form with Interest Pills (Web3Forms Live Key) */}
          <div className="lg:col-span-7 bg-white/[0.04] border border-white/12 rounded-3xl p-6 sm:p-10 backdrop-blur-md">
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

            {activeRef && (
              <div className="mb-7 rounded-2xl border border-nas-amber/55 bg-nas-amber/12 px-4 py-3.5 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-nas-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs sm:text-sm">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nas-amber">
                    Direct Consultation Link · Keyword: {activeRef.keyword}
                  </div>
                  <p className="text-slate-100 mt-0.5 leading-snug">
                    {activeRef.title} pre-selected below. Add your Chennai locality and number to lock your studio review.
                  </p>
                </div>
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
                    required
                    placeholder="Your full name"
                    className="w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-500 focus:outline-none transition-colors"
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
                    required
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-500 focus:outline-none transition-colors"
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
                  required
                  placeholder="you@example.com"
                  className="w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Meridian-Inspired Clickable Interest Pills */}
              <div>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 mb-3">
                  Project Scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_INTERESTS.map((pill) => {
                    const active = selectedInterest === pill;
                    return (
                      <button
                        key={pill}
                        type="button"
                        onClick={() => setSelectedInterest(pill)}
                        className={`px-4 py-2 rounded-full text-xs font-display font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-nas-amber text-nas-navy border-nas-amber shadow-sm'
                            : 'bg-white/6 text-slate-200 border-white/18 hover:border-nas-amber/60 hover:text-white'
                        }`}
                      >
                        {pill}
                      </button>
                    );
                  })}
                </div>
              </div>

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
                  className="w-full bg-transparent border-b border-white/25 focus:border-nas-amber py-3 text-white placeholder:text-slate-500 focus:outline-none transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-nas-coral/50 bg-nas-coral/15 px-4 py-3 text-sm text-rose-200"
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

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-white hover:bg-nas-amber text-nas-navy px-7 py-3.5 rounded-full font-display text-sm font-extrabold tracking-tight transition-all shadow-lg disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? 'Sending Inquiry...' : 'Send Studio Enquiry'}</span>
                  <span className="w-6 h-6 rounded-full bg-nas-navy text-nas-amber flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
                <span className="font-mono text-[11px] text-slate-400">
                  Direct to studio desk · Zero spam
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Studio Brand Bar */}
        <div className="pt-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <img
              src="assets/nas-logo-dark-badge.png"
              alt="NAS Design & Construction"
              width={160}
              height={56}
              loading="lazy"
              className="h-14 w-auto rounded-xl shadow-md"
            />
            <div>
              <div className="font-display font-extrabold text-sm tracking-tight text-white">
                NAS DESIGN &amp; CONSTRUCTION
              </div>
              <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                Architecture · Civil Engineering · Interiors · Chennai
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <a
              href={STUDIO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              Instagram
            </a>
            <a
              href={STUDIO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              Facebook
            </a>
            <a
              href={STUDIO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:bg-nas-amber hover:text-nas-navy hover:border-nas-amber transition-all"
            >
              YouTube
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p>&copy; 2026 NAS Design &amp; Construction. All Rights Reserved.</p>
          <p>
            Crafted with{' '}
            <a
              href="https://a-generative-slice.github.io/A-generative-slice/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-nas-amber hover:underline font-medium"
            >
              A Generative Slice
            </a>
          </p>
        </div>
      </div>

      {/* Native Top-Layer Success Feedback Modal */}
      <dialog
        ref={dialogRef}
        className="nas-dialog"
        onCancel={(e) => {
          e.preventDefault();
          setModalOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
      >
        <div className="max-w-md mx-auto bg-white text-nas-ink rounded-3xl p-8 sm:p-10 text-center shadow-2xl border-2 border-nas-amber">
          <div className="w-16 h-16 bg-nas-navy text-nas-amber rounded-full flex items-center justify-center mx-auto mb-5 shadow-md">
            <Check className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-nas-amber-text mb-1.5">
            Studio Desk Confirmed
          </p>
          <h3 className="font-display text-2xl font-extrabold text-nas-navy mb-2">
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
    </footer>
  );
}
