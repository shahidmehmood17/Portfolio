export const person = {
  name: "Shahid Mehmood",
  linkedin: "https://www.linkedin.com/in/shahid-mehmood-profile/",
  email: "shahidmehmood2386@gmail.com",
  whatsapp: "https://wa.me/923558090880",
  facebook: "https://www.facebook.com/shahid.mehmood.895886/",
  instagram: "https://www.instagram.com/its_the_shadowz/",
  github: "https://github.com/shahidmehmood17",
  resume: "/shahid-mehmood-resume.pdf",
  education: "Computer Science Student",
  experience: "",
  portrait: "/images/shahid-portrait.webp",
};

export const book = {
  title: "Fictional Life",
  subtitle: "Through the Eye of an Overthinker",
  tagline: "Some truths are not meant to be lived.",
  status: "Currently writing",
  excerpt: "",
  synopsis:
    "What happens when a moment ends, but the mind keeps rewriting it? Fictional Life follows the distance between what people do and what they imagine they might have done. Drawing on everyday experiences, the story explores how memory, doubt and self-reflection shape the way we understand one another.",
};
export const skills = [
  [
    "Software and frontend development",
    "I build browser tools with HTML, CSS and JavaScript, and study algorithms in C++. Matrix Solver shows each calculation so students can check their work.",
  ],
  [
    "Creative development and animation",
    "I connect scrolling and pointer input to camera movement, image sequences and typography, as in Golden Porsche and Villa Horizon.",
  ],
  [
    "UI/UX and visual design",
    "I use type, contrast and spacing to help people compare options, from flight itineraries to account balances.",
  ],
  [
    "Presentation design",
    "I plan a visual sequence around one idea per slide, from the Hubble telescope to inheritance in programming.",
  ],
  [
    "Writing and creative storytelling",
    "I write fiction about memory and perception. In Fictional Life, I explore how two people can leave the same conversation with different stories.",
  ],
];
export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  challenge: string;
  solution: string;
  question: string;
  stack?: string;
  status?: string;
  lessons?: string;
  contribution?: string;
  screens?: { src: string; alt: string }[];
  cover?: string;
  overview?: string;
  repos?: [string, string][];
  live?: string;
};
export const projects: Project[] = [
  {
    slug: "golden-porsche",
    name: "Golden Porsche",
    category: "3D web development",
    status: "Web project",
    summary: "A scroll-driven study of the Porsche 911 GT3 RS.",
    problem: "How can a visitor study the car from more than one angle?",
    contribution:
      "I built the scroll-driven sequence and timed the feature labels to the changing camera angle.",
    overview:
      "A 4K film of the Porsche 911 GT3 RS plays at the visitor’s pace. Scrolling moves the camera around the car, and a glass navigation bar links the film to the specifications.",
    stack: "HTML, CSS, JavaScript, Canvas and WebP",
    repos: [
      ["Frame sequence", "Porsche-GT3-RS-3D-Framing"],
      ["Visual design · In development", "Golden-Porsche-Automotive-Webflow"],
    ],
    screens: [
      {
        src: "/images/porsche-front.webp",
        alt: "Front view of the golden GT3 RS with feature callouts",
      },
      {
        src: "/images/porsche-rear.webp",
        alt: "Rear view with the spoiler framing the headline",
      },
    ],
    approach:
      "I mapped scroll position to a sequence of numbered WebP frames and drew each frame on a canvas. The page loads the first 60 frames by default, then fetches the rest in the background.",
    challenge:
      "A fixed image shows the silhouette but leaves the viewer at one angle.",
    solution:
      "Visitors can scroll back to inspect a detail. At the end of the sequence, the final frame holds while the title appears, giving the eye a moment to settle before the specifications.",
    question: "Which angle best reveals the shape of the car?",
  },
  {
    slug: "matrix-solver",
    name: "Matrix Solver",
    contribution:
      "I built the matrix input and the step-by-step display, including presets for systems with no solution or infinitely many solutions.",
    repos: [["Source code", "Matrix-solver"]],
    live: "https://shahidmehmood17.github.io/Matrix-solver/",
    stack: "HTML, CSS and JavaScript",
    overview:
      "Students can follow six methods step by step. They can reduce a matrix to echelon or reduced echelon form, find its rank or inverse, or solve a system using Gaussian or Gauss–Jordan elimination.",
    category: "Static web app",
    status: "Web project",
    summary: "Step-by-step row reduction with exact fractions.",
    problem: "What happened between the original matrix and the answer?",
    approach:
      "I designed a resizable grid that accepts integers, decimals and fractions. Blank cells count as zero. On a phone, dedicated keys make it easier to enter negative values and fractions, then move to the next cell.",
    challenge:
      "Rounded decimals can make a row operation difficult to check by hand.",
    solution:
      "The solver keeps fractions exact and displays every row operation. A consistency check compares the ranks of the coefficient and augmented matrices to distinguish one solution, infinitely many solutions and no solution.",
    question: "Can a student follow each operation using pencil and paper?",
  },
  {
    slug: "villa-horizon",
    name: "Villa Horizon",
    contribution:
      "I built a walkthrough that ties the camera position to scrolling in either direction.",
    repos: [
      ["Tour implementation", "Villa-Artifact"],
      ["Project overview", "Villa-Website"],
    ],
    overview:
      "This browser-based architectural tour uses a continuous camera path to show how the rooms of a modern villa connect.",
    category: "Virtual walkthrough",
    status: "Web project",
    summary: "A first-person villa tour controlled by scrolling.",
    problem: "How do you give someone a sense of the layout before they visit?",
    approach:
      "The walk starts outside the entrance and moves through the living room, kitchen, bedroom and washroom.",
    challenge:
      "A video sets the pace for every visitor, even when they want to linger in one room.",
    solution:
      "The visitor controls the camera. Scroll down to walk forward or scroll up to retrace the route.",
    question: "Can visitors find their way back to a room they liked?",
  },
  {
    slug: "skyroute",
    name: "SKYROUTE",
    stack: "C++, directed graphs, breadth-first search and binary search trees",
    contribution:
      "I built a route comparison that shows the trade-offs between fare, duration and the number of flights.",
    overview:
      "SkyRoute compares itineraries across a sample network of 26 flights and 10 airports.",
    category: "Travel software",
    cover: "/images/skyroute-search.webp",
    status: "Route optimizer",
    summary: "Compare fares, flight times and connections across 10 airports.",
    problem: "Is saving two hours worth an extra £80?",
    approach:
      "On the Islamabad to London example, the cheapest route costs £360 via Doha. Flying via Istanbul costs £440 and cuts flight time from 11 hours to nine.",
    challenge:
      "The shortest trip, the cheapest fare and the fewest flights can lead to different routes.",
    solution:
      "Dijkstra’s algorithm compares costs and flight times. Breadth-first search finds the fewest flights. A binary search tree sorts the 26-flight directory by fare or duration.",
    question: "Which itinerary fits your budget and schedule?",
    screens: [
      {
        src: "/images/skyroute-directory.webp",
        alt: "Flight directory sorted by fare",
      },
      {
        src: "/images/skyroute-output.webp",
        alt: "C++ console comparing three itineraries from Islamabad to London",
      },
    ],
  },
  {
    slug: "securebank",
    name: "SecureBank",
    overview:
      "An interface demo for reviewing account activity and moving from an overall balance to individual statements.",
    category: "Banking dashboard",
    status: "Interface demo",
    summary: "Account balances and transaction tools in one dashboard.",
    problem: "How much is in each account?",
    approach:
      "The dashboard opens with three totals for accounts, balances and transactions.",
    challenge:
      "A combined balance can hide how funds are split between accounts.",
    solution:
      "Separate cards show savings, current and fixed deposit balances. Each card links to its own statement, with deposit, withdrawal and transfer actions above.",
    question:
      "Can someone go from a total balance to a specific statement in one click?",
  },
  {
    slug: "motionlab",
    name: "MOTIONLAB",
    category: "Creative coding",
    summary: "Creative Frontend and Motion Design",
    problem:
      "Movement can explain a change on screen, but a long transition can get in the way of the next action.",
    approach:
      "Isolate one interaction at a time and vary its timing, easing and distance.",
    challenge:
      "An animation may look right once and feel slow after five repetitions.",
    solution:
      "Compare repeated use, interrupted transitions and a reduced-motion version side by side.",
    question:
      "Which movements still carry useful information on the fifth visit?",
  },
  {
    slug: "suv-music",
    name: "SUV Music",
    category: "Interface design",
    summary: "Android UI Redesign",
    problem:
      "How can someone browse their music without losing track of the song that is playing?",
    approach:
      "Map the path from library to player and back, paying attention to one-handed use.",
    challenge:
      "Artwork, track details and playback controls compete for limited space.",
    solution:
      "Keep playback controls within reach and reserve a consistent place for the current track.",
    question:
      "Can listeners return to their place in the library without interrupting playback?",
  },
];
export const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://127.0.0.1:3000");
