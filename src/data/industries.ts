import {
  Car,
  Cog,
  FlaskConical,
  Fuel,
  HardHat,
  Laptop,
  Pickaxe,
  Shirt,
  Truck,
  Utensils,
  type LucideIcon,
} from "lucide-react";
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
    description: "Occupational health centres, compliance support and ambulance services for factories and industrial workplaces.",
    image: imageAsset(
      "/images/industries/manufacturing-and-industries.webp",
      "Employees attending a workplace health talk.",
    ),
    serviceSlugs: ["ohc-management-services", "healthcare-compliance-solutions", "ambulance-subscription"],
  },
  {
    slug: "corporate-organisations",
    name: "Corporate companies",
    description: "Health checkups, insurance support and first-aid training that fit around the working day.",
    image: imageAsset(
      "/images/industries/ai-corporate-companies.webp",
      "Doctor giving a health talk to office employees around a meeting table.",
    ),
    serviceSlugs: ["health-checkups", "insurance-services", "cpr-first-aid-training"],
  },
  {
    slug: "hospitals",
    name: "Hospitals",
    description: "Trained healthcare staff and ambulance support for busy hospitals.",
    image: imageAsset(
      "/images/industries/ai-hospitals.webp",
      "Doctor and nurse walking through a hospital lobby.",
    ),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "ambulance-subscription"],
  },
  {
    slug: "diagnostic-centres",
    name: "Diagnostic centres",
    description: "Skilled staff and diagnostic support for laboratories and imaging centres.",
    image: imageAsset(
      "/images/industries/ai-diagnostic-centres.webp",
      "Receptionist helping a visitor at a diagnostic centre front desk.",
    ),
    serviceSlugs: ["hospital-diagnostic-centre-manpower-solutions", "diagnostic-services"],
  },
  {
    slug: "institutions",
    name: "Institutions",
    description: "Health checkups, first-aid training and care support for schools, colleges and other institutions.",
    image: imageAsset(
      "/images/industries/ai-institutions.webp",
      "Students walking towards a modern college building.",
    ),
    serviceSlugs: ["health-checkups", "cpr-first-aid-training", "senior-geriatric-care"],
  },
];

/** Sectors shown as plain labels under "Who we work with" on the homepage. */
export const supportedIndustries: { name: string; icon: LucideIcon }[] = [
  { name: "Pharma and chemicals", icon: FlaskConical },
  { name: "Construction and infrastructure", icon: HardHat },
  { name: "Logistics and supply chain", icon: Truck },
  { name: "Heavy engineering and manufacturing", icon: Cog },
  { name: "Textile and leather", icon: Shirt },
  { name: "Food and beverage", icon: Utensils },
  { name: "Automobile", icon: Car },
  { name: "Oil, gas and petrochemicals", icon: Fuel },
  { name: "Mining and metallurgy", icon: Pickaxe },
  { name: "IT and technology", icon: Laptop },
];
