"use client";

import clsx from "clsx";
import { useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { ProjectCard } from "@/components/Projects/Card/Card";
import { projectsList } from "@/constant/projects";


const SWIPE_THRESHOLD = 50;

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"prev" | "next">("next");
  const touchStart = useRef<{ x: number; y: number } | null>(null);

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

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    const { clientX, clientY } = e.touches[0];
    touchStart.current = { x: clientX, y: clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;

    const { clientX, clientY } = e.changedTouches[0];
    const deltaX = clientX - touchStart.current.x;
    const deltaY = clientY - touchStart.current.y;
    touchStart.current = null;

    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX < 0) handleNext();
    else handlePrevious();
  };

  return (
    <div id="projects">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-heading tracking-wide text-lg">Projects</h2>
      </div>

      {/* Carousel */}
      <div
        className="mt-3 sm:mt-5 w-full overflow-hidden touch-pan-y touch-pinch-zoom"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => (touchStart.current = null)}
      >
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