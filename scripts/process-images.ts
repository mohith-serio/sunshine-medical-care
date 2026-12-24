import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import sharp from "sharp";
import { industries } from "../src/data/industries";
import { services } from "../src/data/services";

type ImageJob = {
  source: string;
  output: string;
  width: number;
  height: number;
};

const squareSize = 1120;
const landscapeWidth = 1600;
const landscapeHeight = 900;

const jobs: ImageJob[] = [
  {
    source: join("assets", "source", "hero.jpg"),
    output: join("public", "images", "hero.webp"),
    width: squareSize,
    height: squareSize,
  },
  ...services.flatMap((service) => [
    {
      source: join("assets", "source", `${service.slug}.jpg`),
      output: join("public", "images", `${service.slug}-card.webp`),
      width: landscapeWidth,
      height: landscapeHeight,
    },
    {
      source: join("assets", "source", `${service.slug}.jpg`),
      output: join("public", "images", `${service.slug}-detail.webp`),
      width: squareSize,
      height: squareSize,
    },
  ]),
  ...industries.map((industry) => ({
    source: join("assets", "source", `industries-${industry.slug}.jpg`),
    output: join("public", "images", "industries", `${industry.slug}.webp`),
    width: landscapeWidth,
    height: landscapeHeight,
  })),
];

async function processImages(): Promise<void> {
  const missingSources = [...new Set(jobs.map((job) => job.source))]
    .filter((source) => !existsSync(source));
  if (missingSources.length > 0) {
    console.error("Missing image originals in assets/source/:");
    for (const source of missingSources) {
      console.error(`- ${source.replaceAll(sep, "/")}`);
    }
    process.exitCode = 1;
    return;
  }

  for (const job of jobs) {
    await mkdir(dirname(job.output), { recursive: true });
    const result = await sharp(job.source)
      .rotate()
      .resize({
        width: job.width,
        height: job.height,
        fit: "cover",
        position: "centre",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(job.output);

    console.log(
      `${relative(process.cwd(), job.output).replaceAll(sep, "/")}: ${result.width}x${result.height}`,
    );
  }
}

processImages().catch((error: unknown) => {
  console.error("Image processing failed:", error);
  process.exitCode = 1;
});
