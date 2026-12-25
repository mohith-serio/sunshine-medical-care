import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { placeholders } from "../src/data/placeholders";
import { aboutImages } from "../src/data/about";
import { services } from "../src/data/services";
import { industries } from "../src/data/industries";
import { heroImage } from "../src/data/hero-image";
import { site, isRealValue } from "../src/data/site";
import { team } from "../src/data/team";
import { imageAsset } from "../src/data/images";

const issues: string[] = [];
const pendingApprovals: string[] = [
  "Five hospital entries — client permission pending",
  "Four testimonials — client confirmation of names, wording and publication consent pending",
  "MSME registration number and certificate intentionally not displayed (client decision)",
  "teaser wording pending client approval",
  "Form endpoint pending",
  "Formspree recipient pending confirmation",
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
    if (path === "placeholders.formEndpoint") return;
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
  "Original source file",
  "Source",
  "Author",
  "Licence name",
  "Date checked",
  "Third-party permission",
] as const;

for (const [file, record] of imageSourceRecords) {
  const missing: string[] = requiredSourceFields.filter((field) => !hasValue(record[field]));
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
      if (!hasValue(record[field])) missing.push(field);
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
  checkImage(industry.name, industry.image);
}

for (const member of team) {
  checkImage(`Team portrait: ${member.name}`, member.image);
}

for (const [key, image] of Object.entries(aboutImages)) {
  checkImage(`About image: ${key}`, image);
}

const faviconPath = join(process.cwd(), "src", "app", "favicon.ico");
if (!existsSync(faviconPath)) {
  issues.push("MISSING favicon image: src/app/favicon.ico");
}
if (!imageSourceRecords.has("src/app/favicon.ico")) {
  issues.push("INCOMPLETE image source record: src/app/favicon.ico: no row found");
}

console.log("Pending approvals and configurations:");
for (const pending of pendingApprovals) {
  console.log(`- ${pending}`);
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
