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
  image: ImageAsset | null;
  serviceSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-and-industries",
    name: "Manufacturing and industries",
    description: "Shift patterns and site hazards shape health needs on the floor.",
    image: imageAsset(
      "/images/industries/manufacturing-and-industries.webp",
      "Employees attending a workplace health talk.",
    ),
    serviceSlugs: ["ohc-management-services", "healthcare-compliance-solutions", "ambulance-subscription"],
  },
  {
    slug: "corporate-organisations",
    name: "Corporate organisations",
    description: "Screening and support that fit around the working day.",
    image: imageAsset(
      "/images/industries/corporate-organisations.webp",
      "Staff attending a workplace health session.",
    ),
    serviceSlugs: ["health-checkups", "insurance-services", "cpr-first-aid-training"],
  },
  {
    slug: "hospitals",
    name: "Hospitals",
    description: "Manpower and support for busy facilities.",
    image: imageAsset(
      "/images/industries/hospitals.webp",
      "Exterior of Sri Sathya Sai Super Speciality Hospital in Bengaluru, shown as illustrative hospital imagery.",
    ),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "ambulance-subscription"],
  },
  {
    slug: "diagnostic-centres",
    name: "Diagnostic centres",
    description: "Staffing and diagnostic coordination.",
    image: imageAsset(
      "/images/services/diagnostic-services-card.webp",
      "Laboratory worker examining a sample through a microscope.",
    ),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "diagnostic-services"],
  },
  {
    slug: "institutions",
    name: "Institutions",
    description: "Preparedness and staff health across a campus.",
    image: imageAsset(
      "/images/industries/institutions.webp",
      "Campus building with landscaped grounds.",
    ),
    serviceSlugs: ["health-checkups", "cpr-first-aid-training", "senior-geriatric-care"],
  },
];
