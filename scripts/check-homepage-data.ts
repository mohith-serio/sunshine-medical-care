import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { Footer } from "../src/components/layout/Footer";
import { placeholders } from "../src/data/placeholders";
import { site } from "../src/data/site";
import {
  getVisibleHospitalTieUps,
  getVisibleTestimonials,
  hospitalTieUps,
  testimonials,
} from "../src/data/trust";
import { getWhatsAppHref } from "../src/lib/whatsapp";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(placeholders.phone === "+91 6366931115", "Primary phone differs from the approved value");
assert(placeholders.secondaryPhone === "+91 9606621233", "Secondary phone differs from the approved value");
assert(placeholders.email === "sunshine1caremark@gmail.com", "Business email differs from the approved value");
assert(placeholders.address === "103/1, Vijayashree Layout, Mylasandra, Bangalore-560059, Karnataka", "Address differs from the approved value");
assert(placeholders.whatsapp === "916366931115", "Primary WhatsApp number differs from the approved value");
assert(
  placeholders.whatsappNumbers.join(",") === "916366931115,919606621233",
  "Configured WhatsApp numbers differ from the approved values",
);

const footerMarkup = renderToStaticMarkup(createElement(Footer));
assert(footerMarkup.includes(placeholders.phone), "Footer does not render the primary phone");
assert(footerMarkup.includes(placeholders.secondaryPhone), "Footer does not render the secondary phone");
assert(footerMarkup.includes(placeholders.email), "Footer does not render the approved email");
assert(footerMarkup.includes(placeholders.address), "Footer does not render the approved address");
assert(footerMarkup.includes(`href="tel:${placeholders.phone.replace(/[^\d+]/g, "")}"`), "Footer primary phone link differs from the source");
assert(footerMarkup.includes(`href="tel:${placeholders.secondaryPhone.replace(/[^\d+]/g, "")}"`), "Footer secondary phone link differs from the source");
assert(footerMarkup.includes(`href="mailto:${placeholders.email}"`), "Footer email link differs from the source");
assert(!footerMarkup.includes("WhatsApp"), "Footer must not include WhatsApp actions");
assert(!footerMarkup.includes("Facebook") && !footerMarkup.includes("Instagram") && !footerMarkup.includes("LinkedIn"), "Footer must not include unverified social links");

const primaryHref = getWhatsAppHref(placeholders.whatsapp, "your services");
const secondaryHref = getWhatsAppHref(placeholders.secondaryPhone, "your services");
assert(primaryHref?.startsWith("https://wa.me/916366931115?text="), "Primary WhatsApp URL is incorrect");
assert(secondaryHref?.startsWith("https://wa.me/919606621233?text="), "Secondary WhatsApp URL is incorrect");
assert(primaryHref && secondaryHref, "Both WhatsApp links must be generated");

const primaryMessage = decodeURIComponent(primaryHref!.split("?text=")[1]);
assert(primaryMessage === "Hello Sunshine Medical Care, I would like to ask about your services.", "WhatsApp message differs from the existing generic message");
assert(!primaryMessage.includes("organisation") && !primaryMessage.includes("message"), "WhatsApp message must not include enquiry-form data");

assert(hospitalTieUps.length === 5, "Exactly five hospital tie-ups are required");
assert(hospitalTieUps.every((item) => item.visible && item.permissionConfirmed === false), "Hospital visibility or permission fields are incorrect");
assert(testimonials.length === 4, "Exactly four testimonials are required");
assert(testimonials.every((item) => item.visible && item.showName && item.consentToPublish === false), "Testimonial visibility, name, or consent fields are incorrect");
assert(site.showHospitalTieUps === true, "Hospital tie-up section switch must default to true");
assert(site.showTestimonials === true, "Testimonials section switch must default to true");
assert(site.showDigitalTeaser === true, "Digital teaser section switch must default to true");
assert(site.teaser.text === "Digital services for organisations: coming soon.", "Teaser wording differs from the approved draft");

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

testimonials[0].visible = false;
assert(!getVisibleTestimonials(true).some((item) => item.name === "Sri Vinod Kumar"), "Hidden testimonials must be filtered");
assert(getVisibleTestimonials(true).some((item) => item.name === "Smt Lakshmi Selvam"), "Other visible testimonials must remain rendered");
testimonials[0].visible = true;

testimonials[0].showName = false;
assert(testimonials[0].showName === false, "showName false must be retained in the test item");
assert(testimonials[0].role === "EHS", "showName false must preserve the testimonial role");
testimonials[0].showName = true;

console.log("Homepage contact-data and visibility checks passed.");
