import { useEffect, useState, type FormEvent } from 'react';
import { Phone, Mail, MessageCircle, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';

interface ContactSectionProps {
  selectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'fallback'; text: string; mailtoUrl: string; whatsappUrl: string }
  | { type: 'error'; text: string };

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Enquiry / Other Maintenance',
];

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: selectedService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    const cleanPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      errors.phone = 'Please enter a valid UK or international phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errors.message = 'Please provide a brief description of the work required.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildDirectLinks = () => {
    const subject = encodeURIComponent(
      `Free Quote Request: ${form.service} (${form.name.trim()})`
    );
    const bodyText = [
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      '',
      'Project Details:',
      form.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${encodeURIComponent(
      bodyText
    )}`;
    const whatsappUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
      `Hi Andrew, I would like a free quote for ${form.service}.\n\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nEmail: ${form.email.trim()}\nDetails: ${form.message.trim()}`
    )}`;

    return { mailtoUrl, whatsappUrl };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      const { mailtoUrl, whatsappUrl } = buildDirectLinks();
      setStatus({
        type: 'fallback',
        text: 'Your quote details are validated and ready. Send directly via email or WhatsApp below, or call Andrew on +44 7935 483564.',
        mailtoUrl,
        whatsappUrl,
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Quote Enquiry (${form.service}) – AM Property Maintenance`,
          from_name: form.name.trim(),
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          service_required: form.service,
          message: form.message.trim(),
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          text: 'Thank you for your enquiry. Andrew Marriott will review your request and respond shortly.',
        });
        setForm({
          name: '',
          phone: '',
          email: '',
          service: SERVICE_OPTIONS[0],
          message: '',
        });
        setFieldErrors({});
      } else {
        setStatus({
          type: 'error',
          text:
            result.message ||
            'Unable to send the form right now. Please call +44 7935 483564 or email us directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending your enquiry. Please call +44 7935 483564 or use WhatsApp.',
      });
    }
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: CTA & Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#DF8B4B] mb-3">Contact Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#334472] tracking-tight leading-[1.15] mb-5">
              Let&apos;s Get Your Property Sorted – Request Your Free Quote Today.
            </h2>
            <p className="text-base text-[#4B5975] leading-relaxed mb-8">
              Speak directly with Andrew Marriott for honest advice, transparent pricing, and a
              free, no-obligation quote on any domestic or commercial maintenance job.
            </p>

            <div className="space-y-4 border-t border-[#E2E7F0] pt-8">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-4 p-4 rounded-xl border border-[#E2E7F0] bg-[#F6F8FB] hover:border-[#334472]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#334472] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">
                    Phone (Direct)
                  </span>
                  <span className="block text-base font-bold text-[#334472] tabular-nums group-hover:text-[#DF8B4B] transition-colors">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl border border-[#E2E7F0] bg-[#F6F8FB] hover:border-[#334472]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#DF8B4B] text-[#1A243F] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">WhatsApp</span>
                  <span className="block text-base font-bold text-[#334472] group-hover:text-[#DF8B4B] transition-colors">
                    Message on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-start gap-4 p-4 rounded-xl border border-[#E2E7F0] bg-[#F6F8FB] hover:border-[#334472]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#334472] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#64748B]">Email</span>
                  <span className="block text-sm sm:text-base font-bold text-[#334472] break-all group-hover:text-[#DF8B4B] transition-colors">
                    {BUSINESS_INFO.email}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Web3Forms Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F6F8FB] border border-[#E2E7F0] rounded-xl p-6 sm:p-8 lg:p-10 space-y-5"
            >
              <div className="border-b border-[#E2E7F0] pb-4 mb-2">
                <h3 className="text-xl font-bold text-[#334472]">Request a Free Quote</h3>
                <p className="text-sm text-[#4B5975] mt-1">
                  Tell us what needs doing and we&apos;ll get back to you promptly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#334472] mb-1.5"
                  >
                    Your Name <span className="text-[#C97637]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Sarah Thompson"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#1A243F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#334472] focus:ring-2 focus:ring-[#334472]/15"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#334472] mb-1.5"
                  >
                    Phone Number <span className="text-[#C97637]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (fieldErrors.phone)
                        setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 07935 483564"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#1A243F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#334472] focus:ring-2 focus:ring-[#334472]/15"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#334472] mb-1.5"
                  >
                    Email Address <span className="text-[#C97637]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (fieldErrors.email)
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.co.uk"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#1A243F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#334472] focus:ring-2 focus:ring-[#334472]/15"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#334472] mb-1.5"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#1A243F] focus:outline-none focus:border-[#334472] focus:ring-2 focus:ring-[#334472]/15"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#334472] mb-1.5"
                >
                  How Can We Help? <span className="text-[#C97637]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (fieldErrors.message)
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Briefly describe the repair, maintenance, or refurbishment work and your location..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#1A243F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#334472] focus:ring-2 focus:ring-[#334472]/15 resize-y"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.message}</p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <p>{status.text}</p>
                </div>
              )}

              {status.type === 'fallback' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-white border border-[#334472]/25 space-y-3 text-sm text-[#1A243F]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#334472] shrink-0 mt-0.5" />
                    <p>{status.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-7">
                    <a
                      href={status.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#DF8B4B] hover:bg-[#C97637] text-[#1A243F] font-semibold text-xs transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#334472] hover:bg-[#243154] text-white font-semibold text-xs transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-900"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <p>{status.text}</p>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1A243F] bg-[#DF8B4B] hover:bg-[#C97637] disabled:opacity-60 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334472] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {status.type === 'submitting' ? 'Sending Enquiry...' : 'Request Free Quote'}
                  </span>
                </button>
                <p className="text-xs text-[#64748B]">
                  Free, no-obligation quotes · Honest pricing
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
