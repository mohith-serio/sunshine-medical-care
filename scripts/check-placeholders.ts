import { existsSync } from "node:fs";
import { placeholders } from "../src/data/placeholders";
import { services } from "../src/data/services";
import { industries } from "../src/data/industries";
import { heroImage } from "../src/data/hero-image";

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

function checkImage(label: string, image: { src: string | null; expectedPath: string }): void {
  const relativePath = image.expectedPath.replace(/^\/+/, "");
  if (!existsSync(`public/${relativePath}`)) {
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
