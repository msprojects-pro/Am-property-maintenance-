import { motion, useReducedMotion } from 'motion/react';
import {
  Handshake,
  ReceiptText,
  ClipboardCheck,
  Layers,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { SERVICE_AREAS, WHY_CHOOSE_US, type WhyChooseUsItem } from '../data/business';

const PILLAR_ICONS: Record<WhyChooseUsItem['iconName'], typeof Handshake> = {
  handshake: Handshake,
  receipt: ReceiptText,
  clipboard: ClipboardCheck,
  layers: Layers,
  mapPin: MapPin,
  userCheck: UserCheck,
};

export function WhyChooseUsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-us" className="bg-[#334472] text-white py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#DF8B4B] mb-3">Why Choose Us</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15] mb-4">
            Straightforward Service Backed by Pride in the Work
          </h2>
          <p className="text-base text-white/85 leading-relaxed">
            Property owners and businesses across the Midlands and London rely on AM Property
            Maintenance for dependable workmanship without the hassle.
          </p>
        </div>

        {/* 6 Selling Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = PILLAR_ICONS[item.iconName];
            return (
              <motion.div
                key={item.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-7 sm:p-8 border-r border-b border-white/15 bg-[#334472]"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#DF8B4B]/15 text-[#DF8B4B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#DF8B4B] tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Wide Service Coverage Directory */}
        <div className="mt-14 pt-10 border-t border-white/15 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="lg:max-w-xs shrink-0">
            <h3 className="text-lg font-bold text-white mb-1.5">Areas We Cover</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Covering Kingsbury and surrounding towns across the Midlands as well as London.
            </p>
          </div>

          <ul
            aria-label="Service coverage locations"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-3 flex-1 text-sm text-white/90"
          >
            {SERVICE_AREAS.map((area) => (
              <li key={area} className="flex items-center gap-2 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#DF8B4B] shrink-0" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
