import type { IndustrySlug } from "./industries";
import { imageAsset, type ImageAsset } from "./images";

export type DraftStatus =
  | "approved"
  | "draft-needs-client-approval";

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  number: string;
  name: string;
  description: string;
  status: DraftStatus;
  cardImage: ImageAsset;
  detailImage: ImageAsset;
  overviewHeading: string;
  overviewParagraphs: string[];
  relevantIndustries: IndustrySlug[];
  involvement: [string, string, string];
  benefits: [string, string, string];
  faqs: [ServiceFAQ, ServiceFAQ, ServiceFAQ];
  relatedServiceSlugs: [string, string, string];
};

const serviceTemplate = (
  slug: string,
  number: string,
  name: string,
  description: string,
  relevantIndustries: IndustrySlug[],
  imageAlt: string,
): Omit<Service, "involvement" | "benefits" | "faqs" | "relatedServiceSlugs"> => ({
  slug,
  number,
  name,
  description,
  status: "draft-needs-client-approval",
  cardImage: imageAsset(`/images/${slug}-card.webp`, imageAlt),
  detailImage: imageAsset(`/images/${slug}-detail.webp`, imageAlt),
  overviewHeading: `About ${name}`,
  overviewParagraphs: [
    `Sunshine Medical Care can discuss ${name.toLowerCase()} requirements with organisations and institutions.`,
    "The scope and practical next steps should be confirmed with the client before delivery.",
  ],
  relevantIndustries,
});

export const services: Service[] = [
  {
    ...serviceTemplate("ohc-management-services", "01", "OHC Management Services", "Management support for Occupational Health Centres at the workplace.", ["manufacturing-and-industries"], "Illustrative image for OHC Management Services"),
    involvement: ["Requirements discussion", "Service planning", "Ongoing coordination"],
    benefits: ["A central point for discussion", "A structured approach to requirements", "Potential for clearer coordination"],
    faqs: [
      { question: "What can this service involve?", answer: "The scope can include a discussion of organisational requirements and a proposed service approach." },
      { question: "Who may this be relevant for?", answer: "Relevant organisations and institutions can discuss their needs with our team." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss your requirements with our team." },
    ],
    relatedServiceSlugs: ["health-checkups", "diagnostic-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate("health-checkups", "02", "Health Checkups", "Health checkups organised around your workforce.", ["corporate-organisations", "institutions"], "Illustrative image for Health Checkups"),
    involvement: ["Requirements discussion", "Checkup planning", "Participant coordination"],
    benefits: ["Workplace-based planning", "Potential for simpler coordination", "A structured enquiry process"],
    faqs: [
      { question: "What can this service involve?", answer: "Available arrangements can be discussed based on organisational requirements." },
      { question: "Where can it be relevant?", answer: "It may be relevant for organisations seeking workplace-based health checkup arrangements." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss the requirements with our team." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate("diagnostic-services", "03", "Diagnostic Services", "Diagnostic support for organisations and institutions.", ["hospitals", "diagnostic-centres", "institutions"], "Illustrative image for Diagnostic Services"),
    involvement: ["Requirements discussion", "Service coordination", "Follow-up planning"],
    benefits: ["A clear enquiry route", "Potential for coordinated planning", "Support for discussing requirements"],
    faqs: [
      { question: "What can this service involve?", answer: "The precise scope can be confirmed through a requirement discussion." },
      { question: "Who may this be relevant for?", answer: "Organisations and institutions may discuss their diagnostic support needs." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss your needs with our team." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate("ambulance-subscription", "04", "Ambulance Subscription", "Subscription-based ambulance support for organisations.", ["manufacturing-and-industries", "hospitals"], "Illustrative image for Ambulance Subscription"),
    involvement: ["Requirements discussion", "Subscription planning", "Service coordination"],
    benefits: ["Organised discussion of requirements", "Potential for clearer planning", "A single enquiry route"],
    faqs: [
      { question: "What can this service involve?", answer: "Organisations can discuss ambulance subscription requirements and possible arrangements." },
      { question: "Who may this be relevant for?", answer: "It may be relevant for organisations and workplaces considering support arrangements." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss the requirements with our team." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "health-checkups", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate("healthcare-compliance-solutions", "05", "Healthcare Compliance & Solutions", "Help organising workplace healthcare compliance needs.", ["manufacturing-and-industries"], "Illustrative image for Healthcare Compliance & Solutions"),
    involvement: ["Requirements discussion", "Compliance planning", "Service coordination"],
    benefits: ["A structured enquiry process", "Potential for clearer organisation", "An approach based on stated requirements"],
    faqs: [
      { question: "What can this service involve?", answer: "The scope can include discussion of stated organisational compliance requirements." },
      { question: "Does this provide legal advice?", answer: "No legal or regulatory conclusions should be assumed; applicable requirements should be confirmed by the organisation." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss your requirements with our team." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "hospital-diagnostic-centre-manpower-solutions"],
  },
  {
    ...serviceTemplate("hospital-diagnostic-centre-manpower-solutions", "06", "Hospital & Diagnostic Centre Manpower Solutions", "Manpower support for hospitals and diagnostic centres.", ["hospitals", "diagnostic-centres"], "Illustrative image for Hospital and Diagnostic Centre Manpower Solutions"),
    involvement: ["Requirements discussion", "Role planning", "Coordination"],
    benefits: ["A clear requirements route", "Potential for structured planning", "Coordinated enquiry handling"],
    faqs: [
      { question: "What can this service involve?", answer: "Potential arrangements can be discussed based on the organisation's stated manpower requirements." },
      { question: "Who may this be relevant for?", answer: "Hospitals and diagnostic centres may discuss their needs with our team." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss the relevant requirements." },
    ],
    relatedServiceSlugs: ["diagnostic-services", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate("insurance-services", "07", "Insurance Services", "Insurance-related support for organisations and their people.", ["corporate-organisations"], "Illustrative image for Insurance Services"),
    involvement: ["Requirements discussion", "Information gathering", "Next-step coordination"],
    benefits: ["A central point for discussion", "Potential for clearer requirement capture", "Organised next steps"],
    faqs: [
      { question: "What can this service involve?", answer: "Organisations can discuss insurance-related support requirements and available next steps." },
      { question: "Does this confirm policy coverage?", answer: "Coverage, eligibility and terms should be confirmed directly with the relevant insurer or provider." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss your requirements with our team." },
    ],
    relatedServiceSlugs: ["senior-geriatric-care", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate("cpr-first-aid-training", "08", "CPR & First Aid Training", "Training to help teams prepare to respond to emergencies.", ["corporate-organisations", "institutions"], "Illustrative image for CPR and First Aid Training"),
    involvement: ["Requirements discussion", "Training planning", "Participant coordination"],
    benefits: ["Potential for organised learning", "A structured training enquiry", "Opportunity to discuss relevant team requirements"],
    faqs: [
      { question: "What can this service involve?", answer: "Training requirements and suitable arrangements can be discussed with our team." },
      { question: "Are certifications included?", answer: "Certification availability is not stated and must be confirmed before it is included in an offering." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss your training requirements." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate("senior-geriatric-care", "09", "Senior and Geriatric Care", "Healthcare support focused on older people.", ["institutions", "corporate-organisations"], "Illustrative image for Senior and Geriatric Care"),
    involvement: ["Requirements discussion", "Care planning discussion", "Coordination"],
    benefits: ["A central enquiry route", "Potential for clearer coordination", "Support for discussing requirements"],
    faqs: [
      { question: "What can this service involve?", answer: "Organisations can discuss senior and geriatric care support requirements." },
      { question: "Who may this be relevant for?", answer: "It may be relevant for institutions and organisations considering support for older people." },
      { question: "How can we get started?", answer: "Send an enquiry and discuss the needs with our team." },
    ],
    relatedServiceSlugs: ["insurance-services", "health-checkups", "ambulance-subscription"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
