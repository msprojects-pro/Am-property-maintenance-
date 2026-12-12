import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Wrench, ArrowUpRight } from 'lucide-react';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/business';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Documentary craftsmanship photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E2E7F0] bg-[#F6F8FB]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Property maintenance specialist checking oak door frame alignment with a spirit level"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F6F8FB]">
                  <Wrench className="w-12 h-12 text-[#334472]/40 mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#334472]">
                    {BUSINESS_INFO.name} — Quality Workmanship
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right column: About copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-semibold text-[#DF8B4B] mb-3">
              About AM Property Maintenance
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#334472] tracking-tight leading-[1.15] mb-6">
              Personal, Dependable Care for Every Property
            </h2>

            <div className="space-y-4 text-base text-[#3D4B66] leading-relaxed mb-8">
              <p>
                Run by <strong className="font-semibold text-[#1A243F]">Andrew Marriott</strong>,
                AM Property Maintenance delivers reliable, friendly domestic and commercial upkeep
                across Kingsbury and surrounding areas, Birmingham, Solihull, Warwickshire, the
                wider West Midlands, and London.
              </p>
              <p>
                Whether you need a quick home repair, a list of odd jobs ticked off, or a fuller
                property refurbishment, every task receives the same personal attention to detail.
                We turn up when agreed, keep your space tidy, and focus on customer satisfaction
                from start to finish.
              </p>
              <p>
                With free, no-obligation quotes and honest, transparent pricing, you always know
                where you stand before any work begins.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2E7F0] grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-xs font-medium text-[#64748B] mb-1">Home &amp; Business</p>
                <p className="text-sm font-semibold text-[#334472]">
                  Domestic homes, landlords &amp; commercial sites
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B] mb-1">No Job Too Small</p>
                <p className="text-sm font-semibold text-[#334472]">
                  Odd jobs, repairs &amp; full refurbishments
                </p>
              </div>
            </div>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#334472] hover:text-[#DF8B4B] transition-colors group"
              >
                <span>Speak directly with Andrew about your job</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
