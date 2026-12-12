export type MediaItem = {
  id: string;
  src: string;
  originalFilename: string;
  alt: string;
  title: string;
  location: string;
  category: "portrait" | "academic" | "mobility" | "leadership" | "culture";
  objectPosition?: string;
};

export const HERO_PORTRAIT: MediaItem = {
  id: "hero-portrait",
  src: "/images/1.jpg",
  originalFilename: "IMG_8995.HEIC",
  alt: "Sokly Lorn in front of the Arc de Triomphe in Paris",
  title: "European Mobility Portrait",
  location: "Paris, France",
  category: "portrait",
  objectPosition: "object-[50%_52%]",
};

export const BSC_GRADUATION_PHOTO: MediaItem = {
  id: "bsc-graduation",
  src: "/images/2.jpg",
  originalFilename: "BSc Graduation.jpg",
  alt: "Sokly Lorn receiving his BSc in Mathematics diploma with Highest Honours at Budapest University of Technology and Economics",
  title: "BSc in Mathematics — Excellent with Highest Honours (4.71 / 5.00)",
  location: "Budapest University of Technology and Economics (BME), Hungary",
  category: "academic",
  objectPosition: "object-top",
};

export const JOURNEY_GALLERY: MediaItem[] = [
  {
    id: "graduation-milestone",
    src: "/images/2.jpg",
    originalFilename: "BSc Graduation.jpg",
    alt: "BSc Mathematics Graduation with Highest Honours at BME Budapest",
    title: "BSc Mathematics — Highest Honours",
    location: "Budapest, Hungary",
    category: "academic",
    objectPosition: "object-top",
  },
  {
    id: "kaunas-exchange",
    src: "/images/digitaltransformationkaunas.jpg",
    originalFilename: "digitaltransformationkaunas.jpg",
    alt: "Erasmus+ Youth Exchange on Digital Transformation in Kaunas, Lithuania",
    title: "Erasmus+ Digital Transformation",
    location: "Kaunas, Lithuania",
    category: "mobility",
    objectPosition: "object-center",
  },
  {
    id: "cambodia-volunteer",
    src: "/images/10.jpg",
    originalFilename: "IMG_3809.HEIC",
    alt: "2025 Cambodia Volunteer Program with Kyung Hee University in Kampong Speu",
    title: "Kyung Hee University Volunteer Program",
    location: "Kampong Speu, Cambodia",
    category: "leadership",
    objectPosition: "object-center",
  },
  {
    id: "bme-international-night",
    src: "/images/9.jpg",
    originalFilename: "IMG_2831.HEIC",
    alt: "International cultural event at Budapest University of Technology and Economics",
    title: "BME International Cultural Night",
    location: "Budapest, Hungary",
    category: "culture",
    objectPosition: "object-top",
  },
  {
    id: "europe-winter-mobility",
    src: "/images/5.jpg",
    originalFilename: "IMG_2180.HEIC",
    alt: "Sokly Lorn during winter academic mobility in Europe",
    title: "European Winter Mobility",
    location: "Europe",
    category: "mobility",
    objectPosition: "object-top",
  },
  {
    id: "paris-louvre",
    src: "/images/3.jpg",
    originalFilename: "FullSizeRender.HEIC",
    alt: "Sokly Lorn at the Louvre Courtyard in Paris",
    title: "European Travels — Louvre Courtyard",
    location: "Paris, France",
    category: "mobility",
    objectPosition: "object-top",
  },
  {
    id: "paris-eiffel",
    src: "/images/6.jpg",
    originalFilename: "IMG_2369.HEIC",
    alt: "Sokly Lorn with the Eiffel Tower illuminated at night",
    title: "Evening in Paris",
    location: "Paris, France",
    category: "mobility",
    objectPosition: "object-top",
  },
  {
    id: "cambodian-heritage",
    src: "/images/12.jpg",
    originalFilename: "IMG_5552.jpg",
    alt: "Sokly Lorn wearing traditional Cambodian attire",
    title: "Cambodian Cultural Heritage",
    location: "Cambodia",
    category: "culture",
    objectPosition: "object-top",
  },
];

export const IMAGE_CONVERSION_MANIFEST = [
  { original: "IMG_8995.HEIC", output: "/images/1.jpg", role: "Hero Portrait (Arc de Triomphe)" },
  { original: "BSc Graduation.jpg", output: "/images/2.jpg", role: "BSc Graduation & Highest Honours Showcase" },
  { original: "FullSizeRender.HEIC", output: "/images/3.jpg", role: "Gallery — Louvre Courtyard" },
  { original: "FullSizeRender 2.HEIC", output: "/images/4.jpg", role: "Archive — Converted Travel Photo" },
  { original: "IMG_2180.HEIC", output: "/images/5.jpg", role: "Gallery — European Winter Mobility" },
  { original: "IMG_2369.HEIC", output: "/images/6.jpg", role: "Gallery — Evening in Paris" },
  { original: "IMG_2450.HEIC", output: "/images/7.jpg", role: "Archive — Converted Travel Photo" },
  { original: "IMG_2816.HEIC", output: "/images/8.jpg", role: "Archive — Converted Travel Photo" },
  { original: "IMG_2831.HEIC", output: "/images/9.jpg", role: "Gallery — BME International Cultural Night" },
  { original: "IMG_3809.HEIC", output: "/images/10.jpg", role: "Gallery — 2025 Cambodia Volunteer Program" },
  { original: "IMG_5519.HEIC", output: "/images/11.jpg", role: "Archive — Converted Portrait" },
  { original: "IMG_5552.jpg", output: "/images/12.jpg", role: "Gallery — Cambodian Cultural Heritage" },
  { original: "IMG_5553.jpg", output: "/images/13.jpg", role: "Archive — Converted Cultural Photo" },
  { original: "IMG_8928.HEIC", output: "/images/14.jpg", role: "Archive — Place Charles de Gaulle" },
  { original: "IMG_9528.jpg", output: "/images/15.jpg", role: "Archive — Converted Travel Photo" },
] as const;
