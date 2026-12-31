import { imageAsset, type ImageAsset } from "./images";

/**
 * Portraits in the "Guardians of Hope" row, in display order. Add or remove a
 * file name to change the row. Do not add people's names anywhere here: the
 * section shows portraits only.
 */
const files = [
  "guardian-16",
  "guardian-15",
  "guardian-09",
  "guardian-05",
  "guardian-04",
  "guardian-10",
  "guardian-06",
  "guardian-01",
  "guardian-02",
  "guardian-14",
  "guardian-12-v2",
  "guardian-13",
  "guardian-08",
  "guardian-03",
  "guardian-07",
  "guardian-11",
];

/** Decorative: the section's heading and text describe the group. */
export const guardianPhotos: ImageAsset[] = files.map((file) =>
  imageAsset(`/images/team/guardians/${file}.webp`, ""),
);
