import { existsSync } from "node:fs";
import { placeholders } from "../src/data/placeholders";
import { services } from "../src/data/services";
import { industries } from "../src/data/industries";

const buildMode = process.argv.includes("--build");
const siteMode = process.env.SITE_MODE === "full" ? "full" : "countdown";

const issues: string[] = [];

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

for (const service of services) {
  if (service.status === "draft-needs-client-approval") {
    issues.push(`DRAFT service: ${service.name} (${service.slug})`);
  }
  for (const [field, source] of [
    ["card image", service.cardImageSrc],
    ["detail image", service.detailImageSrc],
  ] as const) {
    if (!source) {
      issues.push(`MISSING image source: ${service.name} ${field}`);
    } else if (!existsSync(`public${source.startsWith("/") ? source : `/${source}`}`)) {
      issues.push(`MISSING image source: ${service.name} ${field}: ${source}`);
    }
  }
}

for (const industry of industries) {
  if (!industry.imageSrc) {
    issues.push(`MISSING image source: ${industry.name}`);
  } else if (!existsSync(`public${industry.imageSrc.startsWith("/") ? industry.imageSrc : `/${industry.imageSrc}`}`)) {
    issues.push(`MISSING image source: ${industry.name}: ${industry.imageSrc}`);
  }
}

if (issues.length > 0) {
  console.log("Launch readiness issues:");
  for (const issue of issues) {
    console.log(`- ${issue}`);
  }

  if (!buildMode || siteMode === "full") {
    process.exitCode = 1;
  } else {
    console.log("SITE_MODE=countdown: build may continue.");
  }
} else {
  console.log("Launch check passed: no placeholders, missing image sources or draft services remain.");
}
