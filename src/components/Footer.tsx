import { BUSINESS_INFO, SERVICE_AREAS } from '../data/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#243154] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF8B4B] rounded-md"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {BUSINESS_INFO.description}
            </p>
            <p className="text-xs text-white/70">Proprietor: {BUSINESS_INFO.owner}</p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#DF8B4B] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Areas */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#DF8B4B] mb-4">Direct Contact</h3>
            <ul className="space-y-2.5 text-sm text-white/85 mb-5">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums hover:text-white transition-colors"
                >
                  Phone / WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="break-all hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
            <p className="text-xs text-white/70 leading-relaxed">
              Serving {SERVICE_AREAS.join(', ')}.
            </p>
          </div>
        </div>

        <div className="pt-6 pb-14 md:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>&copy; {new Date().getFullYear()} AM Property Maintenance. All rights reserved.</p>
          <p>Domestic &amp; Commercial Property Maintenance</p>
        </div>
      </div>
    </footer>
  );
}
