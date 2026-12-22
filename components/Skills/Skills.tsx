import Image from "next/image";

import { skills } from "@/constant/skills";

const Skills = () => {
  return (
    <div id="skills">
      <h2 className="text-heading/70 tracking-wide text-lg mb-4">Technologies</h2>
      <div className="grid grid-cols-5 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center gap-2 rounded-lg border border-brand bg-brand/10 p-4"
          >
            <Image src={skill.icon} alt={skill.name} width={25} height={25} />

            <p className="text-center text-sm font-medium text-slate-200">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
