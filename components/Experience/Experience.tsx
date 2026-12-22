import { Card } from "@/components/ui/Card";
import TimelineConnector from "@/components/TimelineConnector/TimelineConnector";

import { experienceData } from "@/constant/experience";

const Experience = () => {
  return (
    <div className="flex flex-col gap-6 pt-[5px] pb-[5px]">
      {experienceData.map((item, index) => {
        const isLast = index === experienceData.length - 1;

        return (
          <div className="flex gap-4" key={item.company}>
            <TimelineConnector
              lineClass={isLast ? "!h-[113px]" : "!h-[142px]"}
            />
            <div className="w-full">
              <div className="flex justify-between items-center">
                <h3 className="text-heading/70 text-lg tracking-wide font-medium">
                  {item.company}
                </h3>
                <p className="text-heading/70 tracking-wider text-sm">
                  {item.timeline}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <h4 className="text-subheading tracking-wider text-sm">
                  {item.designation}
                </h4>
                <p className="text-subheading tracking-wider text-sm">
                  {item.location}
                </p>
              </div>
              {/* card */}
              <Card className="mt-2">
                <p className="text-subheading text-sm tracking-wider mb-2">
                  {item.description}
                </p>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Experience;
