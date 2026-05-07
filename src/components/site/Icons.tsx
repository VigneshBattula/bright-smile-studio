import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 32,
  height: 32,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const ToothIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 2.5c-3.5 0-6 2-6 5.5 0 2 .5 3 .5 5s-.2 5 1.2 8c.7 1.5 2.3 1.4 2.8 0 .5-1.4.5-3.5 1.5-3.5s1 2.1 1.5 3.5c.5 1.4 2.1 1.5 2.8 0 1.4-3 1.2-6 1.2-8s.5-3 .5-5c0-3.5-2.5-5.5-6-5.5z" /></svg>
);
export const ImplantIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 2v8M9 10h6M10 14l-1 7M14 14l1 7M8 14h8" /></svg>
);
export const SmileIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
);
export const SparkleIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/><path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></svg>
);
export const BracesIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 9h18M3 15h18M7 9v6M11 9v6M15 9v6M19 9v6"/></svg>
);
export const RootIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 2v6M9 8h6M10 22l-2-12M14 22l2-12"/></svg>
);
export const CrownIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 8l3 8h12l3-8-5 4-4-7-4 7z"/></svg>
);
export const VeneerIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="6" y="4" width="12" height="16" rx="3"/><path d="M9 8h6M9 12h6"/></svg>
);
export const KidIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="8" r="4"/><path d="M5 22c0-4 3-7 7-7s7 3 7 7"/></svg>
);
export const WisdomIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M8 4c-2 0-3 2-3 4 0 3 1 6 2 9s3 2 3 0v-4c0-1 2-1 2 0v4c0 2 2 3 3 0s2-6 2-9c0-2-1-4-3-4-2 0-3 2-6 0z"/></svg>
);
export const RehabIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 2L4 7v6c0 4 3 7 8 9 5-2 8-5 8-9V7l-8-5z"/><path d="M9 12l2 2 4-4"/></svg>
);
export const EmergencyIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
);
export const ShieldIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 2L4 6v6c0 5 4 9 8 10 4-1 8-5 8-10V6l-8-4z"/></svg>
);
export const ScanIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 12h10"/></svg>
);
export const ClockIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
);
export const PinIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
);
export const PhoneIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
);
export const StarIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
);
