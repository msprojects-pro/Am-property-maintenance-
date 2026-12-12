import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Phone, ArrowRight, Home } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/business';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative bg-[#243154] overflow-hidden">
      {/* Main hero viewport */}
      <div className="relative min-h-[560px] lg:min-h-[660px] flex items-center">
        {/* Background photography or fallback */}
        <div className="absolute inset-0">
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Freshly refurbished UK residential kitchen and living space with precision oak joinery"
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#334472] via-[#243154] to-[#1A243F] flex items-center justify-center">
              <Home className="w-24 h-24 text-white/10" aria-hidden="true" />
            </div>
          )}
          {/* Measured navy contrast scrim for >=7:1 text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A243F]/95 via-[#243154]/85 to-[#334472]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1A243F]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy Container */}
        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium tracking-wide text-[#DF8B4B] mb-4">
              <span>Domestic &amp; Commercial</span>
              <span className="mx-2 text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/90">Kingsbury, Midlands &amp; London</span>
            </p>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold text-white leading-[1.08] tracking-tight mb-6">
              Reliable Property Maintenance You Can Trust
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl mb-9">
              From everyday repairs to complete property improvements, we provide friendly,
              dependable maintenance services with honest pricing.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1A243F] bg-[#DF8B4B] hover:bg-[#C97637] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#243154]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white hover:text-[#334472] border border-white/35 rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF8B4B]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width factual anchor bar below hero */}
      <div className="relative z-10 bg-[#334472] border-t border-white/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
          <div className="flex flex-col">
            <span className="text-white/70 text-xs">Direct Contact</span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text-white font-semibold tabular-nums hover:text-[#DF8B4B] transition-colors"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
          <div className="flex flex-col">
            <span className="text-white/70 text-xs">Proprietor</span>
            <span className="text-white font-semibold">{BUSINESS_INFO.owner}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/70 text-xs">Estimates</span>
            <span className="text-white font-semibold">Free, No-Obligation Quotes</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/70 text-xs">Coverage</span>
            <span className="text-white font-semibold">Midlands, Warwickshire &amp; London</span>
          </div>
        </div>
      </div>
    </section>
  );
}
