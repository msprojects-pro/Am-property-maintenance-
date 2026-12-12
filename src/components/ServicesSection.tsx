import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Wrench,
  Hammer,
  Paintbrush,
  Home,
  Building2,
  BrickWall,
  Trees,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, SHOWCASE_IMAGES, type ServiceItem } from '../data/business';

type FilterMode = 'all' | 'domestic' | 'commercial';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Wrench> = {
  wrench: Wrench,
  hammer: Hammer,
  paintbrush: Paintbrush,
  home: Home,
  building: Building2,
  bricks: BrickWall,
  trees: Trees,
};

interface ShowcaseCardProps {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  description: string;
  fallbackIcon: 'home' | 'building' | 'trees';
}

function ShowcaseCard({
  image,
  alt,
  kicker,
  title,
  description,
  fallbackIcon,
}: ShowcaseCardProps) {
  const [imgError, setImgError] = useState(false);
  const FallbackIcon =
    fallbackIcon === 'home' ? Home : fallbackIcon === 'building' ? Building2 : Trees;

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-[#E2E7F0] flex flex-col">
      <div className="aspect-[4/3] bg-[#E8EDF5] overflow-hidden">
        {!imgError ? (
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EDF1F7]">
            <FallbackIcon className="w-10 h-10 text-[#334472]/40 mb-2" aria-hidden="true" />
            <span className="text-xs font-medium text-[#334472]">{title}</span>
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-semibold text-[#DF8B4B] mb-1.5">{kicker}</p>
        <h3 className="text-lg font-bold text-[#334472] mb-2">{title}</h3>
        <p className="text-sm text-[#4B5975] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredServices = SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'domestic') {
      return service.scope === 'Domestic' || service.scope === 'Domestic & Commercial';
    }
    return service.scope === 'Commercial' || service.scope === 'Domestic & Commercial';
  });

  const handleEnquire = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-[#F6F8FB] border-y border-[#E2E7F0] py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + Domestic/Commercial filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DF8B4B] mb-3">Our Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#334472] tracking-tight leading-[1.15] mb-4">
              Domestic &amp; Commercial Maintenance Built Around Your Property
            </h2>
            <p className="text-base text-[#4B5975] leading-relaxed">
              From small household repairs to ongoing commercial premises care, every service is
              delivered with care, tidy workmanship, and clear pricing.
            </p>
          </div>

          {/* Interactive segmented filter */}
          <div
            role="group"
            aria-label="Filter services by property type"
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#E2E7F0] rounded-lg self-start lg:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All Services' },
                { id: 'domestic', label: 'Domestic' },
                { id: 'commercial', label: 'Commercial' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF8B4B] ${
                  filter === tab.id
                    ? 'bg-[#334472] text-white'
                    : 'text-[#4B5975] hover:text-[#334472]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-card visual environment showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <ShowcaseCard
            image={SHOWCASE_IMAGES.domestic}
            alt="Bright refurbished UK residential hallway and timber staircase"
            kicker="Domestic Maintenance"
            title="Homes &amp; Residential Refurbishment"
            description="Thoughtful repairs, odd jobs, and full room refreshes carried out neatly inside your home."
            fallbackIcon="home"
          />
          <ShowcaseCard
            image={SHOWCASE_IMAGES.commercial}
            alt="Well-maintained modern UK commercial office reception interior"
            kicker="Commercial Maintenance"
            title="Offices, Retail &amp; Workplaces"
            description="Dependable maintenance for business premises, keeping workplaces safe, clean, and welcoming."
            fallbackIcon="building"
          />
          <ShowcaseCard
            image={SHOWCASE_IMAGES.exterior}
            alt="Immaculate British brick residential exterior with clean guttering and woodwork"
            kicker="Building &amp; Exterior"
            title="General Building &amp; Exterior Care"
            description="Practical indoor and outdoor upkeep to protect brickwork, woodwork, entrances, and boundaries."
            fallbackIcon="trees"
          />
        </div>

        {/* 7 Confirmed Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white border border-[#E2E7F0] rounded-xl p-6 flex flex-col justify-between hover:border-[#334472]/35 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#334472]/8 text-[#334472] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#64748B] tabular-nums">
                      {service.number} · {service.scope}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#334472] mb-2.5">{service.title}</h3>
                  <p className="text-sm text-[#4B5975] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E7F0]">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#334472] hover:text-[#DF8B4B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF8B4B] rounded-sm"
                  >
                    <span>Request free quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
