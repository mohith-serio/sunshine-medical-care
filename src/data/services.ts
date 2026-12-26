import type { IndustrySlug } from "./industries";
import { imageAsset, processedImageAsset, type ImageAsset } from "./images";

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
  overviewImage: ImageAsset;
  detailImage: ImageAsset;
  imageLabel: string;
  imageDisclosure: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  relevantIndustries: IndustrySlug[];
  involvement: [string, string, string];
  benefits: [string, string, string];
  planningConsiderations: [string, string, string];
  processSteps: [string, string, string];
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
  imageLabel: string,
  imageDisclosure: string,
): Omit<
  Service,
  | "benefits"
  | "faqs"
  | "involvement"
  | "planningConsiderations"
  | "processSteps"
  | "relatedServiceSlugs"
> => {
  const refreshedServiceImages = new Set([
    "ohc-management-services",
    "ambulance-subscription",
    "healthcare-compliance-solutions",
    "insurance-services",
  ]);
  const refreshedImage = refreshedServiceImages.has(slug);
  const cardPath = refreshedImage
    ? `/images/services/${slug}.webp`
    : slug === "cpr-first-aid-training"
      ? `/images/${slug}-card.webp`
      : `/images/services/${slug}-card.webp`;
  const detailPath = refreshedImage
    ? `/images/services/${slug}.webp`
    : `/images/services/${slug}-detail.webp`;

  return {
    slug,
    number,
    name,
    description,
    status: "approved",
    cardImage: imageAsset(cardPath, imageAlt),
    overviewImage: processedImageAsset(cardPath, imageAlt, 1200, 675),
    detailImage: processedImageAsset(detailPath, imageAlt, 1200, 675),
    imageLabel,
    imageDisclosure,
    overviewHeading: "",
    overviewParagraphs: [],
    relevantIndustries,
  };
};

export const services: Service[] = [
  {
    ...serviceTemplate(
      "ohc-management-services",
      "01",
      "OHC Management Services",
      "Management support for Occupational Health Centres at the workplace.",
      ["manufacturing-and-industries"],
      "Illustrative photograph of occupational health centre equipment and a workplace health checklist.",
      "Illustrative photo",
      "Illustrative image for context; it does not depict a Sunshine Medical Care facility or its equipment.",
    ),
    overviewHeading: "Plan an occupational health centre around your site",
    overviewParagraphs: [
      "Discuss how an Occupational Health Centre could fit your workplace, workforce and operating context.",
      "Clinical scope, staffing, equipment, schedules and responsibilities need to be agreed before delivery.",
    ],
    involvement: ["Workplace and workforce needs", "Centre scope and responsibilities", "Operational coordination"],
    benefits: [
      "A defined service scope may help teams understand what is included.",
      "Agreed locations and schedules can support practical planning.",
      "Clear responsibilities can make coordination easier to discuss.",
    ],
    planningConsiderations: [
      "Confirm the clinical services and operating hours in scope.",
      "Agree staffing, equipment and who supplies each item.",
      "Set documentation and escalation responsibilities.",
    ],
    processSteps: [
      "Share the site and workforce context.",
      "Discuss scope, resources and responsibilities.",
      "Confirm an operating plan before delivery.",
    ],
    faqs: [
      { question: "Does this include a clinic at our facility?", answer: "This page does not confirm a specific facility or fit-out. The location, equipment and service scope should be discussed and confirmed before an arrangement is agreed." },
      { question: "Which staff or equipment are included?", answer: "Roles, qualifications, equipment and availability depend on the agreed scope and must be confirmed for each organisation." },
      { question: "How do we begin?", answer: "Use the enquiry form to share your workplace context and the support you would like to discuss." },
    ],
    relatedServiceSlugs: ["health-checkups", "diagnostic-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate(
      "health-checkups",
      "02",
      "Health Checkups",
      "Health checkups organised around your workforce.",
      ["corporate-organisations", "institutions"],
      "Illustrative photograph of a healthcare worker measuring a patient's blood pressure.",
      "Illustrative photo",
      "Illustrative photo only; the person, patient and equipment shown are not represented as Sunshine Medical Care staff, clients or equipment.",
    ),
    overviewHeading: "A checkup plan shaped around your workforce",
    overviewParagraphs: [
      "Workplace health checkups can be discussed around the organisation's needs, participant groups and work patterns.",
      "Specific assessments, locations, staffing, equipment and result handling need confirmation before a programme is agreed.",
    ],
    involvement: ["Workforce groups and requirements", "Screening scope discussion", "Scheduling and participation planning"],
    benefits: [
      "Planning around work patterns may help coordinate participation.",
      "A defined checkup scope can clarify what an arrangement includes.",
      "Agreed follow-up steps can give teams a clearer process to discuss.",
    ],
    planningConsiderations: [
      "Confirm the assessments, participant groups and exclusions.",
      "Agree how consent and health information will be handled.",
      "Plan dates, locations and any space or equipment requirements.",
    ],
    processSteps: [
      "Share workforce and timing requirements.",
      "Discuss suitable checkup scope and arrangements.",
      "Confirm participation, information handling and next steps.",
    ],
    faqs: [
      { question: "Which health assessments are available?", answer: "The specific assessments and any eligibility criteria should be confirmed with the team before a programme is agreed." },
      { question: "Can checkups be arranged at our workplace?", answer: "Workplace arrangements can be discussed. Location, staffing, equipment and scheduling are subject to confirmation." },
      { question: "How is health information handled?", answer: "Information handling, consent and access responsibilities must be agreed before any checkup programme begins." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "diagnostic-services",
      "03",
      "Diagnostic Services",
      "Diagnostic support for organisations and institutions.",
      ["hospitals", "diagnostic-centres", "institutions"],
      "Illustrative photograph of a laboratory worker using a microscope.",
      "Illustrative photo",
      "Illustrative photo only; it does not depict a Sunshine Medical Care laboratory, employee or available equipment.",
    ),
    overviewHeading: "Coordinate diagnostic support around real requirements",
    overviewParagraphs: [
      "Organisations and healthcare institutions can discuss diagnostic support based on the tests or workflows they need to coordinate.",
      "Specific tests, equipment, locations, staffing and reporting timelines are not assumed and need to be confirmed during scoping.",
    ],
    involvement: ["Test and workflow requirements", "Collection or onsite arrangements", "Reporting and follow-up planning"],
    benefits: [
      "A clear test list can make service discussions more focused.",
      "Agreed workflow responsibilities may support coordination.",
      "Defined reporting expectations can clarify operational next steps.",
    ],
    planningConsiderations: [
      "Confirm which tests and services are available for the request.",
      "Agree equipment, collection and responsibility requirements.",
      "Set expected reporting timelines and result pathways.",
    ],
    processSteps: [
      "Describe the diagnostic need and setting.",
      "Review feasible workflows and responsibilities.",
      "Confirm tests, timelines and reporting arrangements.",
    ],
    faqs: [
      { question: "Which tests are included?", answer: "Test availability and scope vary by requirement and must be confirmed before any service is represented as available." },
      { question: "Is diagnostic equipment provided?", answer: "Equipment, locations and responsibilities depend on the agreed arrangement and should be confirmed during planning." },
      { question: "Who receives and reviews results?", answer: "Reporting, access and clinical review responsibilities must be agreed for the specific workflow." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate(
      "ambulance-subscription",
      "04",
      "Ambulance Subscription",
      "Subscription-based ambulance support for organisations.",
      ["manufacturing-and-industries", "hospitals"],
      "Illustrative photograph of an ambulance with Sunshine Medical Care branding.",
      "Illustrative photo",
      "Illustrative image for context; it does not represent a Sunshine Medical Care vehicle or fleet.",
    ),
    overviewHeading: "Discuss an ongoing ambulance support arrangement",
    overviewParagraphs: [
      "A subscription-based model can be discussed for a workplace or organisation considering ambulance support.",
      "Coverage, operating hours, response arrangements, availability and terms depend on the location and an agreed scope.",
    ],
    involvement: ["Coverage area and operating hours", "Subscription scope and terms", "Escalation and contact planning"],
    benefits: [
      "An agreed service outline may clarify the support being considered.",
      "Defined coverage and hours can make planning discussions more specific.",
      "Named contacts and escalation steps can support operational coordination.",
    ],
    planningConsiderations: [
      "Confirm the operating area, hours and service availability.",
      "Agree any response or dispatch commitments in writing.",
      "Verify fleet, staffing, escalation and subscription terms.",
    ],
    processSteps: [
      "Share the locations and hours to be considered.",
      "Discuss availability, coverage and service terms.",
      "Confirm contacts and escalation arrangements in writing.",
    ],
    faqs: [
      { question: "Which locations are covered?", answer: "Coverage depends on location and availability and must be confirmed for the organisation before an arrangement is agreed." },
      { question: "Are response times guaranteed?", answer: "No response-time commitment is stated here. Any service levels, dispatch process and limitations must be confirmed in writing." },
      { question: "Does the image show your fleet?", answer: "No. The ambulance image is illustrative and does not depict a Sunshine Medical Care vehicle." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "health-checkups", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "healthcare-compliance-solutions",
      "05",
      "Healthcare Compliance & Solutions",
      "Help organising workplace healthcare compliance needs.",
      ["manufacturing-and-industries"],
      "Illustrative photograph of healthcare compliance checklists and reference binders.",
      "Illustrative photo",
      "Illustrative image for context; it is not a certificate, compliance approval or legal document.",
    ),
    overviewHeading: "Organise workplace healthcare requirements",
    overviewParagraphs: [
      "Discuss how workplace healthcare requirements are organised and documented in the context of your organisation.",
      "Applicable rules and legal interpretation should be confirmed with qualified advisers or authorities; no certification or compliance outcome is implied.",
    ],
    involvement: ["Stated requirements and context", "Documentation and coordination planning", "Responsibilities and next steps"],
    benefits: [
      "A defined requirements list can make planning discussions clearer.",
      "Documented responsibilities may support more consistent coordination.",
      "A scoped conversation can help identify questions for qualified advisers.",
    ],
    planningConsiderations: [
      "Confirm which requirements apply to the organisation and location.",
      "Identify who is responsible for legal interpretation and decisions.",
      "Agree what documentation or coordination is actually in scope.",
    ],
    processSteps: [
      "Share the requirements and workplace context.",
      "Separate coordination needs from legal or regulatory advice.",
      "Confirm responsibilities and any agreed support.",
    ],
    faqs: [
      { question: "Does this service provide legal advice?", answer: "No legal advice or regulatory determination is represented here. Applicable requirements should be confirmed with qualified advisers or the relevant authority." },
      { question: "Does it certify that our workplace is compliant?", answer: "No compliance certification or outcome is promised. Any assessment or documentation scope must be agreed separately." },
      { question: "What information should we share first?", answer: "Share the workplace context and the requirements you would like to discuss, without sending sensitive personal health information." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "hospital-diagnostic-centre-manpower-solutions"],
  },
  {
    ...serviceTemplate(
      "hospital-diagnostic-centre-manpower-solutions",
      "06",
      "Hospital & Diagnostic Centre Manpower Solutions",
      "Manpower support for hospitals and diagnostic centres.",
      ["hospitals", "diagnostic-centres"],
      "Illustrative photograph of a surgical team working in an operating room.",
      "Illustrative photo",
      "Illustrative photo only; the people shown are not represented as Sunshine Medical Care personnel or available candidates.",
    ),
    overviewHeading: "Discuss role-based staffing requirements",
    overviewParagraphs: [
      "Hospitals and diagnostic centres can discuss role-based manpower requirements and the operating context in which support is needed.",
      "Roles, qualifications, availability, employment terms and any verification steps must be confirmed before an arrangement is represented.",
    ],
    involvement: ["Roles, shifts and service setting", "Required qualifications and experience", "Availability and coordination discussion"],
    benefits: [
      "A clear role brief may help focus staffing discussions.",
      "Agreed qualifications can clarify what a candidate search requires.",
      "Defined shift and coordination needs can support operational planning.",
    ],
    planningConsiderations: [
      "Confirm roles, credentials and any required registrations.",
      "Agree volumes, shifts, location and supervision responsibilities.",
      "Verify candidate availability, checks and employment terms.",
    ],
    processSteps: [
      "Describe the roles and working patterns required.",
      "Confirm qualifications, supervision and verification needs.",
      "Discuss availability and terms before any placement decision.",
    ],
    faqs: [
      { question: "Which roles can be discussed?", answer: "Roles and availability depend on the organisation's requirements and must be confirmed before a specific position is represented as supported." },
      { question: "Are qualifications and registrations verified?", answer: "Verification requirements and responsibilities should be agreed for each role before any candidate is considered." },
      { question: "Can you confirm staffing timelines?", answer: "No timeline is guaranteed here. Availability depends on role, location and the agreed requirements." },
    ],
    relatedServiceSlugs: ["diagnostic-services", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate(
      "insurance-services",
      "07",
      "Insurance Services",
      "Insurance-related support for organisations and their people.",
      ["corporate-organisations"],
      "Illustrative photograph of insurance plans, a health policy and supporting documents.",
      "Illustrative photo",
      "Illustrative image for context; it does not represent an insurer, policy, benefit or coverage decision.",
    ),
    overviewHeading: "Discuss insurance-related support needs",
    overviewParagraphs: [
      "Organisations can discuss insurance-related support requirements for people in their workforce or service settings.",
      "No insurer, product, eligibility decision or coverage is represented here. Provider details and policy terms must be confirmed directly with the relevant insurer or provider.",
    ],
    involvement: ["Requirements and intended audience", "Information needed for next steps", "Provider or insurer coordination discussion"],
    benefits: [
      "A structured requirements discussion may clarify what an organisation is seeking.",
      "Keeping provider information and policy terms visible can support informed review.",
      "Clear next steps can help direct questions to the relevant insurer or provider.",
    ],
    planningConsiderations: [
      "Clarify the type of cover or support being considered.",
      "Confirm provider, eligibility and any exclusions directly.",
      "Review policy terms, limitations and claims processes with the insurer.",
    ],
    processSteps: [
      "Describe the organisation's insurance-related needs.",
      "Identify the information and provider questions to resolve.",
      "Confirm eligibility and terms directly with the insurer or provider.",
    ],
    faqs: [
      { question: "Which insurance products are available?", answer: "No specific insurer or product is listed here. Options and availability must be confirmed with the relevant provider." },
      { question: "Does this confirm policy coverage?", answer: "No. Eligibility, exclusions, benefits and coverage are determined by the insurer or provider and should be verified directly." },
      { question: "What should we share in an enquiry?", answer: "Share the general organisational requirement. Do not send sensitive personal, medical or policy information through an initial enquiry." },
    ],
    relatedServiceSlugs: ["senior-geriatric-care", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate(
      "cpr-first-aid-training",
      "08",
      "CPR & First Aid Training",
      "Training to help teams prepare to respond to emergencies.",
      ["corporate-organisations", "institutions"],
      "Client-provided photo of a first-aid training session.",
      "Client-provided photo",
      "Client-provided image of a CPR and first-aid training setting.",
    ),
    overviewImage: processedImageAsset(
      "/images/cpr-first-aid-training-card.webp",
      "Employees attending a client-provided workplace first-aid training session.",
      600,
      338,
    ),
    detailImage: processedImageAsset(
      "/images/cpr-first-aid-training-detail.webp",
      "Client-provided first-aid training setting.",
      500,
      375,
    ),
    overviewHeading: "Prepare teams to respond to emergencies",
    overviewParagraphs: [
      "Teams can discuss CPR and first-aid training based on their participant group, setting and learning requirements.",
      "Course content, instructor qualifications, delivery arrangements and any certification should be confirmed for each request.",
    ],
    involvement: ["Participant group and learning needs", "Course scope and practical arrangements", "Timing and delivery coordination"],
    benefits: [
      "A shared session may help teams discuss response roles.",
      "Defined course content can set expectations before training.",
      "Practical planning can help align participant numbers and timing.",
    ],
    planningConsiderations: [
      "Confirm the course level, content and intended participants.",
      "Agree location, class size, equipment and schedule.",
      "Verify instructor credentials and certification availability.",
    ],
    processSteps: [
      "Share participant numbers and training goals.",
      "Confirm course scope, format and instructor requirements.",
      "Agree the date, location and any certification details.",
    ],
    faqs: [
      { question: "Are certifications included?", answer: "Certification availability and issuing body are not confirmed here and must be verified before they are included in an offering." },
      { question: "Can training be planned for our team?", answer: "Team requirements can be discussed. Group size, course level, location and schedule need confirmation." },
      { question: "What should we include in an enquiry?", answer: "Share your preferred timing, approximate participant group and the training topic you would like to discuss." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "senior-geriatric-care",
      "09",
      "Senior and Geriatric Care",
      "Healthcare support focused on older people.",
      ["institutions", "corporate-organisations"],
      "Illustrative photograph of a caregiver supporting older adults.",
      "Illustrative photo",
      "Illustrative photo only; the people shown are not represented as Sunshine Medical Care staff or clients.",
    ),
    overviewHeading: "Discuss healthcare support for older adults",
    overviewParagraphs: [
      "Organisations serving older people can discuss support needs, care settings and the roles involved.",
      "Care scope, clinical oversight, staffing and availability must be confirmed; this service information is not individual medical advice.",
    ],
    involvement: ["Care setting and support needs", "Roles and coordination requirements", "Escalation and availability discussion"],
    benefits: [
      "A needs-led discussion may help clarify support priorities.",
      "Agreed responsibilities can make coordination easier to plan.",
      "Defined escalation arrangements can clarify who to contact.",
    ],
    planningConsiderations: [
      "Describe the setting and support needs without sharing sensitive records.",
      "Confirm clinical oversight, consent and information responsibilities.",
      "Agree staffing, availability and escalation arrangements.",
    ],
    processSteps: [
      "Share the care setting and general support needs.",
      "Discuss roles, coordination and oversight requirements.",
      "Confirm scope, availability and escalation contacts.",
    ],
    faqs: [
      { question: "Who may discuss this service?", answer: "Organisations and institutions considering healthcare support for older people can share their general requirements." },
      { question: "Does this page provide medical advice?", answer: "No. The page describes an organisational service area and is not individual medical advice or a care plan." },
      { question: "What care arrangements are available?", answer: "Care scope, staffing, clinical oversight and availability depend on the specific requirements and must be confirmed." },
    ],
    relatedServiceSlugs: ["insurance-services", "health-checkups", "ambulance-subscription"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
