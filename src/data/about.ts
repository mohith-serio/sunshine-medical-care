import { imageAsset } from "./images";

export const aboutCopy = {
  metadataDescription:
    "About Sunshine Medical Care, a corporate and industrial healthcare partner founded in 2017 and based in Bangalore.",
  hero: {
    heading: "About Sunshine Medical Care",
    description:
      "A corporate and industrial healthcare partner, focused on people, workplace safety and timely care.",
  },
  story: {
    eyebrow: "Our story",
    heading: {
      lead: "Organisational healthcare, ",
      accent: "since 2017",
    },
    paragraphs: [
      "Sunshine Medical Care was founded in 2017 with a simple yet profound thought: to deliver timely, compassionate and reliable care when it is needed most. What began as a small team with a passion for quality emergency healthcare has grown into an occupational healthcare partner for industries and corporate companies.",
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
      "Health awareness session",
      "Workplace health awareness session",
      "Health awareness programme",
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
  homepage: {
    eyebrow: "About Sunshine Medical Care",
    founderCaption: "Dr Vageesh, CEO & Founder",
    link: "About the organisation",
  },
} as const;

export const aboutImages = {
  hero: imageAsset(
    "/images/about/about-hero.webp",
    "People attending a workplace health presentation.",
  ),
  story: imageAsset(
    "/images/about/about-story.webp",
    "A presenter speaking to employees during a workplace health session.",
  ),
  fieldSession: imageAsset(
    "/images/about/field-health-session.webp",
    "A presenter addressing a seated group during a health session.",
  ),
  fieldWorkplace: imageAsset(
    "/images/about/field-workplace-session.webp",
    "Employees attending a workplace health session.",
  ),
  fieldProgramme: imageAsset(
    "/images/about/field-health-programme.webp",
    "People taking part in a health awareness programme.",
  ),
  homepageOverlap: imageAsset(
    "/images/about/homepage-training-overlap.webp",
    "Employees attending a workplace training session.",
  ),
} as const;
