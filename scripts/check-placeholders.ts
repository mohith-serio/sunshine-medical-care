import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { placeholders } from "../src/data/placeholders";
import { services } from "../src/data/services";
import { industries } from "../src/data/industries";
import { heroImage } from "../src/data/hero-image";
import { site, isRealValue } from "../src/data/site";
import { isFormEndpointConfigured } from "../src/lib/submit-enquiry";
import { getWhatsAppDigits } from "../src/lib/whatsapp";

const issues: string[] = [];
const imageSourceColumns = [
  "File",
  "Source name",
  "Source page URL",
  "Author",
  "Licence name",
  "Licence URL",
  "Date checked",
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
if (!isFormEndpointConfigured(placeholders.formEndpoint)) {
  issues.push("FORM endpoint not configured");
}
if (!getWhatsAppDigits(placeholders.whatsapp)) {
  issues.push("WHATSAPP number not configured");
}
if (!isRealValue(placeholders.privacyPolicyText)) {
  issues.push("PRIVACY text not approved");
}
if (site.privacyStatus !== "approved") {
  issues.push("PRIVACY status not approved");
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
  "Source name",
  "Author",
  "Licence name",
  "Date checked",
] as const;

for (const [file, record] of imageSourceRecords) {
  const missing: string[] = requiredSourceFields.filter((field) => !hasValue(record[field]));
  if (!isWebUrl(record["Source page URL"])) {
    missing.push("Source page URL (must be an http(s) URL)");
  }
  if (!isWebUrl(record["Licence URL"])) {
    missing.push("Licence URL (must be an http(s) URL)");
  }

  if (record["Source name"].toLowerCase() === "ai-generated, illustrative") {
    for (const field of ["AI tool", "AI plan", "Prompt"] as const) {
      if (!hasValue(record[field])) missing.push(field);
    }
  }

  if (missing.length > 0) {
    issues.push(`INCOMPLETE image source record: ${file}: missing ${missing.join(", ")}`);
  }
}

function checkImage(label: string, image: { src: string | null; expectedPath: string }): void {
  const relativePath = image.expectedPath.replace(/^\/+/, "");
  const publicFile = `public/${relativePath}`;
  if (!imageSourceRecords.has(publicFile)) {
    issues.push(`INCOMPLETE image source record: ${publicFile}: no row found`);
  }
  if (!existsSync(join(process.cwd(), "public", relativePath))) {
    issues.push(`MISSING image source: ${label}: ${image.expectedPath}`);
  } else if (!image.src) {
    issues.push(`MISSING image dimensions: ${label}: ${image.expectedPath}`);
  }
}

checkImage("Hero", heroImage);

for (const service of services) {
  if (service.status === "draft-needs-client-approval") {
    issues.push(`DRAFT service: ${service.name} (${service.slug})`);
  }
  for (const [field, image] of [
    ["card image", service.cardImage],
    ["detail image", service.detailImage],
  ] as const) {
    checkImage(`${service.name} ${field}`, image);
  }
}

for (const industry of industries) {
  checkImage(industry.name, industry.image);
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
