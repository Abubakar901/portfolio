import clsx from "clsx";

import { Card } from "@/components/ui/Card";
import TimelineConnector from "@/components/TimelineConnector/TimelineConnector";

import { experienceData } from "@/constant/experience";

const Experience = () => {
  return (
    <div className="flex flex-col pt-[5px] pb-[5px]">
      {experienceData.map((item, index) => {
        const isLast = index === experienceData.length - 1;

        return (
          <div className="flex gap-3 sm:gap-4" key={item.company}>
            <TimelineConnector
              isLast={isLast}
              className="[--dot-top:2px] md:[--dot-top:4px]"
            />
            <div className={clsx("min-w-0 flex-1", !isLast && "pb-6")}>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] sm:gap-x-4">
                <h3 className="text-heading text-md md:text-lg tracking-wide">
                  {item.company}
                </h3>

                {/* one row on mobile, two grid cells from sm up */}
                <div className="flex flex-wrap items-center gap-x-1 sm:contents">
                  <h4 className="text-impheading tracking-wider text-sm sm:col-start-1 sm:row-start-2">
                    {item.designation}
                  </h4>
                  <p className="text-subheading tracking-wider text-sm before:content-['('] after:content-[')'] sm:before:content-none sm:after:content-none sm:col-start-2 sm:row-start-2 sm:text-right">
                    {item.location}
                  </p>
                </div>

                <p className="text-subheading tracking-wider text-sm sm:col-start-2 sm:row-start-1 sm:self-center sm:text-right">
                  {item.timeline}
                </p>
              </div>
              {/* card */}
              <Card className="mt-2">
                <p className="text-description text-sm tracking-wider">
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
