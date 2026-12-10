import type { Project } from "./types";

export const banglaStories: Project = {
  slug: "bangla-stories-audiobooks",
  title: "Bangla Stories & Voice Creation",
  summary:
    "Short Bangla stories and audiobooks I write, record, and cut myself for YouTube and TikTok.",
  year: "2026",
  role: "Creator",
  category: "Creator",
  stack: ["Bangla", "Voice", "Edit", "YouTube", "TikTok"],
  metric: "Own",
  metricLabel: "voice, script, and cut",
  problem:
    "The Bangla stories I wanted to hear were not the ones being cut for a phone. I wanted the writing, the voice, and the edit in one pair of hands.",
  approach: [
    "Write the story short enough to be heard once, in language I would actually say.",
    "Record in a quiet room, in my own voice, and keep the takes that sound like a person.",
    "Cut for a vertical screen without cropping the sentence. The line leads. The picture follows.",
    "Publish the same piece as a short, and as a longer listen when the story earns it.",
  ],
  architecture: ["Script", "Voice", "Edit", "Captions", "Short", "Longer listen"],
  results: [
    { value: "1", label: "Studio for script, voice, and cut" },
    { value: "Line", label: "Shorts cut for the sentence" },
    { value: "Audio", label: "The same story can live as a listen" },
  ],
  learned:
    "A short is still a story. If the last line does not land, the edit was the wrong place to hurry.",
  links: [
    { label: "YouTube", href: "#links" },
    { label: "TikTok", href: "#links" },
  ],
  cover: "voice",
};
