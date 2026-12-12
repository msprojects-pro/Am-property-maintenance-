import heroPropertyImage from '../assets/images/hero_property_maintenance_1797105736598.jpg';
import aboutPropertyImage from '../assets/images/about_property_specialist_1797105736897.jpg';
import serviceDomesticImage from '../assets/images/service_domestic_refurb_1797105734047.jpg';
import serviceCommercialImage from '../assets/images/service_commercial_maintenance_1797105737117.jpg';
import serviceExteriorImage from '../assets/images/service_exterior_building_1797105734962.jpg';

export const BUSINESS_INFO = {
  name: 'AM Property Maintenance',
  owner: 'Andrew Marriott',
  phoneDisplay: '+44 7935 483564',
  phoneHref: 'tel:+447935483564',
  whatsappHref: 'https://wa.me/447935483564',
  email: 'a.a.m.propertymaintenance@gmail.com',
  emailHref: 'mailto:a.a.m.propertymaintenance@gmail.com',
  description:
    'Reliable, friendly property maintenance covering Kingsbury and surrounding areas, including Birmingham and Solihull, as well as London. From small repairs and odd jobs to general home maintenance. Free quotes, honest pricing, and a personal service you can trust.',
} as const;

export const SERVICE_AREAS: readonly string[] = [
  'Kingsbury & Surrounding Areas',
  'Birmingham',
  'Solihull',
  'Warwickshire',
  'West Midlands',
  'Leicester',
  'Burton upon Trent',
  'Coventry',
  'Tamworth',
  'London',
];

export type ServiceScope = 'Domestic' | 'Commercial' | 'Domestic & Commercial';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scope: ServiceScope;
  description: string;
  iconName:
    | 'wrench'
    | 'hammer'
    | 'paintbrush'
    | 'home'
    | 'building'
    | 'bricks'
    | 'trees';
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'general-property-maintenance',
    number: '01',
    title: 'General Property Maintenance',
    scope: 'Domestic & Commercial',
    description:
      'Day-to-day upkeep, preventative checks, and practical fixes to keep residential and business premises safe, tidy, and functioning properly.',
    iconName: 'wrench',
  },
  {
    id: 'home-repairs-and-odd-jobs',
    number: '02',
    title: 'Home Repairs and Odd Jobs',
    scope: 'Domestic',
    description:
      'Dependable help with the smaller tasks around the home—from door adjustments, shelving, and fixtures to general wear-and-tear repairs.',
    iconName: 'hammer',
  },
  {
    id: 'property-refurbishment',
    number: '03',
    title: 'Property Refurbishment',
    scope: 'Domestic & Commercial',
    description:
      'Careful interior and exterior refurbishment work to refresh tired rooms, rental properties, and workspaces with a clean, lasting finish.',
    iconName: 'paintbrush',
  },
  {
    id: 'domestic-maintenance',
    number: '04',
    title: 'Domestic Maintenance',
    scope: 'Domestic',
    description:
      'Tailored maintenance for homeowners and landlords, carried out respectfully in your home with minimal disruption and clear communication.',
    iconName: 'home',
  },
  {
    id: 'commercial-maintenance',
    number: '05',
    title: 'Commercial Maintenance',
    scope: 'Commercial',
    description:
      'Prompt, reliable property care for offices, retail units, and business premises so your team and visitors always experience well-kept facilities.',
    iconName: 'building',
  },
  {
    id: 'general-building-maintenance',
    number: '06',
    title: 'General Building Maintenance',
    scope: 'Domestic & Commercial',
    description:
      'Practical structural and fabric upkeep—patching, masonry repairs, woodwork, and routine building improvements done to a high standard.',
    iconName: 'bricks',
  },
  {
    id: 'exterior-property-maintenance',
    number: '07',
    title: 'Exterior Property Maintenance',
    scope: 'Domestic & Commercial',
    description:
      'Keeping the outside of your property weather-tight and presentable, including fascia care, fencing repairs, paths, and external upkeep.',
    iconName: 'trees',
  },
];

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
  iconName: 'handshake' | 'receipt' | 'clipboard' | 'layers' | 'mapPin' | 'userCheck';
}

export const WHY_CHOOSE_US: readonly WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Friendly and Reliable Service',
    description:
      'Turn-up-when-promised dependability with courteous, straightforward communication from first enquiry to final clean-up.',
    iconName: 'handshake',
  },
  {
    number: '02',
    title: 'Honest and Transparent Pricing',
    description:
      'Clear, fair pricing explained upfront with no hidden extras or surprise charges—just honest value for solid workmanship.',
    iconName: 'receipt',
  },
  {
    number: '03',
    title: 'Free, No-Obligation Quotes',
    description:
      'Straightforward, written estimates provided free of charge so you can plan your maintenance or refurbishment with confidence.',
    iconName: 'clipboard',
  },
  {
    number: '04',
    title: 'Domestic & Commercial Work',
    description:
      'Equally experienced caring for private family homes, rental properties, offices, and commercial premises of all sizes.',
    iconName: 'layers',
  },
  {
    number: '05',
    title: 'Wide Service Coverage',
    description:
      'Based near Kingsbury and covering Birmingham, Solihull, Warwickshire, the wider Midlands, and London.',
    iconName: 'mapPin',
  },
  {
    number: '06',
    title: 'Personal Attention to Every Project',
    description:
      'You deal directly with Andrew Marriott—ensuring consistent care, pride in the details, and a finish you can rely on.',
    iconName: 'userCheck',
  },
];

export const HERO_IMAGE = heroPropertyImage;
export const ABOUT_IMAGE = aboutPropertyImage;
export const SHOWCASE_IMAGES = {
  domestic: serviceDomesticImage,
  commercial: serviceCommercialImage,
  exterior: serviceExteriorImage,
} as const;
