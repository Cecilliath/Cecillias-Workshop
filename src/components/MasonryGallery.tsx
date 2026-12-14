import React, { useEffect, useMemo, useState } from "react";
import type { ProjectItem } from "../data/projectsData";
import { ProjectCard } from "./ProjectCard";
import { ScrollReveal } from "./ScrollReveal";

interface Props {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const parseAspectRatio = (ratio?: string): number => {
  if (!ratio) return 4 / 3;
  const parts = ratio.split("/").map(Number);
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return parts[0] / parts[1];
  }
  return 4 / 3;
};

const getColumnCount = (width: number): number => {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
};

export const MasonryGallery: React.FC<Props> = ({ projects, onSelectProject }) => {
  const [columnCount, setColumnCount] = useState<number>(() =>
    typeof window !== "undefined" ? getColumnCount(window.innerWidth) : 3
  );

  useEffect(() => {
    const onResize = () => {
      const next = getColumnCount(window.innerWidth);
      setColumnCount((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // True shortest-column masonry: preserves exact priority sequence top-to-bottom
  // while placing every card directly underneath the shortest column with zero empty gaps.
  const columns = useMemo(() => {
    const cols: { project: ProjectItem; index: number }[][] = Array.from(
      { length: columnCount },
      () => []
    );
    const heights = new Array<number>(columnCount).fill(0);

    projects.forEach((project, index) => {
      let shortestCol = 0;
      for (let c = 1; c < columnCount; c++) {
        if (heights[c] < heights[shortestCol]) {
          shortestCol = c;
        }
      }

      const ratio = parseAspectRatio(project.aspectRatio);
      const metadataHeightEstimate = 0.22;
      cols[shortestCol].push({ project, index });
      heights[shortestCol] += 1 / ratio + metadataHeightEstimate;
    });

    return cols;
  }, [projects, columnCount]);

  return (
    <div className="flex items-start gap-4 sm:gap-5 lg:gap-6 w-full">
      {columns.map((colItems, colIdx) => (
        <div key={colIdx} className="flex-1 min-w-0 flex flex-col gap-5 sm:gap-6">
          {colItems.map(({ project, index }) => (
            <ScrollReveal key={project.id} delay={Math.min(index * 0.025, 0.2)}>
              <ProjectCard
                project={project}
                onSelectProject={onSelectProject}
                layoutVariant="normal"
              />
            </ScrollReveal>
          ))}
        </div>
      ))}
    </div>
  );
};

