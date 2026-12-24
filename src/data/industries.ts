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
  imageSrc: string | null;
  imageAlt: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-and-industries",
    name: "Manufacturing and industries",
    description: "Healthcare support for manufacturing and industrial workplaces.",
    imageSrc: null,
    imageAlt: "Manufacturing and industries",
  },
  {
    slug: "corporate-organisations",
    name: "Corporate organisations",
    description: "Healthcare support for people across corporate organisations.",
    imageSrc: null,
    imageAlt: "Corporate organisations",
  },
  {
    slug: "hospitals",
    name: "Hospitals",
    description: "Healthcare support for hospital teams and environments.",
    imageSrc: null,
    imageAlt: "Hospitals",
  },
  {
    slug: "diagnostic-centres",
    name: "Diagnostic centres",
    description: "Healthcare support for diagnostic centres.",
    imageSrc: null,
    imageAlt: "Diagnostic centres",
  },
  {
    slug: "institutions",
    name: "Institutions",
    description: "Healthcare support for institutions.",
    imageSrc: null,
    imageAlt: "Institutions",
  },
];
