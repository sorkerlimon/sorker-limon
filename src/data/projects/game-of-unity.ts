import type { Project } from "./types";

export const gameOfUnity: Project = {
  slug: "game-of-unity",
  title: "Game of Unity",
  summary:
    "Platform engineer for an online gaming platform with multiplayer competitions and gaming services.",
  year: "Featured",
  role: "Platform engineer",
  category: "Gaming Platform",
  stack: ["Cloud Infrastructure", "Backend Systems", "Web Technologies"],
  highlight: "Cloud infrastructure and backend systems for multiplayer competition services.",
  problem:
    "Online gaming platforms need backend services and cloud infrastructure that can support competitions and live sessions.",
  approach: [
    "Support multiplayer competitions with backend systems built for concurrent play.",
    "Place those services on cloud infrastructure suited to web delivery.",
    "Keep gaming services operable as production systems rather than event demos.",
    "Focus engineering effort on reliability for competition and session flows.",
  ],
  architecture: ["Players", "Web clients", "Backend services", "Competition systems", "Cloud infrastructure"],
  results: [
    { value: "Backend", label: "Services for competitions and play" },
    { value: "Cloud", label: "Infrastructure supporting live sessions" },
    { value: "Web", label: "Client-facing delivery layer" },
  ],
  learned:
    "Gaming platforms expose weak infrastructure quickly. Session reliability is the product.",
  links: [],
  cover: "gaming",
  featured: true,
};
