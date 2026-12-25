import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { EnquiryForm } from "../src/components/contact/EnquiryForm";
import { Footer } from "../src/components/layout/Footer";
import { ArchImage } from "../src/components/ui/ArchImage";
import { placeholders } from "../src/data/placeholders";
import { site } from "../src/data/site";
import {
  getVisibleHospitalTieUps,
  getVisibleTestimonials,
  hospitalTieUps,
  testimonials,
} from "../src/data/trust";
import {
  getWhatsAppContactHref,
  getWhatsAppHref,
  whatsappContactMessage,
} from "../src/lib/whatsapp";
import { isFormEndpointConfigured } from "../src/lib/submit-enquiry";
import { canonicalMetadata, canonicalOrigin } from "../src/lib/seo";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(placeholders.phone === "+91 6366931115", "Primary phone differs from the approved value");
assert(placeholders.secondaryPhone === "+91 9606621233", "Secondary phone differs from the approved value");
assert(placeholders.email === "sunshine1caremark@gmail.com", "Business email differs from the approved value");
assert(placeholders.address === "103/1, Vijayashree Layout, Mylasandra, Bangalore-560059, Karnataka", "Address differs from the approved value");
assert(placeholders.whatsapp === "919606621233", "WhatsApp number differs from the approved value");
assert(
  placeholders.whatsappNumbers.join(",") === "919606621233",
  "Only the confirmed WhatsApp number must be configured",
);
assert(site.contact.whatsapp === placeholders.whatsapp, "Contact WhatsApp number must use central data");

const footerMarkup = renderToStaticMarkup(createElement(Footer));
assert(footerMarkup.includes(placeholders.phone), "Footer does not render the primary phone");
assert(footerMarkup.includes(placeholders.secondaryPhone), "Footer does not render the secondary phone");
assert(footerMarkup.includes(placeholders.email), "Footer does not render the approved email");
assert(footerMarkup.includes(placeholders.address), "Footer does not render the approved address");
assert(footerMarkup.includes(`href="tel:${placeholders.phone.replace(/[^\d+]/g, "")}"`), "Footer primary phone link differs from the source");
assert(footerMarkup.includes(`href="tel:${placeholders.secondaryPhone.replace(/[^\d+]/g, "")}"`), "Footer secondary phone link differs from the source");
assert(footerMarkup.includes(`href="mailto:${placeholders.email}"`), "Footer email link differs from the source");
assert(!footerMarkup.includes("WhatsApp"), "Footer must not include WhatsApp actions");

const whatsappHref = getWhatsAppHref(placeholders.whatsapp, "your services");
assert(whatsappHref?.startsWith("https://wa.me/919606621233?text="), "WhatsApp URL must use the confirmed WhatsApp number");
assert(whatsappHref, "The confirmed WhatsApp link must be generated");
const phoneCallOnlyDigits = placeholders.phone.replace(/\D/g, "");
assert(
  !whatsappHref.startsWith(`https://wa.me/${phoneCallOnlyDigits}?`),
  "The phone-only number must not be used for WhatsApp",
);
const contactHref = getWhatsAppContactHref(placeholders.whatsapp);
assert(contactHref?.startsWith("https://wa.me/919606621233?text="), "Enquiry WhatsApp URL is incorrect");
assert(contactHref, "The enquiry WhatsApp link must be generated");
assert(
  decodeURIComponent(contactHref.split("?text=")[1]) === whatsappContactMessage,
  "Contact WhatsApp message differs from the approved message",
);

assert(hospitalTieUps.length === 5, "Exactly five hospital tie-ups are required");
assert(hospitalTieUps.every((item) => item.visible && item.permissionConfirmed), "Hospital visibility or permission fields are incorrect");
assert(testimonials.length === 4, "Exactly four testimonials are required");
assert(testimonials.every((item) => item.visible && item.showName && item.consentToPublish), "Testimonial visibility, name, or consent fields are incorrect");
assert(site.showHospitalTieUps === true, "Hospital tie-up section switch must default to true");
assert(site.showTestimonials === true, "Testimonials section switch must default to true");
assert(site.showDigitalTeaser === true, "Digital teaser section switch must default to true");
assert(site.contactForm.enabled === false, "Contact form must remain disabled until client configuration");
assert(site.contactForm.endpoint === "", "Contact form endpoint must remain unset before handover");
assert(site.contactForm.recipientConfirmed === false, "Contact form recipient must remain unconfirmed before handover");
assert(
  canonicalOrigin().toString() === "https://www.sunshinemedcare.co/",
  "Canonical origin differs from the approved production domain",
);
const privacyMetadata = canonicalMetadata("/privacy");
assert(
  privacyMetadata.alternates?.canonical === "https://www.sunshinemedcare.co/privacy",
  "Privacy canonical URL differs from the approved production domain",
);
assert(
  privacyMetadata.openGraph?.url === "https://www.sunshinemedcare.co/privacy",
  "Privacy Open Graph URL differs from its canonical URL",
);
const sitemapEntries = sitemap();
assert(
  sitemapEntries.every((entry) => entry.url.startsWith("https://www.sunshinemedcare.co/")),
  "Sitemap contains a URL outside the approved production domain",
);
assert(
  sitemapEntries.some((entry) => entry.url === "https://www.sunshinemedcare.co/privacy"),
  "Privacy policy is missing from the sitemap",
);
assert(
  JSON.stringify(robots()).includes("https://www.sunshinemedcare.co/sitemap.xml"),
  "Robots configuration does not reference the production sitemap",
);
assert(
  !isFormEndpointConfigured("https://forms.example/endpoint", false, true),
  "A disabled contact form must never be treated as configured",
);
assert(
  !isFormEndpointConfigured("https://forms.example/endpoint", true, false),
  "A contact form without client-confirmed recipient configuration must stay unavailable",
);
assert(
  isFormEndpointConfigured("https://forms.example/endpoint", true, true),
  "An enabled contact form requires a valid HTTPS endpoint and client-confirmed recipient",
);
const enquiryFormMarkup = renderToStaticMarkup(
  createElement(EnquiryForm, { serviceOptions: [] }),
);
assert(
  !enquiryFormMarkup.includes("accepted your submission"),
  "Contact form must not claim acceptance before a submission",
);
assert(
  enquiryFormMarkup.includes('class="enquiry-fields" disabled=""'),
  "Contact form fields must remain disabled until configured",
);
const whatsappOptionSource = readFileSync(
  "src/components/contact/WhatsAppEnquiryOption.tsx",
  "utf8",
);
assert(
  whatsappOptionSource.includes("Prefer WhatsApp?") &&
    whatsappOptionSource.includes("Have a quick enquiry? Contact our team directly through WhatsApp.") &&
    whatsappOptionSource.includes("Enquire on WhatsApp") &&
    whatsappOptionSource.includes("getWhatsAppContactHref(placeholders.whatsapp)"),
  "WhatsApp enquiry option copy is incorrect",
);
assert(
  whatsappOptionSource.includes('target="_blank"') &&
    whatsappOptionSource.includes('rel="noopener noreferrer"'),
  "WhatsApp enquiry must open securely in a new tab",
);
assert(
  renderToStaticMarkup(createElement(ArchImage, { image: null })) === "",
  "An unassigned image must not create an empty placeholder container",
);
assert(site.teaser.label === "Coming Soon", "Teaser label differs from the requested copy");
assert(site.teaser.heading === "A new digital experience from Sunshine Medical Care", "Teaser heading differs from the requested copy");
assert(
  site.teaser.text === "We're working on a digital platform to make accessing and coordinating our healthcare services simpler. More details coming soon.",
  "Teaser text differs from the requested draft copy",
);
assert(site.teaser.linkLabel === "Stay connected", "Teaser link label differs from the requested copy");
assert(site.teaser.href === "/contact", "Teaser link destination differs from the requested route");
assert(site.teaser.approvalStatus === "approved", "Teaser must be marked approved");

const homepageSource = readFileSync("src/components/home/HomepageRedesign.tsx", "utf8");
const trustSource = readFileSync("src/components/home/TrustSection.tsx", "utf8");
assert(homepageSource.includes("placeholders.phone"), "Homepage phone 1 must come from placeholders");
assert(homepageSource.includes("placeholders.secondaryPhone"), "Homepage phone 2 must come from placeholders");
assert(homepageSource.includes("placeholders.email"), "Homepage email must come from placeholders");
assert(homepageSource.includes("placeholders.address"), "Homepage address must come from placeholders");
assert(trustSource.includes("getVisibleTestimonials"), "Trust must render testimonials from central data");
assert(trustSource.includes("getVisibleHospitalTieUps"), "Trust must render hospitals from central data");

for (const fabricated of [
  "+91 98860 12345",
  "+91 99860 98765",
  "info@sunshinemedicalcare.in",
  "Rajarajeshwari Nagar",
]) {
  assert(!footerMarkup.includes(fabricated), `Fabricated contact detail found in Footer: ${fabricated}`);
  assert(!homepageSource.includes(fabricated), `Fabricated contact detail found in Homepage: ${fabricated}`);
}

assert(getVisibleHospitalTieUps(false).length === 0, "Hospital section switch must hide the hospital list");
assert(getVisibleTestimonials(false).length === 0, "Testimonials section switch must hide testimonial cards");

hospitalTieUps[0].visible = false;
assert(!getVisibleHospitalTieUps(true).some((item) => item.name === "Sparsh Group of Hospitals, Bangalore"), "Hidden hospital items must be filtered");
assert(getVisibleHospitalTieUps(true).some((item) => item.name === "Narayana Hridayalaya, Bangalore"), "Other visible hospitals must remain rendered");
hospitalTieUps[0].visible = true;

hospitalTieUps[0].permissionConfirmed = false;
assert(!getVisibleHospitalTieUps(true).some((item) => item.name === "Sparsh Group of Hospitals, Bangalore"), "Hospitals without publication permission must be filtered");
hospitalTieUps[0].permissionConfirmed = true;

testimonials[0].visible = false;
assert(!getVisibleTestimonials(true).some((item) => item.name === "Sri Vinod Kumar"), "Hidden testimonials must be filtered");
assert(getVisibleTestimonials(true).some((item) => item.name === "Smt Lakshmi Selvam"), "Other visible testimonials must remain rendered");
testimonials[0].visible = true;

testimonials[0].consentToPublish = false;
assert(!getVisibleTestimonials(true).some((item) => item.name === "Sri Vinod Kumar"), "Testimonials without publication consent must be filtered");
testimonials[0].consentToPublish = true;

testimonials[0].showName = false;
assert(testimonials[0].showName === false, "showName false must be retained in the test item");
assert(testimonials[0].role === "EHS", "showName false must preserve the testimonial role");
testimonials[0].showName = true;

console.log("Homepage contact-data and visibility checks passed.");
