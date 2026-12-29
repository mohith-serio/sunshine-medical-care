import { existsSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import sharp from "sharp";
import { team } from "../src/data/team";

type FocalPoint = {
  x: number;
  y: number;
};

type PrivacyRegion = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type PercentageRegion = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type ImageJob = {
  source: string;
  output: string;
  width: number;
  height: number;
  focal?: FocalPoint;
  sourceRegion?: PrivacyRegion;
  sourceRegionPercent?: PercentageRegion;
  privacyRegions?: PrivacyRegion[];
  privacyRegionsPercent?: PercentageRegion[];
  quality?: number;
};

const sourceDirectory = join("assets", "source");
const heroSourceDirectory = join(sourceDirectory, "hero");
const aboutSourceDirectory = join(sourceDirectory, "about");
const industrySourceDirectory = join(sourceDirectory, "industries");
const serviceSourceDirectory = join(sourceDirectory, "services");
const editedAmbulanceSource = join(aboutSourceDirectory, "Facilities1-edited.jpg");
const ambulanceOutputPaths = [
  join("public", "images", "ambulance-subscription-home.webp"),
  join("public", "images", "ambulance-subscription-card.webp"),
  join("public", "images", "ambulance-subscription-detail.webp"),
  join("public", "images", "about", "field-ambulance.webp"),
];
const aboutAmbulanceOutput = ambulanceOutputPaths[3];
const ambulanceSourceRegionPercent: PercentageRegion = {
  left: 0,
  top: 23.1,
  width: 100,
  height: 75.4,
};
const ambulancePrivacyRegionsPercent: PercentageRegion[] = [
  { left: 19.4, top: 0, width: 23.9, height: 11.8 },
  { left: 23.9, top: 10.9, width: 26.1, height: 9.3 },
  { left: 45.8, top: 23.7, width: 8, height: 2.3 },
  { left: 71.3, top: 66.8, width: 12.8, height: 5.3 },
  { left: 53.3, top: 45.8, width: 6.1, height: 5.3 },
];
const privacyRegionsForHealthTalk: PrivacyRegion[] = [
  { left: 290, top: 20, width: 160, height: 205 },
];
const privacyRegionsForHealthTalk5: PrivacyRegion[] = [
  { left: 1054, top: 412, width: 58, height: 36 },
  { left: 1218, top: 372, width: 62, height: 40 },
];
const privacyRegionsForTraining3: PrivacyRegion[] = [
  { left: 1135, top: 160, width: 125, height: 70 },
];
const privacyRegionsForTraining2: PrivacyRegion[] = [
  { left: 310, top: 390, width: 180, height: 190 },
];
const serviceVisuals = [
  {
    slug: "ohc-management-services",
    source: join(serviceSourceDirectory, "ohc-clinic-illustration.svg"),
    focal: { x: 0.5, y: 0.5 },
  },
  {
    slug: "health-checkups",
    source: join(serviceSourceDirectory, "health-checkups-blood-pressure.jpg"),
    focal: { x: 0.5, y: 0.31 },
  },
  {
    slug: "diagnostic-services",
    source: join(serviceSourceDirectory, "diagnostic-laboratory.jpg"),
    focal: { x: 0.48, y: 0.43 },
  },
  {
    slug: "ambulance-subscription",
    source: join(serviceSourceDirectory, "ambulance-illustration.svg"),
    focal: { x: 0.5, y: 0.5 },
  },
  {
    slug: "healthcare-compliance-solutions",
    source: join(serviceSourceDirectory, "compliance-illustration.svg"),
    focal: { x: 0.5, y: 0.5 },
  },
  {
    slug: "hospital-diagnostic-centre-manpower-solutions",
    source: join(serviceSourceDirectory, "hospital-manpower-team.jpg"),
    focal: { x: 0.5, y: 0.5 },
  },
  {
    slug: "insurance-services",
    source: join(serviceSourceDirectory, "insurance-illustration.svg"),
    focal: { x: 0.5, y: 0.5 },
  },
  {
    slug: "senior-geriatric-care",
    source: join(serviceSourceDirectory, "senior-care-support.jpg"),
    focal: { x: 0.5, y: 0.48 },
  },
];
const serviceJobs: ImageJob[] = serviceVisuals.flatMap(({ slug, ...visual }) => [
  {
    ...visual,
    output: join("public", "images", "services", `${slug}-card.webp`),
    width: 1600,
    height: 900,
  },
  {
    ...visual,
    output: join("public", "images", "services", `${slug}-detail.webp`),
    width: 1440,
    height: 1080,
  },
]);

const heroPhotoJobs: ImageJob[] = [
  {
    source: join(heroSourceDirectory, "hero-doctor-patient.png"),
    output: join("public", "images", "hero-doctor-patient-desktop.webp"),
    width: 1774,
    height: 887,
    quality: 88,
  },
  {
    source: join(heroSourceDirectory, "hero-doctor-patient.png"),
    output: join("public", "images", "hero-doctor-patient-mobile.webp"),
    width: 887,
    height: 887,
    sourceRegion: { left: 780, top: 0, width: 887, height: 887 },
    quality: 88,
  },
];

const jobs: ImageJob[] = [
  ...heroPhotoJobs,
  {
    source: join(heroSourceDirectory, "hero-photograph.png"),
    output: join("public", "images", "hero-consultation-desktop.webp"),
    width: 1200,
    height: 675,
    focal: { x: 0.5, y: 0.5 },
  },
  {
    source: join(heroSourceDirectory, "hero-photograph.png"),
    output: join("public", "images", "hero-consultation-mobile.webp"),
    width: 540,
    height: 675,
    focal: { x: 0.5, y: 0.5 },
    sourceRegion: { left: 660, top: 0, width: 540, height: 675 },
  },
  {
    source: join(aboutSourceDirectory, "Health talk.jpg"),
    output: join("public", "images", "hero-home.webp"),
    width: 1600,
    height: 1100,
    focal: { x: 0.4, y: 0.5 },
    privacyRegions: privacyRegionsForHealthTalk,
  },
  {
    source: join(sourceDirectory, "Training.jpg"),
    output: join("public", "images", "cpr-first-aid-training-card.webp"),
    width: 1600,
    height: 900,
    focal: { x: 0.52, y: 0.5 },
    sourceRegion: { left: 0, top: 100, width: 600, height: 338 },
  },
  {
    source: join(sourceDirectory, "Training2.jpg"),
    output: join("public", "images", "cpr-first-aid-training-detail.webp"),
    width: 1440,
    height: 1080,
    focal: { x: 0.5, y: 0.46 },
    sourceRegion: { left: 15, top: 250, width: 500, height: 500 },
    privacyRegions: privacyRegionsForTraining2,
  },
  {
    source: join(aboutSourceDirectory, "Health talk2.jpg"),
    output: join("public", "images", "industries", "manufacturing-and-industries.webp"),
    width: 1280,
    height: 640,
    focal: { x: 0.52, y: 0.28 },
  },
  {
    source: join(aboutSourceDirectory, "Health talk5.jpg"),
    output: join("public", "images", "industries", "corporate-organisations.webp"),
    width: 740,
    height: 416,
    focal: { x: 0.5, y: 0.58 },
    sourceRegionPercent: { left: 53, top: 42, width: 47, height: 58 },
  },
  {
    source: join(industrySourceDirectory, "hospital-india-candidate.jpg"),
    output: join("public", "images", "industries", "hospitals.webp"),
    width: 800,
    height: 450,
    focal: { x: 0.42, y: 0.55 },
    sourceRegionPercent: { left: 0, top: 8, width: 72, height: 92 },
  },
  {
    source: join(industrySourceDirectory, "institution-campus.jpg"),
    output: join("public", "images", "industries", "institutions.webp"),
    width: 800,
    height: 450,
    focal: { x: 0.5, y: 0.5 },
  },
  {
    source: join(aboutSourceDirectory, "Health talk5.jpg"),
    output: join("public", "images", "about", "about-hero.webp"),
    width: 1200,
    height: 675,
    focal: { x: 0.5, y: 0.5 },
    sourceRegion: { left: 0, top: 0, width: 1280, height: 718 },
    privacyRegions: privacyRegionsForHealthTalk5,
  },
  {
    source: join(aboutSourceDirectory, "Health talk2.jpg"),
    output: join("public", "images", "about", "about-story.webp"),
    width: 1200,
    height: 600,
    focal: { x: 0.35, y: 0.5 },
  },
  {
    source: join(aboutSourceDirectory, "Health talk.jpg"),
    output: join("public", "images", "about", "field-health-session.webp"),
    width: 1200,
    height: 800,
    focal: { x: 0.4, y: 0.5 },
    privacyRegions: privacyRegionsForHealthTalk,
  },
  {
    source: join(aboutSourceDirectory, "Health talk2.jpg"),
    output: join("public", "images", "about", "field-workplace-session.webp"),
    width: 1100,
    height: 620,
    focal: { x: 0.55, y: 0.52 },
  },
  {
    source: join(aboutSourceDirectory, "Health talk3.jpg"),
    output: join("public", "images", "about", "field-health-programme.webp"),
    width: 1100,
    height: 550,
    focal: { x: 0.58, y: 0.5 },
  },
  {
    source: join(aboutSourceDirectory, "Training3.jpg"),
    output: join("public", "images", "about", "homepage-training-overlap.webp"),
    width: 960,
    height: 600,
    focal: { x: 0.5, y: 0.5 },
    sourceRegion: { left: 700, top: 140, width: 900, height: 506 },
    privacyRegions: privacyRegionsForTraining3,
  },
  ...serviceJobs,
  ...team.map((member) => ({
    source: join(sourceDirectory, member.sourceFile),
    output: join(
      "public",
      member.image.expectedPath.replace(/^\/+/, "").replaceAll("/", sep),
    ),
    width: 800,
    height: 1000,
    focal: {
      x: member.focalPoint.x / 100,
      y: member.focalPoint.y / 100,
    },
  })),
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function percentageRegionToPixels(
  region: PercentageRegion,
  width: number,
  height: number,
): PrivacyRegion {
  const left = Math.round((region.left / 100) * width);
  const top = Math.round((region.top / 100) * height);
  return {
    left,
    top,
    width: Math.min(width - left, Math.max(1, Math.round((region.width / 100) * width))),
    height: Math.min(height - top, Math.max(1, Math.round((region.height / 100) * height))),
  };
}

function focalCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
  focal: FocalPoint,
): PrivacyRegion {
  const targetAspect = targetWidth / targetHeight;
  let width = sourceWidth;
  let height = sourceHeight;

  if (sourceWidth / sourceHeight > targetAspect) {
    width = Math.max(1, Math.round(sourceHeight * targetAspect));
  } else {
    height = Math.max(1, Math.round(sourceWidth / targetAspect));
  }

  return {
    left: clamp(Math.round(focal.x * sourceWidth - width / 2), 0, sourceWidth - width),
    top: clamp(Math.round(focal.y * sourceHeight - height / 2), 0, sourceHeight - height),
    width,
    height,
  };
}

async function protectPrivacy(
  image: Buffer,
  width: number,
  height: number,
  regions: PrivacyRegion[],
): Promise<Buffer> {
  for (const region of regions) {
    if (
      region.left < 0 ||
      region.top < 0 ||
      region.width < 1 ||
      region.height < 1 ||
      region.left + region.width > width ||
      region.top + region.height > height
    ) {
      throw new Error(`Privacy region is outside the source image: ${JSON.stringify(region)}`);
    }
  }

  let protectedImage = image;
  for (const region of regions) {
    const blurredRegion = await sharp(protectedImage)
      .extract(region)
      .blur(20)
      .png()
      .toBuffer();
    protectedImage = await sharp(protectedImage)
      .composite([{ input: blurredRegion, left: region.left, top: region.top }])
      .png()
      .toBuffer();
  }
  return protectedImage;
}

async function processJob(job: ImageJob): Promise<void> {
  const source = job.source.replaceAll("/", sep);
  const output = job.output.replaceAll("/", sep);
  const { data, info } = await sharp(source)
    .rotate()
    .png()
    .toBuffer({ resolveWithObject: true });
  const privacyRegions = [
    ...(job.privacyRegions ?? []),
    ...(job.privacyRegionsPercent ?? []).map((region) =>
      percentageRegionToPixels(region, info.width, info.height),
    ),
  ];
  const protectedImage = privacyRegions.length > 0
    ? await protectPrivacy(data, info.width, info.height, privacyRegions)
    : data;
  const sourceRegion = job.sourceRegion ??
    (job.sourceRegionPercent
      ? percentageRegionToPixels(job.sourceRegionPercent, info.width, info.height)
      : undefined);
  if (
    sourceRegion &&
    (
      sourceRegion.left < 0 ||
      sourceRegion.top < 0 ||
      sourceRegion.width < 1 ||
      sourceRegion.height < 1 ||
      sourceRegion.left + sourceRegion.width > info.width ||
      sourceRegion.top + sourceRegion.height > info.height
    )
  ) {
    throw new Error(`Crop region is outside the source image: ${JSON.stringify(sourceRegion)}`);
  }
  const cropSource = sourceRegion
    ? await sharp(protectedImage).extract(sourceRegion).png().toBuffer()
    : protectedImage;
  const crop = focalCrop(
    sourceRegion?.width ?? info.width,
    sourceRegion?.height ?? info.height,
    job.width,
    job.height,
    job.focal ?? { x: 0.5, y: 0.5 },
  );

  await mkdir(dirname(output), { recursive: true });
  const result = await sharp(cropSource)
    .extract(crop)
    .resize({
      width: job.width,
      height: job.height,
      fit: "cover",
      position: "centre",
      withoutEnlargement: true,
    })
    .webp({ quality: job.quality ?? 80 })
    .toFile(output);

  console.log(
    `${relative(process.cwd(), output).replaceAll(sep, "/")}: ${result.width}x${result.height}`,
  );
}

function ambulanceJobs(): ImageJob[] {
  return [
    {
      source: editedAmbulanceSource,
      output: ambulanceOutputPaths[0],
      width: 900,
      height: 1200,
      focal: { x: 0.5, y: 0.5 },
      sourceRegionPercent: ambulanceSourceRegionPercent,
      privacyRegionsPercent: ambulancePrivacyRegionsPercent,
    },
    {
      source: editedAmbulanceSource,
      output: ambulanceOutputPaths[1],
      width: 1600,
      height: 900,
      focal: { x: 0.5, y: 0.53 },
      sourceRegionPercent: ambulanceSourceRegionPercent,
      privacyRegionsPercent: ambulancePrivacyRegionsPercent,
    },
    {
      source: editedAmbulanceSource,
      output: ambulanceOutputPaths[2],
      width: 1120,
      height: 1120,
      focal: { x: 0.5, y: 0.54 },
      sourceRegionPercent: ambulanceSourceRegionPercent,
      privacyRegionsPercent: ambulancePrivacyRegionsPercent,
    },
    {
      source: editedAmbulanceSource,
      output: ambulanceOutputPaths[3],
      width: 900,
      height: 900,
      focal: { x: 0.5, y: 0.5 },
      sourceRegionPercent: ambulanceSourceRegionPercent,
      privacyRegionsPercent: ambulancePrivacyRegionsPercent,
    },
  ];
}

async function processLogo(): Promise<void> {
  const source = join(sourceDirectory, "Our Logo.png");
  const logoOutput = join("public", "images", "sunshine-medical-care-logo.webp");
  const faviconOutput = join("src", "app", "favicon.ico");
  await mkdir(dirname(logoOutput), { recursive: true });

  const logo = await sharp(source)
    .resize(512, 512, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(logoOutput);
  const faviconPng = await sharp(source)
    .resize(64, 64, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 64;
  header[7] = 64;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(faviconPng.length, 14);
  header.writeUInt32LE(header.length, 18);

  await mkdir(dirname(faviconOutput), { recursive: true });
  await writeFile(faviconOutput, Buffer.concat([header, faviconPng]));
  console.log(
    `${relative(process.cwd(), logoOutput).replaceAll(sep, "/")}: ${logo.width}x${logo.height}`,
  );
  console.log(`${relative(process.cwd(), faviconOutput).replaceAll(sep, "/")}: 64x64 icon`);
}

async function processHeroPhoto(): Promise<void> {
  const source = heroPhotoJobs[0].source;
  if (!existsSync(source)) {
    console.error(`Missing required original: ${source.replaceAll(sep, "/")}`);
    process.exitCode = 1;
    return;
  }
  for (const job of heroPhotoJobs) {
    await processJob(job);
  }
}

async function processImages(): Promise<void> {
  const heroPhotoOnly = process.argv.includes("--hero-photo");
  const aboutOnly = process.argv.includes("--about");
  const servicesOnly = process.argv.includes("--services");
  const industriesOnly = process.argv.includes("--industries");
  if ([heroPhotoOnly, aboutOnly, servicesOnly, industriesOnly].filter(Boolean).length > 1) {
    console.error("Choose only one of --hero-photo, --about, --services or --industries.");
    process.exitCode = 1;
    return;
  }
  if (heroPhotoOnly) {
    await processHeroPhoto();
    return;
  }
  const aboutOutputPrefix = `${join("public", "images", "about")}${sep}`;
  const teamOutputPrefix = `${join("public", "images", "team")}${sep}`;
  const serviceOutputPrefix = `${join("public", "images", "services")}${sep}`;
  const industryOutputPrefix = `${join("public", "images", "industries")}${sep}`;
  const cprDetailOutput = join("public", "images", "cpr-first-aid-training-detail.webp")
    .replaceAll("/", sep);
  const selectedJobs = servicesOnly
    ? jobs.filter((job) => {
        const output = job.output.replaceAll("/", sep);
        return output.startsWith(serviceOutputPrefix) || output === cprDetailOutput;
      })
    : industriesOnly
    ? jobs.filter((job) => {
        const output = job.output.replaceAll("/", sep);
        return output.startsWith(industryOutputPrefix);
      })
    : aboutOnly
    ? jobs.filter((job) => {
        const output = job.output.replaceAll("/", sep);
        return output.startsWith(aboutOutputPrefix) || output.startsWith(teamOutputPrefix);
      })
    : jobs;
  const availableAmbulanceJobs =
    !servicesOnly && !industriesOnly && existsSync(editedAmbulanceSource) ? ambulanceJobs() : [];
  const ambulanceImageJobs = aboutOnly
    ? availableAmbulanceJobs.filter(
        (job) => job.output.replaceAll("/", sep) === aboutAmbulanceOutput.replaceAll("/", sep),
      )
    : servicesOnly ? [] : availableAmbulanceJobs;
  if (!servicesOnly && ambulanceImageJobs.length === 0) {
    const outputsToRemove = aboutOnly ? [aboutAmbulanceOutput] : ambulanceOutputPaths;
    for (const output of outputsToRemove) {
      await rm(output.replaceAll("/", sep), { force: true });
    }
    console.warn(
      "Facilities1-edited.jpg is missing; ambulance image outputs are omitted until the edited source is provided.",
    );
  }
  const allJobs = [...selectedJobs, ...ambulanceImageJobs];
  const requiredSources = [
    ...new Set([
      ...allJobs.map((job) => job.source),
    ...(aboutOnly || servicesOnly || industriesOnly ? [] : [join(sourceDirectory, "Our Logo.png")]),
    ]),
  ];
  const missingSources = requiredSources
    .map((source) => source.replaceAll("/", sep))
    .filter((source) => !existsSync(source));
  if (missingSources.length > 0) {
    console.error("Missing required originals in assets/source/:");
    for (const source of missingSources) {
      console.error(`- ${source.replaceAll(sep, "/")}`);
    }
    process.exitCode = 1;
    return;
  }

  for (const job of allJobs) {
    await processJob(job);
  }
  if (!aboutOnly && !servicesOnly && !industriesOnly) await processLogo();
}

processImages().catch((error: unknown) => {
  console.error("Image processing failed:", error);
  process.exitCode = 1;
});
