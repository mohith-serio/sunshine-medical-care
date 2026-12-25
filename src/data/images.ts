import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type ImageAsset = {
  src: string | null;
  expectedPath: string;
  width: number | null;
  height: number | null;
  alt: string;
};

export function processedImageAsset(
  expectedPath: string,
  alt: string,
  width: number,
  height: number,
): ImageAsset {
  return { src: expectedPath, expectedPath, width, height, alt };
}

function readWebpDimensions(filePath: string): { width: number; height: number } | null {
  const data = readFileSync(filePath);
  if (data.toString("ascii", 0, 4) !== "RIFF" || data.toString("ascii", 8, 12) !== "WEBP") {
    return null;
  }
  let offset = 12;
  while (offset + 8 <= data.length) {
    const chunkType = data.toString("ascii", offset, offset + 4);
    const chunkLength = data.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (start + chunkLength > data.length) return null;

    if (chunkType === "VP8X" && chunkLength >= 10) {
      return {
        width: 1 + data[start + 4] + (data[start + 5] << 8) + (data[start + 6] << 16),
        height: 1 + data[start + 7] + (data[start + 8] << 8) + (data[start + 9] << 16),
      };
    }

    if (chunkType === "VP8L" && chunkLength >= 5 && data[start] === 0x2f) {
      const bits = data.readUInt32LE(start + 1);
      return {
        width: 1 + (bits & 0x3fff),
        height: 1 + ((bits >> 14) & 0x3fff),
      };
    }

    if (chunkType === "VP8 " && chunkLength >= 10) {
      const frame = start + 3;
      if (data[frame] === 0x9d && data[frame + 1] === 0x01 && data[frame + 2] === 0x2a) {
        return {
          width: data.readUInt16LE(frame + 3) & 0x3fff,
          height: data.readUInt16LE(frame + 5) & 0x3fff,
        };
      }
    }

    offset = start + chunkLength + (chunkLength % 2);
  }

  return null;
}

export function imageAsset(expectedPath: string, alt: string): ImageAsset {
  const relativePath = expectedPath.replace(/^\/+/, "");
  const filePath = join(process.cwd(), "public", relativePath);
  if (!existsSync(filePath)) {
    return { src: null, expectedPath, width: null, height: null, alt };
  }

  const dimensions = readWebpDimensions(filePath);
  return {
    src: expectedPath,
    expectedPath,
    width: dimensions?.width ?? null,
    height: dimensions?.height ?? null,
    alt,
  };
}

