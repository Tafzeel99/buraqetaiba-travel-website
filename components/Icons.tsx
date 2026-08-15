import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const KaabaIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M4 21V9l8-5 8 5v12" />
    <path d="M4 21h16M9 21v-6h6v6M4 9h16" />
  </svg>
);

export const PassportIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <circle cx="12" cy="9" r="2.6" />
    <path d="M8.5 16h7M9.5 18.5h5" />
  </svg>
);

export const GlobeIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
  </svg>
);

export const PlaneIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
  </svg>
);

export const HotelIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M3 21V8l9-5 9 5v13" />
    <path d="M3 21h18M7 21v-5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5M9 9h.01M15 9h.01" />
  </svg>
);

export const HeadsetIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M3 12a9 9 0 0 1 18 0v5a3 3 0 0 1-3 3h-1v-6h4M3 14h4v6H6a3 3 0 0 1-3-3v-3Z" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const ShieldCheckIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const UsersIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
  </svg>
);

export const PriceTagIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

export const CalendarIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </svg>
);

export const BusIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M4 17V7l4 2 4-5 4 5 4-2v10M4 21h16" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const MapPinIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={2}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const ChevronLeft = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={2}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

export const ChevronRight = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={2}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const SearchIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={2.2}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const CheckCircleIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const HeartIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <path d="M12 21s-7-4.5-9.5-9A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2L12 16.6 5.7 21l2.3-7.2-6-4.4h7.6L12 2Z" />
  </svg>
);

export const WhatsAppIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

export const CreditCardIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20M6 15h4" />
  </svg>
);

export const LockIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const BadgeIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.7}>
    <path d="M12 2 9.5 4.5 6 4l-.5 3.5L2.5 9 4 12l-1.5 3 3 1.5L6 20l3.5-.5L12 22l2.5-2.5 3.5.5.5-3.5 3-1.5L20 12l1.5-3-3-1.5L19 4l-3.5.5L12 2Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const SparklesIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.7}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

export const SparkleIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.7}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

export const DocumentTextIcon = (p: IconProps) => (
  <svg {...stroke(p)}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

export const MoonIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

export const WalletIcon = (p: IconProps) => (
  <svg {...stroke(p)} strokeWidth={1.8}>
    <path d="M3 7a2 2 0 0 1 2-2h13v4" />
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M16 13h2" />
  </svg>
);

export const BrandMark = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.7} strokeLinejoin="round" {...p}>
    <path d="M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Z" />
    <path d="M12 2v20M3 6.5 12 11l9-4.5M3 17.5 12 13l9 4.5" strokeOpacity={0.55} />
  </svg>
);
