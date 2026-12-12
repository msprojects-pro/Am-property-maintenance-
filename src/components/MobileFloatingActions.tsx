import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function MobileFloatingActions() {
  return (
    <div
      className="md:hidden fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
      aria-label="Quick mobile contact actions"
    >
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message AM Property Maintenance on WhatsApp"
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#334472] text-white shadow-lg border border-white/20 hover:bg-[#243154] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF8B4B]"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label="Call AM Property Maintenance now"
        className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-full bg-[#DF8B4B] text-[#1A243F] font-semibold text-sm shadow-lg hover:bg-[#C97637] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334472]"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
