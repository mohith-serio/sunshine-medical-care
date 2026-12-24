import { imageAsset, type ImageAsset } from "./images";

export type IndustrySlug =
  | "manufacturing-and-industries"
  | "corporate-organisations"
  | "hospitals"
  | "diagnostic-centres"
  | "institutions";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  description: string;
  image: ImageAsset;
  serviceSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-and-industries",
    name: "Manufacturing and industries",
    description: "Shift patterns and site hazards shape health needs on the floor.",
    image: imageAsset("/images/industries/manufacturing-and-industries.webp", "Illustrative image for manufacturing and industries"),
    serviceSlugs: ["ohc-management-services", "healthcare-compliance-solutions", "ambulance-subscription"],
  },
  {
    slug: "corporate-organisations",
    name: "Corporate organisations",
    description: "Screening and support that fit around the working day.",
    image: imageAsset("/images/industries/corporate-organisations.webp", "Illustrative image for corporate organisations"),
    serviceSlugs: ["health-checkups", "insurance-services", "cpr-first-aid-training"],
  },
  {
    slug: "hospitals",
    name: "Hospitals",
    description: "Manpower and support for busy facilities.",
    image: imageAsset("/images/industries/hospitals.webp", "Illustrative image for hospitals"),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "ambulance-subscription"],
  },
  {
    slug: "diagnostic-centres",
    name: "Diagnostic centres",
    description: "Staffing and diagnostic coordination.",
    image: imageAsset("/images/industries/diagnostic-centres.webp", "Illustrative image for diagnostic centres"),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "diagnostic-services"],
  },
  {
    slug: "institutions",
    name: "Institutions",
    description: "Preparedness and staff health across a campus.",
    image: imageAsset("/images/industries/institutions.webp", "Illustrative image for institutions"),
    serviceSlugs: ["health-checkups", "cpr-first-aid-training", "senior-geriatric-care"],
  },
];

