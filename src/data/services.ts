import type { IndustrySlug } from "./industries";
import { processedImageAsset, type ImageAsset } from "./images";

export type DraftStatus =
  | "approved"
  | "draft-needs-client-approval";

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceOffering = {
  title: string;
  text: string;
};

/** Light centres and widths in photo pixels; tilt is the light bar's angle in degrees. */
export type EmergencyLightLayout = {
  blue: { x: number; y: number; width: number };
  red: { x: number; y: number; width: number };
  tilt: number;
};

type BannerPhoto = {
  src: string;
  width: number;
  height: number;
  lights: EmergencyLightLayout;
};

export type ServiceBannerContent = {
  tagline: string;
  alt: string;
  /** Shown from 1024px up. */
  desktop: BannerPhoto;
  mobile: BannerPhoto;
};

export type Service = {
  slug: string;
  name: string;
  description: string;
  /** Browser tab, search result and share title. The visible name stays in `name`. */
  seoTitle: string;
  /** Defaults to the first overview paragraph. */
  seoDescription?: string;
  /** For structured data. Defaults to "Bangalore, Karnataka". */
  areaServed?: string;
  status: DraftStatus;
  cardImage: ImageAsset;
  overviewImage: ImageAsset;
  detailImage: ImageAsset;
  /** Replaces the normal hero with a full-width banner. */
  banner?: ServiceBannerContent;
  overviewHeading: string;
  overviewParagraphs: string[];
  relevantIndustries: IndustrySlug[];
  /** Defaults to "What we provide". */
  offeringsHeading?: string;
  offerings: ServiceOffering[];
  faqs: ServiceFAQ[];
  relatedServiceSlugs: [string, string, string];
};

type ServiceSlug =
  | "ohc-management-services"
  | "health-checkups"
  | "diagnostic-services"
  | "ambulance-subscription"
  | "healthcare-compliance-solutions"
  | "hospital-diagnostic-centre-manpower-solutions"
  | "insurance-services"
  | "cpr-first-aid-training"
  | "senior-geriatric-care";

type ServicePhoto = {
  path: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * Card photos appear only on the homepage. Listing photos appear on /services
 * and related service cards. Page photos appear at the top of the service page.
 */
const servicePhotos: Record<
  ServiceSlug,
  { card: ServicePhoto; listing: ServicePhoto; page: ServicePhoto }
> = {
  "ohc-management-services": {
    card: {
      path: "/images/services/home-01-ohc-card.webp",
      width: 1200,
      height: 675,
      alt: "Nurse taking a blood sample from a factory worker in a workplace health room.",
    },
    listing: {
      path: "/images/services/page-01-ohc-card.webp",
      width: 1200,
      height: 675,
      alt: "Doctor checking a factory employee's blood pressure in a workplace health room.",
    },
    page: {
      path: "/images/services/page-01-ohc-detail.webp",
      width: 1200,
      height: 800,
      alt: "Doctor checking a factory employee's blood pressure in a workplace health room.",
    },
  },
  "health-checkups": {
    card: {
      path: "/images/services/ai-02-checkup-card.webp",
      width: 1200,
      height: 675,
      alt: "Doctor listening to an employee's chest during a workplace health checkup.",
    },
    listing: {
      path: "/images/services/page-02-checkup-card.webp",
      width: 1200,
      height: 675,
      alt: "Doctor listening to an employee's chest while two colleagues wait.",
    },
    page: {
      path: "/images/services/page-02-checkup-detail.webp",
      width: 1200,
      height: 800,
      alt: "Doctor listening to an employee's chest while two colleagues wait.",
    },
  },
  "diagnostic-services": {
    card: {
      path: "/images/services/ai-03-diagnostics-card.webp",
      width: 1200,
      height: 675,
      alt: "Lab technician placing a blood sample into an analyser.",
    },
    listing: {
      path: "/images/services/page-03-diagnostics-card.webp",
      width: 1200,
      height: 675,
      alt: "Lab technician holding a blood sample beside an analyser.",
    },
    page: {
      path: "/images/services/page-03-diagnostics-detail.webp",
      width: 1200,
      height: 800,
      alt: "Lab technician holding a blood sample beside an analyser.",
    },
  },
  "ambulance-subscription": {
    card: {
      path: "/images/services/ambulance-clean-card.webp",
      width: 1200,
      height: 675,
      alt: "Sunshine Medical Care ambulance parked outside a hospital emergency entrance.",
    },
    listing: {
      path: "/images/services/ambulance-night-card.webp",
      width: 1200,
      height: 675,
      alt: "Sunshine Medical Care ambulance at night with its emergency lights on.",
    },
    page: {
      path: "/images/services/ambulance-night-desktop.webp",
      width: 2220,
      height: 740,
      alt: "Sunshine Medical Care ambulance at night with its emergency lights on.",
    },
  },
  "healthcare-compliance-solutions": {
    card: {
      path: "/images/services/ai-05-compliance-card.webp",
      width: 1200,
      height: 675,
      alt: "Two healthcare professionals reviewing documents at a desk.",
    },
    listing: {
      path: "/images/services/page-05-compliance-card.webp",
      width: 1200,
      height: 675,
      alt: "Consultant and hospital manager reviewing documents together.",
    },
    page: {
      path: "/images/services/page-05-compliance-detail.webp",
      width: 1200,
      height: 800,
      alt: "Consultant and hospital manager reviewing documents together.",
    },
  },
  "hospital-diagnostic-centre-manpower-solutions": {
    card: {
      path: "/images/services/ai-06-manpower-card.webp",
      width: 1200,
      height: 675,
      alt: "Four healthcare professionals standing together in a hospital corridor.",
    },
    listing: {
      path: "/images/services/page-06-manpower-card.webp",
      width: 1200,
      height: 675,
      alt: "Ward boy, doctor, nurse and hospital attendant standing together in a hospital corridor.",
    },
    page: {
      path: "/images/services/page-06-manpower-detail.webp",
      width: 1200,
      height: 800,
      alt: "Ward boy, doctor, nurse and hospital attendant standing together in a hospital corridor.",
    },
  },
  "insurance-services": {
    card: {
      path: "/images/services/ai-07-insurance-card.webp",
      width: 1200,
      height: 675,
      alt: "Adviser explaining a document to a business owner in an office.",
    },
    listing: {
      path: "/images/services/page-07-insurance-card.webp",
      width: 1200,
      height: 675,
      alt: "Insurance adviser explaining a document to a factory owner.",
    },
    page: {
      path: "/images/services/page-07-insurance-detail.webp",
      width: 1200,
      height: 800,
      alt: "Insurance adviser explaining a document to a factory owner.",
    },
  },
  "cpr-first-aid-training": {
    card: {
      path: "/images/services/ai-08-cpr-card.webp",
      width: 1120,
      height: 630,
      alt: "Instructor guiding an employee through chest compressions on a CPR manikin.",
    },
    listing: {
      path: "/images/services/ai-08-cpr-card.webp",
      width: 1120,
      height: 630,
      alt: "Instructor guiding an employee through chest compressions on a CPR manikin.",
    },
    page: {
      path: "/images/services/ai-08-cpr-detail.webp",
      width: 924,
      height: 616,
      alt: "Instructor guiding an employee through chest compressions on a CPR manikin.",
    },
  },
  "senior-geriatric-care": {
    card: {
      path: "/images/services/senior-care-client.webp",
      width: 1200,
      height: 675,
      alt: "Caregiver hugging an older woman seated at a table.",
    },
    listing: {
      path: "/images/services/page-09-senior-care-card.webp",
      width: 1200,
      height: 675,
      alt: "Nurse holding an older woman's hand on a sofa.",
    },
    page: {
      path: "/images/services/page-09-senior-care-detail.webp",
      width: 1200,
      height: 800,
      alt: "Nurse holding an older woman's hand on a sofa.",
    },
  },
};

const serviceImage = ({ path, width, height, alt }: ServicePhoto): ImageAsset =>
  processedImageAsset(path, alt, width, height);

const serviceTemplate = (
  slug: ServiceSlug,
  name: string,
  description: string,
  relevantIndustries: IndustrySlug[],
): Omit<Service, "seoTitle" | "faqs" | "offerings" | "relatedServiceSlugs"> => {
  const photos = servicePhotos[slug];

  return {
    slug,
    name,
    description,
    status: "draft-needs-client-approval",
    cardImage: serviceImage(photos.card),
    overviewImage: serviceImage(photos.listing),
    detailImage: serviceImage(photos.page),
    overviewHeading: "",
    overviewParagraphs: [],
    relevantIndustries,
  };
};

export const services: Service[] = [
  {
    ...serviceTemplate(
      "ohc-management-services",
      "OHC Management Services",
      "Setup and management of Occupational Health Centres at your workplace.",
      ["manufacturing-and-industries", "corporate-organisations"],
    ),
    seoTitle: "OHC Management Services in Bangalore",
    seoDescription:
      "We set up and manage Occupational Health Centres (OHCs) for factories and corporate companies, in line with the Factories Act, 1948.",
    overviewHeading: "An Occupational Health Centre at your workplace",
    overviewParagraphs: [
      "We set up and manage Occupational Health Centres for factories and corporate companies, following the Factories Act, 1948 and the standards that apply to your industry.",
      "Our team supports staffing, equipment, records and day-to-day running, so your employees have care close to where they work.",
    ],
    offerings: [
      { title: "OHC setup and management", text: "Planning, setting up and running a health centre at your workplace." },
      { title: "Healthcare staffing", text: "Factory Medical Officers, occupational health nurses, paramedical staff and backup cover." },
      { title: "Equipment and consumables", text: "Examination beds, oxygen, nebulisers, first-aid kits, emergency medicines and everyday supplies." },
      { title: "Biomedical waste support", text: "Help with licensing, safe segregation, record keeping and disposal tracking." },
      { title: "Compliance and documentation", text: "Daily logs, injury reports, monthly statistics, medical exam summaries and audit support." },
      { title: "Health surveillance and wellness", text: "Pre-employment and periodic medical exams, ergonomic reviews and vaccination drives." },
    ],
    faqs: [
      { question: "Can you set up a new health centre or take over an existing one?", answer: "We help with both. Tell us about your workplace, number of employees and current facilities, and we will suggest a suitable arrangement." },
      { question: "Which staff can you provide?", answer: "We can provide Factory Medical Officers, occupational health nurses and paramedical staff such as ANM, GNM and EMT, along with backup cover. The team depends on your workforce and shifts." },
      { question: "Do you help with records and inspections?", answer: "Yes. We help maintain daily logs, injury reports, monthly statistics and medical exam summaries, and support your audits and internal inspections." },
      { question: "Can you supply medicines and equipment?", answer: "Yes. We can supply medical equipment, first-aid materials, medicines and consumables for your health centre." },
    ],
    relatedServiceSlugs: ["health-checkups", "diagnostic-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate(
      "health-checkups",
      "Health Checkups",
      "Pre-employment and on-site health checkups for your workforce, for enhanced productivity and wellbeing.",
      ["manufacturing-and-industries", "corporate-organisations", "institutions"],
    ),
    seoTitle: "Corporate Health Checkups in Bangalore",
    overviewHeading: "Health checkups planned around your workforce",
    overviewParagraphs: [
      "We organise pre-employment screening, annual health checkups and on-site health camps for industries and corporate companies.",
      "Plans can be customised to your employees' roles, your schedule and the tests you need, with a focus on early detection and a healthier workforce.",
    ],
    offerings: [
      { title: "Pre-employment screening", text: "Blood sugar, haemogram, urine analysis, blood grouping, ECG, chest X-ray, and physician and eye consultations." },
      { title: "On-site health camps", text: "Checkups carried out at your workplace by our healthcare team." },
      { title: "Annual health checkups", text: "Regular checkups that help identify health concerns early." },
      { title: "Customised plans", text: "Choose the tests and packages that suit your roles and requirements." },
    ],
    faqs: [
      { question: "Can you conduct checkups at our workplace?", answer: "Yes. We organise on-site health checkup camps. We will discuss the space, schedule and number of employees with you beforehand." },
      { question: "What does a pre-employment checkup include?", answer: "It can include blood sugar, complete haemogram, urine analysis, blood grouping, ECG, chest X-ray, and physician and ophthalmologist consultations. You can adjust the list to your needs." },
      { question: "Can we choose different tests for different roles?", answer: "Yes. Plans can be customised by job role, age group or your company policy." },
      { question: "Where are specialised tests done?", answer: "Specialised screening is carried out through partner diagnostic centres or hospitals." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "diagnostic-services",
      "Diagnostic Services",
      "Laboratory, imaging and cardiac tests through our partner centres.",
      ["manufacturing-and-industries", "corporate-organisations", "hospitals", "diagnostic-centres"],
    ),
    seoTitle: "Diagnostic Services in Bangalore",
    overviewHeading: "Reliable diagnostic support for your people",
    overviewParagraphs: [
      "Our network of reputed NABL-accredited laboratories offers accurate, accessible and affordable diagnostic services.",
      "We support on-site annual health checks, pre-employment screening, laboratory tests and imaging, backed by senior, experienced pathologists, radiologists and trained staff.",
    ],
    offerings: [
      { title: "Pathology and lab tests", text: "Routine and specialised laboratory testing." },
      { title: "Radiology and imaging", text: "Imaging services arranged through partner centres." },
      { title: "Cardiac and specialty tests", text: "Heart and other specialist investigations." },
    ],
    faqs: [
      { question: "Which tests can you arrange?", answer: "We arrange pathology, radiology, cardiac and specialty tests. Share your list and we will confirm what is available." },
      { question: "Can diagnostics be combined with health checkups?", answer: "Yes. Diagnostic tests can be included in pre-employment, annual or on-site health checkup plans." },
      { question: "How will we receive the reports?", answer: "We will agree how and when reports are shared, and who can access them, before the tests begin." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "healthcare-compliance-solutions"],
  },
  {
    ...serviceTemplate(
      "ambulance-subscription",
      "Ambulance Subscription",
      "Subscription ambulance support for industries and corporate companies.",
      ["manufacturing-and-industries", "corporate-organisations", "institutions"],
    ),
    seoTitle: "Ambulance Subscription for Companies",
    banner: {
      tagline: "For industries and corporate companies",
      alt: "Sunshine Medical Care ambulance at night with its emergency lights on.",
      // Update the light positions whenever a photo changes.
      desktop: {
        src: "/images/services/ambulance-night-desktop.webp",
        width: 2220,
        height: 740,
        lights: {
          blue: { x: 1751, y: 126, width: 76 },
          red: { x: 1921, y: 118, width: 124 },
          tilt: -3,
        },
      },
      mobile: {
        src: "/images/services/ambulance-night-mobile.webp",
        width: 784,
        height: 720,
        lights: {
          blue: { x: 315, y: 107, width: 76 },
          red: { x: 485, y: 98, width: 124 },
          tilt: -3,
        },
      },
    },
    overviewHeading: "Emergency support your workplace can plan for",
    overviewParagraphs: [
      "We offer a wide range of ambulance subscription options for industries and corporate companies.",
      "Most companies are far from advanced hospitals. With a subscription, our ambulances help your employees reach a hospital as early as possible in a medical emergency, when quick action can save lives.",
      "Packages can be customised for your workplace. The service also suits schools, colleges, business parks, housing societies and gated communities.",
    ],
    offerings: [
      { title: "BLS, ALS and ICU ambulances", text: "Different levels of support for different medical needs." },
      { title: "Emergency response", text: "Ambulance support for urgent situations at your workplace." },
      { title: "Planned patient transport", text: "Hospital transfers and patient movement with trained staff." },
    ],
    faqs: [
      { question: "What types of ambulance are available?", answer: "We provide Basic Life Support (BLS), Advanced Life Support (ALS) and ICU ambulances." },
      { question: "Can the subscription be customised?", answer: "Yes. Packages can be planned around your location, number of employees and working hours." },
      { question: "Who is this service suitable for?", answer: "It suits factories, corporate offices, business parks, schools, colleges, housing societies and gated communities." },
      { question: "Can we book an ambulance for a planned transfer?", answer: "Yes. We support planned hospital transfers and patient transport as well as emergencies." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "health-checkups", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "healthcare-compliance-solutions",
      "Healthcare Compliance & Solutions",
      "Licensing, accreditation and compliance support for healthcare setups.",
      ["manufacturing-and-industries", "hospitals", "diagnostic-centres"],
    ),
    seoTitle: "Healthcare Licence & Compliance Support",
    overviewHeading: "Clear guidance for healthcare compliance",
    overviewParagraphs: [
      "We support clinics, hospitals, diagnostic centres and workplaces with healthcare registrations, licences and documentation.",
      "From preparing applications to getting approvals, our team helps you with end-to-end solutions to start and run your facility hassle-free.",
    ],
    offerings: [
      { title: "Registrations and licences", text: "Support for KPME, pollution board, fire safety, biomedical waste, trade licence and labour registration." },
      { title: "Accreditation guidance", text: "Preparation support for NABH, QCI and ISO, and guidance on schemes such as Ayushman Bharat and Yashaswini." },
      { title: "Hospital development consultancy", text: "Project planning, layout guidance and equipment evaluation." },
      { title: "Hospital and pharmacy audits", text: "Reviews that help you find and fix gaps." },
    ],
    faqs: [
      { question: "Which registrations can you help with?", answer: "We support applications such as KPME, pollution board, fire safety, biomedical waste, trade licence and labour registration." },
      { question: "Do you support new hospitals and clinics?", answer: "Yes. We can help with planning, layout guidance, equipment evaluation and registrations." },
      { question: "Do you guarantee approval?", answer: "No. Approvals are decided by the relevant authority. We help you prepare your application and documents properly." },
    ],
    relatedServiceSlugs: ["ohc-management-services", "diagnostic-services", "hospital-diagnostic-centre-manpower-solutions"],
  },
  {
    ...serviceTemplate(
      "hospital-diagnostic-centre-manpower-solutions",
      "Hospital & Diagnostic Centre Manpower Solutions",
      "Trained healthcare staff for hospitals and diagnostic centres.",
      ["hospitals", "diagnostic-centres"],
    ),
    seoTitle: "Hospital Manpower Solutions in Karnataka",
    areaServed: "Karnataka",
    overviewHeading: "Healthcare staff when you need them",
    overviewParagraphs: [
      "We provide trained healthcare professionals to hospitals, diagnostic centres, clinics and imaging centres across Karnataka.",
      "Choose full-time, contract, temporary or emergency staffing to keep your services running smoothly.",
    ],
    offerings: [
      { title: "Full-time staffing", text: "Skilled technical and non-technical staff for ongoing roles." },
      { title: "Contract staffing", text: "Daily, weekly or monthly support." },
      { title: "Emergency and backup staffing", text: "Cover for urgent needs and staff absences." },
    ],
    faqs: [
      { question: "Which roles can you fill?", answer: "We supply nursing, paramedical, technical and administrative staff. Share the role and we will confirm availability." },
      { question: "Do you offer short-term staffing?", answer: "Yes. Contract staff can be arranged on a daily, weekly or monthly basis." },
      { question: "Which areas do you cover?", answer: "We support hospitals, diagnostic centres and clinics across Karnataka." },
    ],
    relatedServiceSlugs: ["diagnostic-services", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate(
      "insurance-services",
      "Insurance Services",
      "Insurance support for businesses, assets and employees.",
      ["manufacturing-and-industries", "corporate-organisations"],
    ),
    seoTitle: "Business & Employee Insurance Support",
    overviewHeading: "Insurance support that starts with your needs",
    overviewParagraphs: [
      "We begin by understanding your business, assets and risks, then help you compare suitable insurance options.",
      "Our support continues after you choose a policy, with help on renewals, claims and coordination.",
    ],
    offerings: [
      { title: "Business and commercial", text: "Marine, machinery breakdown, contractor's all risk, erection all risk, business interruption and keyman insurance." },
      { title: "Property and assets", text: "Shop, office, factory, fire and burglary insurance." },
      { title: "Liability", text: "Public, product, employer's, professional indemnity, and directors and officers insurance." },
      { title: "Motor", text: "Commercial vehicle, goods carrier and fleet insurance." },
      { title: "Policy and claims support", text: "Help with policy issue, renewals, claims and coordination." },
    ],
    faqs: [
      { question: "How do you help us choose a policy?", answer: "We look at your business and risks, then explain the options, features and key points so you can compare them." },
      { question: "Do you help with claims and renewals?", answer: "Yes. We assist with renewals, claims and coordination with the insurer." },
      { question: "Who decides the final cover and claim?", answer: "The insurer does. Cover, exclusions and claims depend on the policy terms, so please read them before you buy." },
    ],
    relatedServiceSlugs: ["senior-geriatric-care", "healthcare-compliance-solutions", "ohc-management-services"],
  },
  {
    ...serviceTemplate(
      "cpr-first-aid-training",
      "CPR & First Aid Training",
      "Hands-on emergency training for your teams.",
      ["manufacturing-and-industries", "corporate-organisations", "institutions", "hospitals"],
    ),
    seoTitle: "CPR & First Aid Training in Bangalore",
    overviewHeading: "Help your team act with confidence",
    overviewParagraphs: [
      "Our practical training teaches employees how to respond to medical emergencies until professional help arrives.",
      "Sessions use hands-on practice and real-life scenarios, and can be planned for workplaces, institutions and healthcare teams.",
    ],
    offeringsHeading: "The trainings we provide",
    offerings: [
      { title: "CPR and AED", text: "Chest compressions and safe use of an automated external defibrillator." },
      { title: "First aid", text: "Practical first-aid skills for the workplace and home." },
      { title: "Basic Life Support (BLS)", text: "For healthcare workers and workplace response teams." },
      { title: "Advanced life support (ACLS)", text: "For healthcare professionals." },
    ],
    faqs: [
      { question: "Can training be held at our workplace?", answer: "Yes. Share your location, number of participants and preferred dates, and we will plan a session." },
      { question: "Is the training practical?", answer: "Yes. Participants learn through hands-on practice and scenarios." },
      { question: "Will participants receive a certificate?", answer: "Tell us which course you need and we will confirm the certificate and issuing body before you book." },
    ],
    relatedServiceSlugs: ["health-checkups", "ohc-management-services", "senior-geriatric-care"],
  },
  {
    ...serviceTemplate(
      "senior-geriatric-care",
      "Senior and Geriatric Care",
      "Coordinated, compassionate care for people aged 60 and above.",
      ["institutions", "corporate-organisations"],
    ),
    seoTitle: "Senior & Geriatric Care in Bangalore",
    overviewHeading: "Comprehensive, compassionate elderly care",
    overviewParagraphs: [
      "We work with well-equipped elder care centres in Bangalore that diagnose, manage and treat older adults with routine and complex medical conditions.",
      "Each geriatric care plan starts with a thorough assessment of the person's medical, physical and emotional needs. It is designed to improve mobility, independence and quality of life, with dignity and comfort.",
      "Care is coordinated and continuous, under the guidance of experienced geriatricians. It covers preventive care, chronic disease management, cognitive health support, rehabilitation and emotional wellbeing.",
    ],
    offeringsHeading: "We specialise in",
    offerings: [
      { title: "Care for ages 60 and above", text: "Comprehensive care and medical support, with a focus on healthy ageing and quality of life." },
      { title: "Diabetes management", text: "Monitoring, medication adjustments, dietary guidance and prevention of complications." },
      { title: "High blood pressure", text: "Control and long-term management to reduce health risks and support daily wellbeing." },
      { title: "Cholesterol management", text: "Treatment and lifestyle guidance to support heart and metabolic health." },
      { title: "Heart care", text: "Diagnosis and continuing care for heart conditions, including support during recovery after a cardiac event." },
    ],
    faqs: [
      { question: "Is care available at home?", answer: "Yes. Senior care can be arranged at home or at our centre." },
      { question: "How do we choose the right type of care?", answer: "Tell us about the person's general needs and we will talk through the options with you." },
      { question: "What should we share in the first enquiry?", answer: "Share the location, the type of support needed and a contact number. Please do not send medical records at this stage." },
    ],
    relatedServiceSlugs: ["insurance-services", "health-checkups", "ambulance-subscription"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
