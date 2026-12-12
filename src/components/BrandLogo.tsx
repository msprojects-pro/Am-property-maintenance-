interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#334472]';
  const roofColor = variant === 'dark' ? '#FFFFFF' : '#334472';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 16.5L18 5L32 16.5"
          stroke={roofColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 14.5V29H27V14.5"
          stroke={roofColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 29V20.5H22V29"
          stroke="#DF8B4B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 10.5L22.5 14.2"
          stroke="#DF8B4B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
        AM Property Maintenance
      </span>
    </span>
  );
}
