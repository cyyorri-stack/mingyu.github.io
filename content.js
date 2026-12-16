export const site = {
  name: "Mingyu Cai",
  title: "3D Animation & Digital Media",
  cover: {
    src: "./assets/cover/mingyu-cai-portfolio-cover.png",
    alt: "LIMINAL wordmark with a finely drawn black-and-white balance scale",
    width: 4961,
    height: 2776,
  },
  discipline:
    "3D Animation / Digital Media Art / Visual Development / Character Design",
  introduction:
    "Mingyu Cai is an aspiring 3D animation artist and digital media designer working across visual storytelling, character design, and experimental moving image.",
  interests: [
    "Visual storytelling",
    "Emotional expression",
    "Narrative design",
    "Character development",
    "Experimental animation",
    "Technology and art",
  ],
  approach:
    "An evolving practice centered on how image, motion, and sound can make an inner world tangible. Replace this paragraph with your own artistic approach.",
  skills: {
    "3D & Animation": "3D modelling, look development, lighting, rendering, animation, visual effects",
    "Design & Concept": "Character design, visual development, environment design, storyboarding",
    "Motion & Media": "Motion graphics, compositing, interactive media, experimental animation",
  },
  education: {
    institution: "Add institution",
    degree: "Add degree or program",
    dates: "Add dates",
  },
  cv: {
    label: "Download CV",
    href: "",
  },
  social: {
    email: "",
    instagram: "",
    artstation: "",
    behance: "",
    linkedin: "",
  },
};

const sharedGallery = [
  {
    type: "image",
    src: "./assets/detail/storyboard.svg",
    alt: "Storyboard placeholder with nine monochrome panels",
    caption: "Storyboard / Replace with project-specific frames",
  },
  {
    type: "image",
    src: "./assets/detail/character-study.svg",
    alt: "Character study placeholder with abstract monochrome silhouettes",
    caption: "Character study / Replace with development drawings",
  },
  {
    type: "image",
    src: "./assets/detail/process.svg",
    alt: "Production process placeholder with a geometric rendering diagram",
    caption: "Production process / Replace with behind-the-scenes material",
  },
];

const sharedSections = (project) => [
  {
    number: "01",
    label: "Inspiration & Concept",
    title: "The first question.",
    body: [
      `Use this chapter to introduce the idea, visual references, research, and conceptual development behind ${project.title}.`,
      "Add specific project notes, source imagery, and process material in the central project data file.",
    ],
  },
  {
    number: "02",
    label: "Story Development",
    title: "From fragment to narrative.",
    body: [
      "A flexible space for narrative structure, storyboards, animatics, and scene development.",
      "Replace this copy and add production images as they become available.",
    ],
  },
  {
    number: "03",
    label: "Visual Development",
    title: "Character, world, texture.",
    body: [
      "Document character studies, environment explorations, color directions, and design decisions here.",
      "This project template supports vertical, horizontal, and full-bleed visual material.",
    ],
  },
  {
    number: "04",
    label: "Production & Motion",
    title: "Built frame by frame.",
    body: [
      "Use this chapter for modelling, look development, lighting, rendering, animation, and visual effects.",
      "Add videos, breakdowns, and technical notes directly to the project's gallery data.",
    ],
  },
];

export const projects = [
  {
    id: "Solace_Cover2",
    title: "Solace",
    year: "2026",
    category: "2D Concept Design / Visual Development",
    shortDescription:
      "Project description and visual development notes are ready to be added.",
    cover: "./assets/projects/solace.svg",
    coverAlt:
      "Monochrome concept-art placeholder with two abstract figures in a soft landscape",
    intro:
      "A developing visual development study. Add the project's central idea, emotional territory, and intended form here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/solace.svg",
        alt: "Full project cover artwork placeholder",
        caption: "Cover artwork / Replace with final image",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Solace",
    }),
  },
  {
    id: "CoverPage1-1",
    title: "Press Play",
    year: "2026",
    category: "3D Animated Short Film",
    shortDescription:
      "Project synopsis, format, duration, and production notes are ready to be added.",
    cover: "./assets/projects/press-play.svg",
    coverLayout: "portrait",
    coverAlt:
      "Monochrome 3D animation placeholder with a dark screen and abstract play symbol",
    intro:
      "A developing animated short film. Add logline, duration, visual language, and production context here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/press-play.svg",
        alt: "Full film key-art placeholder",
        caption: "Film key art / Replace with final still",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Press Play",
    }),
  },
  {
    id: "dachangjing2 (ps)",
    title: "Caffiction",
    year: "2026",
    category: "3D Animation / Visual Effects",
    shortDescription:
      "Project description, effects breakdown, and final visuals are ready to be added.",
    cover: "./assets/projects/caffiction.svg",
    coverAlt:
      "Monochrome still-life placeholder of a coffee cup with surreal rising steam",
    intro:
      "A developing 3D animation and effects project. Add the narrative premise, visual direction, and sound world here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/caffiction.svg",
        alt: "Full still-life key art placeholder",
        caption: "Key visual / Replace with final render",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Caffiction",
    }),
  },
  {
    id: "Solace_Cover2",
    title: "Solace",
    year: "2026",
    category: "2D Concept Design / Visual Development",
    shortDescription:
      "Project description and visual development notes are ready to be added.",
    cover: "./assets/projects/solace.svg",
    coverAlt:
      "Monochrome concept-art placeholder with two abstract figures in a soft landscape",
    intro:
      "A developing visual development study. Add the project's central idea, emotional territory, and intended form here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/solace.svg",
        alt: "Full project cover artwork placeholder",
        caption: "Cover artwork / Replace with final image",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Solace",
    }),
  },
  {
    id: "graduation-project",
    title: "Graduation Project",
    year: "2026",
    category: "3D Animation / Concept Development",
    shortDescription:
      "Project introduction, concept development, and production material are ready to be added.",
    cover: "./assets/projects/graduation-project.svg",
    coverAlt:
      "Monochrome architectural placeholder with a lone seated silhouette",
    intro:
      "A developing graduation project. Add its central concept, narrative, and production scope here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/graduation-project.svg",
        alt: "Full graduation project key-art placeholder",
        caption: "Key visual / Replace with final image",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Graduation Project",
    }),
  },
  {
    id: "miao-and-gu",
    title: "Miao & Gu",
    year: "2026",
    category: "3D Character Design / Game Visual Development",
    shortDescription:
      "Character notes, world-building, and game visual development are ready to be added.",
    cover: "./assets/projects/miao-and-gu.svg",
    coverLayout: "wide",
    coverAlt:
      "Monochrome character-design placeholder with two cat-like silhouettes",
    intro:
      "A developing character and game visual project. Add the story world, character relationship, and design goals here.",
    contribution:
      "Add your personal roles and responsibilities, from concept development through final delivery.",
    credits: "Editable credit line / Add collaborators only when confirmed.",
    gallery: [
      {
        type: "image",
        src: "./assets/projects/miao-and-gu.svg",
        alt: "Full character-design key-art placeholder",
        caption: "Key artwork / Replace with final character render",
      },
      ...sharedGallery,
    ],
    videos: [],
    sections: sharedSections({
      title: "Miao & Gu",
    }),
  },
];
