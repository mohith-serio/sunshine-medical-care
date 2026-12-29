import { imageAsset, type ImageAsset } from "./images";

/**
 * Portraits in the "Guardians of Hope" row, in display order. Add or remove a
 * file name to change the row. Do not add people's names anywhere here: the
 * section shows portraits only.
 */
const files = [
  "guardian-01",
  "guardian-02",
  "guardian-03",
  "guardian-04",
  "guardian-05",
  "guardian-06",
  "guardian-07",
  "guardian-08",
  "guardian-09",
  "guardian-10",
  "guardian-11",
  "guardian-12",
  "guardian-13",
  "guardian-14",
  "guardian-15",
];

/** Decorative: the section's heading and text describe the group. */
export const guardianPhotos: ImageAsset[] = files.map((file) =>
  imageAsset(`/images/team/guardians/${file}.webp`, ""),
);
