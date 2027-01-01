import { imageAsset, type ImageAsset } from "./images";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  sourceFile: string;
  focalPoint: {
    x: number;
    y: number;
  };
  image: ImageAsset;
};

export const team: TeamMember[] = [
  {
    slug: "dr-vageesh",
    name: "Dr Vageeshh",
    role: "CEO & Founder",
    sourceFile: "Dr Vageesh(CEOFounder-our team).png",
    focalPoint: { x: 50, y: 42 },
    image: imageAsset("/images/team/dr-vageesh.webp", "Portrait against a light curtain backdrop."),
  },
  {
    slug: "dr-surekha",
    name: "Dr Surekha",
    role: "Director",
    sourceFile: "Dr Surekha(DIRECTOR-our team).png",
    focalPoint: { x: 50, y: 38 },
    image: imageAsset("/images/team/dr-surekha.webp", "Portrait with indoor plants and a window behind."),
  },
  {
    slug: "dr-bhavya",
    name: "Dr Bhavya",
    role: "Pulmonologist",
    sourceFile: "Dr Bhavya (Pulmonologist - our team).png",
    focalPoint: { x: 50, y: 35 },
    image: imageAsset("/images/team/dr-bhavya.webp", "Portrait in a clinical coat in a bright room."),
  },
  {
    slug: "dr-manjunath",
    name: "Dr Manjunath",
    role: "Consultant",
    sourceFile: "Dr Manjunath(Consultant-our team).png",
    focalPoint: { x: 50, y: 41 },
    image: imageAsset("/images/team/dr-manjunath.webp", "Portrait with greenery in the background."),
  },
  {
    slug: "dr-vijaykumar",
    name: "Dr Vijaykumar",
    role: "Consultant",
    sourceFile: "Dr Vijaykumar(Consultant-our team).png",
    focalPoint: { x: 50, y: 39 },
    image: imageAsset("/images/team/dr-vijaykumar.webp", "Portrait in a light indoor setting."),
  },
  {
    slug: "adarsh-bk",
    name: "Adarsh BK",
    role: "Nursing Head",
    sourceFile: "Adarsh BK(Nursing Head-our team).png",
    focalPoint: { x: 50, y: 40 },
    image: imageAsset("/images/team/adarsh-bk.webp", "Portrait with leafy greenery in the background."),
  },
  {
    slug: "vinay-doddamani",
    name: "Vinay Doddamani",
    role: "Operations In-charge",
    sourceFile: "Vinay Doddamani(Operation Incharge-our team).jpg",
    focalPoint: { x: 50, y: 39 },
    image: imageAsset("/images/team/vinay-doddamani.webp", "Portrait in front of a warm indoor background."),
  },
  {
    slug: "uday",
    name: "Uday Kumar",
    role: "Marketing Head",
    sourceFile: "Uday(Marketing Head- our team).png",
    focalPoint: { x: 50, y: 40 },
    image: imageAsset("/images/team/uday.webp", "Portrait with a wooden window and greenery behind."),
  },
];
