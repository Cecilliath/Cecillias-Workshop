import React from "react";
import type { ProjectItem } from "../data/projectsData";
import { FeaturedMotionCV } from "./FeaturedMotionCV";
import { ProjectCard } from "./ProjectCard";
import { ScrollReveal } from "./ScrollReveal";

interface Props {
  motionProjects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const MOTION_CV_ID = "1ztLLmKSNEMbyUXDvbPt547zSwMCv4GpB";

export const FeaturedPortfolioPresentation: React.FC<Props> = ({
  motionProjects,
  onSelectProject,
}) => {
  const motionCvProject = motionProjects.find((p) => p.id === MOTION_CV_ID);
  const otherMotionProjects = motionProjects.filter((p) => p.id !== MOTION_CV_ID);

  return (
    <div className="w-full">
      {/* Flat, continuous two-page Canva vertical portfolio design (Page 1 + cleanly cropped Page 2) */}
      <div className="w-full overflow-hidden">
        <img
          src="/featured/vertical-portfolio.png"
          alt="Cecillia Tan Handoko — Featured Vertical Portfolio Presentation"
          className="w-full h-auto block select-none"
        />
      </div>

      {/* Separate Motion Graphics & Video section placed immediately after Digital Comic */}
      {motionProjects.length > 0 && (
        <div className="mt-14 md:mt-20 pt-10 md:pt-14 border-t border-beige/60">
          <div className="mb-8 md:mb-10">
            <p className="section-label mb-2">Motion Graphics &amp; Video</p>
            <h3 className="font-display text-3xl md:text-4xl font-medium text-charcoal">
              Motion Video Projects
            </h3>
            <div className="section-divider" />
          </div>

          {motionCvProject && (
            <FeaturedMotionCV
              project={motionCvProject}
              onSelectProject={onSelectProject}
            />
          )}

          {otherMotionProjects.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-start">
              {otherMotionProjects.map((project, i) => (
                <div key={project.id} className="col-span-1 w-full">
                  <ScrollReveal delay={i * 0.04}>
                    <ProjectCard
                      project={project}
                      onSelectProject={onSelectProject}
                      layoutVariant="normal"
                    />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
