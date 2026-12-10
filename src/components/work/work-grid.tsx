"use client";

import { useState } from "react";
import { categories, type Category, type Project } from "@/data/projects";
import { WorkCard } from "./work-card";
import { WorkFilters } from "./work-filters";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<Category>(categories[0]);
  const visible = category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <div>
      <WorkFilters value={category} onChange={setCategory} />
      <ol className="mt-8 grid gap-4 lg:grid-cols-12">
        {visible.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} total={visible.length} />
        ))}
      </ol>
    </div>
  );
}
