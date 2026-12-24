
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/LinkButton";
import { ProjectCard } from "@/components/Projects/Card/Card";
import { projectsList } from "@/constant/projects";

import clsx from "clsx";

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"prev" | "next">("next");

  if (!projectsList.length) return null;

  const handleSlide = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;

    setDirection(nextIndex > activeIndex ? "next" : "prev");
    setActiveIndex(nextIndex);
  };

  const handlePrevious = () => {
    const nextIndex =
      activeIndex === 0 ? projectsList.length - 1 : activeIndex - 1;

    setDirection("prev");
    setActiveIndex(nextIndex);
  };

  const handleNext = () => {
    const nextIndex =
      activeIndex === projectsList.length - 1 ? 0 : activeIndex + 1;

    setDirection("next");
    setActiveIndex(nextIndex);
  };

  return (
    <div id="projects">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-heading tracking-wide text-lg">Projects</h2>

        {/* <LinkButton href="/projects" target="_blank">
          View all projects
          <ArrowUpRight size={18} aria-hidden="true" />
        </LinkButton> */}
      </div>

      {/* Carousel */}
      <div className="mt-3 sm:mt-5 w-full overflow-hidden">
        <div
          key={activeIndex}
          className={clsx(
            "carousel-enter",
            direction === "next"
              ? "carousel-enter-next"
              : "carousel-enter-prev"
          )}
        >
          <ProjectCard {...projectsList[activeIndex]} />
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          type="button"
          onClick={handlePrevious}
          aria-label="Previous project"
          className="border border-line bg-card-bg rounded-md p-2 cursor-pointer hover:bg-tab-bg hover:border-brand transition-colors"
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>

        {/* Indicators */}
        <div className="flex justify-center items-center gap-2">
          {projectsList.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => handleSlide(index)}
              aria-label={`Go to project ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={clsx(
                "h-2 rounded-full transition-all duration-300",
                activeIndex === index
                  ? "w-6 bg-brand"
                  : "w-2 bg-divider hover:bg-line"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next project"
          className="border border-line bg-card-bg rounded-md p-2 cursor-pointer hover:bg-tab-bg hover:border-brand transition-colors"
        >
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default Projects;
