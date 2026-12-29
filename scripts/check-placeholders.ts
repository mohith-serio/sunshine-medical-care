import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { placeholders } from "../src/data/placeholders";
import { privacyPolicySections } from "../src/data/privacy-policy";
import { aboutImages } from "../src/data/about";
import { services } from "../src/data/services";
import { industries } from "../src/data/industries";
import { heroImage } from "../src/data/hero-image";
import { site } from "../src/data/site";
import { team } from "../src/data/team";
import { imageAsset } from "../src/data/images";
import { isFormEndpointConfigured } from "../src/lib/submit-enquiry";
import { canonicalOrigin } from "../src/lib/seo";

const issues: string[] = [];
const intentionalLimitations: string[] = [
  "MSME registration number and certificate intentionally not displayed (client decision)",
];
const deferredConfigurations: string[] = [
  "Map link hidden: address not confirmed. PIN differs: client document 560059, Google Maps listing 560060. Mylasandra/Mailasandra spelling differs. Confirm with client, update the address text if needed, then set mapConfirmed to true.",
  "RedBoon page content pending client.",
];
const imageSourceColumns = [
  "File",
  "Original source file",
  "Source",
  "Source page URL",
  "Author",
  "Licence name",
  "Licence URL",
  "Date checked",
  "Third-party permission",
  "AI tool",
  "AI plan",
  "Prompt",
] as const;
type ImageSourceRecord = Record<(typeof imageSourceColumns)[number], string>;

function collectPlaceholders(value: unknown, path = "placeholders"): void {
  if (typeof value === "string") {
    if (/^\[PLACEHOLDER:/i.test(value)) {
      issues.push(`PLACEHOLDER ${path}: ${value}`);
    }
    return;
  }

  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      collectPlaceholders(nested, `${path}.${key}`);
    }
  }
}

collectPlaceholders(placeholders);
const privacyPolicyText = privacyPolicySections
  .flatMap(({ title, paragraphs }) => [title, ...paragraphs])
  .join(" ");
const requiredPrivacySections = [
  "About this policy",
  "Contacting Sunshine Medical Care",
  "Online enquiry form",
  "Cookies, analytics and browser storage",
  "External links",
  "Retention and security",
  "Questions",
];
if (requiredPrivacySections.some(
  (title) => !privacyPolicySections.some((section) => section.title === title),
)) {
  issues.push("PRIVACY policy is missing required website-information sections");
}
if (/\[PLACEHOLDER:|\b(?:missing|coming soon|legally reviewed|draft copy|draft policy)\b/i.test(privacyPolicyText)) {
  issues.push("PRIVACY policy content is missing or contains draft markers");
}
if (site.contactForm.enabled) {
  issues.push("PRIVACY policy must be updated before enabling online form submissions");
}
if (canonicalOrigin().toString() !== "https://www.sunshinemedcare.co/") {
  issues.push(
    "CANONICAL origin differs from https://www.sunshinemedcare.co",
  );
}

if (site.contactForm.enabled) {
  if (!isFormEndpointConfigured(
    site.contactForm.endpoint,
    site.contactForm.enabled,
    site.contactForm.recipientConfirmed,
  )) {
    issues.push("FORM enabled without a valid HTTPS endpoint and client-confirmed recipient");
  }
} else if (site.contactForm.endpoint.trim() || site.contactForm.recipientConfirmed) {
  issues.push("FORM disabled configuration must not include an endpoint or confirmed recipient");
} else {
  deferredConfigurations.push(
    "Legacy backend submission remains disabled; browser-only WhatsApp and email enquiry drafts are active",
  );
}

function readImageSourceRecords(): Map<string, ImageSourceRecord> {
  const records = new Map<string, ImageSourceRecord>();
  const content = readFileSync(join(process.cwd(), "docs/image-sources.md"), "utf8");

  for (const line of content.split(/\r?\n/)) {
    if (!line.startsWith("|")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim().replace(/^`|`$/g, ""));
    if (cells.length !== imageSourceColumns.length || cells[0] === "File") continue;
    if (cells.every((cell) => /^:?-+:?$/.test(cell))) continue;

    const record = Object.fromEntries(
      imageSourceColumns.map((column, index) => [column, cells[index]]),
    ) as ImageSourceRecord;
    const file = record.File.replace(/\\/g, "/");
    if (records.has(file)) {
      issues.push(`DUPLICATE image source record: ${file}`);
    }
    records.set(file, record);
  }

  return records;
}

function hasValue(value: string | undefined): boolean {
  return Boolean(value && !/^MISSING$/i.test(value) && !/^\[PLACEHOLDER:/i.test(value));
}

function isWebUrl(value: string | undefined): boolean {
  if (!value || !hasValue(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

const imageSourceRecords = readImageSourceRecords();
const requiredSourceFields = [
  "Original source file",
  "Source",
  "Author",
  "Licence name",
  "Date checked",
  "Third-party permission",
] as const;

for (const [file, record] of imageSourceRecords) {
  const isAiIllustration = record.Source.toLowerCase() === "ai-generated, illustrative";
  const missing: string[] = isAiIllustration
    ? []
    : requiredSourceFields.filter((field) => !hasValue(record[field]));
  if (record.Source === "Client-provided") {
    if (record["Source page URL"] !== "N/A — private client archive") {
      missing.push("Source page URL (must identify the private client archive)");
    }
    if (record["Licence URL"] !== "N/A — no public licence URL") {
      missing.push("Licence URL (must identify the absence of a public licence URL)");
    }
  } else if (record.Source === "Original illustration") {
    if (record["Source page URL"] !== "N/A — created for this project") {
      missing.push("Source page URL (must identify project-created artwork)");
    }
    if (record["Licence URL"] !== "N/A — original vector artwork") {
      missing.push("Licence URL (must identify original artwork)");
    }
  } else if (isAiIllustration) {
    if (!/^N\/A/i.test(record["Source page URL"]) && record["Source page URL"] !== "MISSING") {
      missing.push("Source page URL");
    }
    if (!/^N\/A/i.test(record["Licence URL"]) && record["Licence URL"] !== "MISSING") {
      missing.push("Licence URL");
    }
  } else {
    if (!isWebUrl(record["Source page URL"])) {
      missing.push("Source page URL (must be an http(s) URL)");
    }
    if (!isWebUrl(record["Licence URL"])) {
      missing.push("Licence URL (must be an http(s) URL)");
    }
  }

  if (record.Source.toLowerCase() === "ai-generated, illustrative") {
    for (const field of ["AI tool", "AI plan", "Prompt"] as const) {
      if (!hasValue(record[field]) && record[field] !== "MISSING") missing.push(field);
    }
  }

  if (missing.length > 0) {
    issues.push(`INCOMPLETE image source record: ${file}: missing ${missing.join(", ")}`);
  }
  if (/pending client confirmation/i.test(record["Third-party permission"])) {
    issues.push(
      `PENDING third-party permission: ${file}: ${record["Third-party permission"]}`,
    );
  }
}

function checkImage(
  label: string,
  image: {
    src: string | null;
    expectedPath: string;
    width: number | null;
    height: number | null;
  },
): void {
  const relativePath = image.expectedPath.replace(/^\/+/, "");
  const publicFile = `public/${relativePath}`;
  if (!imageSourceRecords.has(publicFile)) {
    issues.push(`INCOMPLETE image source record: ${publicFile}: no row found`);
  }
  if (!existsSync(join(process.cwd(), "public", relativePath))) {
    issues.push(`MISSING image source: ${label}: ${image.expectedPath}`);
  } else if (!image.src || !image.width || !image.height) {
    issues.push(`MISSING image dimensions: ${label}: ${image.expectedPath}`);
  }
}

checkImage("Hero", heroImage);
checkImage(
  "Company logo",
  imageAsset("/images/sunshine-medical-care-logo.webp", "Sunshine Medical Care logo"),
);

for (const service of services) {
  if (service.status === "draft-needs-client-approval") {
    issues.push(`DRAFT service: ${service.name} (${service.slug})`);
  }
  for (const [field, image] of [
    ["card image", service.cardImage],
    ["overview image", service.overviewImage],
    ["detail image", service.detailImage],
  ] as const) {
    checkImage(`${service.name} ${field}`, image);
  }
}

for (const industry of industries) {
  if (industry.image) {
    checkImage(industry.name, industry.image);
  } else {
    issues.push(`MISSING approved client image: ${industry.name}`);
  }
}

for (const member of team) {
  checkImage(`Team portrait: ${member.name}`, member.image);
}

for (const [key, image] of Object.entries(aboutImages)) {
  checkImage(`About image: ${key}`, image);
}
checkImage(
  "Open Graph image",
  imageAsset(site.openGraphImage, "Open Graph image"),
);

const faviconPath = join(process.cwd(), "src", "app", "favicon.ico");
if (!existsSync(faviconPath)) {
  issues.push("MISSING favicon image: src/app/favicon.ico");
}
if (!imageSourceRecords.has("src/app/favicon.ico")) {
  issues.push("INCOMPLETE image source record: src/app/favicon.ico: no row found");
}

console.log("Intentional launch limitations:");
for (const limitation of intentionalLimitations) {
  console.log(`- ${limitation}`);
}
if (deferredConfigurations.length > 0) {
  console.log("Intentionally deferred (not treated as configured):");
  for (const deferred of deferredConfigurations) {
    console.log(`- ${deferred}`);
  }
}

if (issues.length > 0) {
  console.log("Launch readiness issues:");
  for (const issue of issues) {
    console.log(`- ${issue}`);
  }
  process.exitCode = 1;
} else {
  console.log("Launch check passed: no placeholders, missing image sources or draft services remain.");
}
