import { imageAsset } from "./images";

export const aboutCopy = {
  metadataDescription:
    "About Sunshine Medical Care, a corporate and industrial healthcare partner founded in 2016 and based in Bangalore.",
  hero: {
    heading: "A trusted corporate and industrial healthcare partner",
    description:
      "We help industries and corporate companies look after the safety and health of their employees, from everyday care to emergencies.",
  },
  story: {
    eyebrow: "Our story",
    heading: {
      lead: "Organisational healthcare, ",
      accent: "since 2017",
    },
    paragraphs: [
      "Sunshine Medical Care was founded in 2016 and started its services in 2017, with a simple yet profound thought: to deliver timely, compassionate and reliable care when it is needed most. What began as a small team with a passion for quality emergency healthcare has grown into an occupational healthcare partner for industries and corporate companies.",
      "Today, we offer customised programmes for employee healthcare, workplace safety and emergency preparedness.",
    ],
  },
  facts: {
    location: "Based in Bangalore",
    registration: "Registered & MSME Certified",
    serviceAreas: "Service areas",
  },
  field: {
    heading: "In the field",
    description:
      "A glimpse of our on-ground healthcare, training and workplace programmes.",
    captions: [
      "Motivational health talk",
      "Workplace training session",
      "Health awareness programmes",
    ],
  },
  leadership: {
    heading: "Our leadership",
    description: "The people leading Sunshine Medical Care.",
  },
  team: {
    heading: "Our team",
    description: "The people behind Sunshine Medical Care.",
  },
  guardians: {
    heading: "Guardians of Hope",
    description:
      "Meet the nurses, ambulance drivers and support staff who bring care to workplaces every day.",
  },
  homepage: {
    eyebrow: "About Sunshine Medical Care",
    founderCaption: "Dr Vageeshh, CEO & Founder",
    link: "About the organisation",
  },
} as const;

export const aboutImages = {
  hero: imageAsset(
    "/images/about/about-hero-training-v2.webp",
    "Employees attending a workplace health and safety training session.",
  ),
  story: imageAsset(
    "/images/about/about-story-training-v2.webp",
    "Dr Vageeshh leading a first-aid training session for employees.",
  ),
  fieldSession: imageAsset(
    "/images/about/field-health-session-v2.webp",
    "A presenter giving a health talk to seated employees.",
  ),
  fieldTraining: imageAsset(
    "/images/about/field-training-session-v2.webp",
    "Employees seated at a workplace training session.",
  ),
  fieldProgramme: imageAsset(
    "/images/about/field-health-programme-v2.webp",
    "Employees at a health awareness programme on heart attack, stroke and shock.",
  ),
  homepageOverlap: imageAsset(
    "/images/about/homepage-training-overlap.webp",
    "Employees attending a workplace training session.",
  ),
} as const;
