import { placeholders } from "./placeholders";

export const site = {
  name: "Sunshine Medical Care",
  tagline: "You deserve best care.",
  established: "2016",
  servicesSince: "2017",
  serviceAreaCount: 9,
  audienceCount: 5,
  companyHistory: placeholders.companyHistory,
  contact: {
    phones: [placeholders.phone, placeholders.secondaryPhone],
    whatsapp: placeholders.whatsapp,
    phoneActions: [
      { phone: placeholders.phone, whatsappNumber: undefined },
      { phone: placeholders.secondaryPhone, whatsappNumber: placeholders.whatsapp },
    ],
    email: placeholders.email,
    address: placeholders.address,
    mapQuery: placeholders.mapQuery,
    mapUrl: placeholders.mapUrl,
    mapConfirmed: placeholders.mapConfirmed,
    officeHours: placeholders.officeHours,
  },
  redboonWhatsappGroupUrl: "https://chat.whatsapp.com/BV1mTcx2Ehk5SuQrKQPScG",
  legalName: placeholders.legalName,
  openGraphImage: "/images/share-sunshine-medical-care.jpg",
  contactForm: {
    enabled: false,
    endpoint: "",
    recipientConfirmed: false,
  },
  canonicalDomain: "https://www.sunshinemedcare.co",
  showHospitalTieUps: true,
  showTestimonials: true,
  showDigitalTeaser: true,
  teaser: {
    label: "Coming Soon",
    heading: "A new digital experience from Sunshine Medical Care",
    text: "A customised and comprehensive digital solution by Sunshine Medical Care to simplify your OHC operations.",
    linkLabel: "Stay connected",
    href: "/contact",
    approvalStatus: "approved" as const,
  },
} as const;

export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /^\[PLACEHOLDER:/i.test(value);
}

export function isRealValue(value: string | null | undefined): boolean {
  return !isPlaceholder(value);
}
