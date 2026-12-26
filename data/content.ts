export const person = {
  name: "Shahid Mehmood",
  linkedin: "https://www.linkedin.com/in/shahid-mehmood-profile/",
  email: "",
  github: "https://github.com/shahidmehmood17",
  resume: "",
  education: "Computer Science Student",
  experience: "",
  portrait: "/images/shahid-about.webp",
};
export const sections = [
  "Home",
  "About",
  "Work",
  "Book",
  "Skills",
  "Contact",
  "Projects",
  "Journey",
];
export const book = {
  title: "Fictional Life",
  subtitle: "Through the Eye of an Overthinker",
  tagline: "Some truths are not meant to be lived.",
  status: "Currently writing",
  synopsis:
    "What happens when a moment ends, but the mind keeps rewriting it? Fictional Life follows the distance between what people do and what they imagine they might have done. Drawing on everyday experiences, the story explores how memory, doubt and self-reflection shape the way we understand one another.",
};
export const skills = [
  [
    "Programming",
    "Studying",
    "Breaking a problem into smaller decisions and testing the logic behind each one.",
  ],
  [
    "Software development",
    "Learning",
    "How to structure a growing application so the next change is easier to make.",
  ],
  [
    "Frontend development",
    "Creative practice",
    "Building responsive experiences that feel comfortable on a phone and a wide screen.",
  ],
  [
    "Creative coding",
    "Exploring",
    "Turning equations into shapes that respond to movement.",
  ],
  [
    "UI/UX design",
    "Exploring",
    "Following the steps between a person’s question and the answer on the screen.",
  ],
  [
    "Motion design",
    "Exploring",
    "Using timing to show how one state leads into the next.",
  ],
  [
    "Visual design",
    "Creative practice",
    "Working with type, scale and contrast to guide the eye.",
  ],
  [
    "Development tools",
    "Learning",
    "Exploring ways to track changes, debug interactions and test layouts.",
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
    problem: "3D Golden Porsche Web Artifact",
    overview:
      "Developed a dynamic, scroll-driven landing page showcasing a Porsche 911 GT3 RS through in-browser 3D rendering. The project demonstrates advanced frontend techniques and interactive design principles.",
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
      "The opening shot looks down over the hood. As you scroll, JavaScript draws successive WebP frames on a canvas, moving the camera around the car.",
    challenge:
      "A fixed image shows the silhouette but leaves the viewer at one angle.",
    solution:
      "Scrolling controls the 3D presentation. Visitors can slow down to study a detail or move on to the specifications.",
    question: "Which angle best reveals the shape of the car?",
  },
  {
    slug: "matrix-solver",
    name: "Matrix Solver",
    repos: [["Source code", "Matrix-solver"]],
    live: "https://shahidmehmood17.github.io/Matrix-solver/",
    stack: "HTML, CSS and JavaScript",
    overview:
      "Six methods let students explore the same matrix. They can find its rank, reduce it to echelon form or follow the row operations needed to compute an inverse.",
    category: "Static web app",
    status: "Web project",
    summary: "Step-by-step row reduction with exact fractions.",
    problem: "What happened between the original matrix and the answer?",
    approach:
      "Start with a preset or enter a matrix cell by cell. Empty cells count as zero.",
    challenge:
      "Rounded decimals can make a row operation difficult to check by hand.",
    solution:
      "Keep fractions exact and show each step. The examples include systems with no solution and infinitely many solutions.",
    question: "Can a student follow each operation using pencil and paper?",
  },
  {
    slug: "villa-horizon",
    name: "Villa Horizon",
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
