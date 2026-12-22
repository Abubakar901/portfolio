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
    <Card className="flex gap-4 !p-0 md:!p-4 !transition-none">
      <Image
        src={image}
        height={65}
        width={100}
        alt={`${title} project screenshot`}
        className="w-1/2 min-h-full"
      />
      <div className="p-4 md:p-0 w-1/2">
        <h3 className="text-heading/70 text-lg tracking-wide">{title}</h3>
        <p className="text-subheading tracking-wider text-sm mt-1 mb-2">
          {description}
        </p>
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {technologies.map((skill) => {
            return (
              <div
                className="bg-[#4EC2DB]/20 border border-[#4EC2DB]/70 px-2 py-1 rounded-md"
                key={skill}
              >
                <p className="text-[#4EC2DB] text-sm tracking-wider font-medium">
                  {skill}
                </p>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 my-2">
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
