import Image from "next/image";
import { CodeXml, ExternalLink } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
}: ProjectCardProps) => {
  return (
    <Card className="flex flex-col sm:flex-row gap-4 !p-4 !transition-none">
      {/* Project Image */}
      <div className="relative w-full sm:w-1/2 aspect-video sm:aspect-auto sm:min-h-full">
        <Image
          src={image}
          fill
          alt={`${title} project screenshot`}
          className="object-cover md:object-contain rounded-md"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>

      {/* Project Details */}
      <div className="w-full sm:w-1/2">
        <h3 className="text-heading text-lg tracking-wide">{title}</h3>

        <p className="text-description tracking-wider text-[14px] sm:text-sm mt-0 sm:mt-1 mb-2 sm:mb-4">
          {description}
        </p>

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {technologies.map((skill) => (
            <div
              className="bg-tag-bg border border-line px-2 py-1 rounded-md"
              key={skill}
            >
              <p className="text-tag-text text-sm tracking-wider">
                {skill}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-4 my-2">
          {githubUrl && (
            <LinkButton
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <CodeXml size={17} aria-hidden="true" />
              GitHub
            </LinkButton>
          )}

          {liveUrl && (
            <LinkButton
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <ExternalLink size={17} aria-hidden="true" />
              Live Demo
            </LinkButton>
          )}
        </div>
      </div>
    </Card>
  );
};