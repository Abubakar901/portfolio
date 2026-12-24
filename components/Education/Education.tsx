import clsx from "clsx";

import { Card } from "@/components/ui/Card";
import TimelineConnector from "@/components/TimelineConnector/TimelineConnector";

import { educationList } from "@/constant/education";

const Education = () => {
  return (
    <div className="flex flex-col">
      {educationList.map((item, index) => {
        const isLast = index === educationList.length - 1;

        return (
          <div className="flex gap-3 sm:gap-4" key={item.role}>
            <TimelineConnector
              isLast={isLast}
              className="[--dot-top:19px] md:[--dot-top:21px]"
            />
            <div
              className={clsx("min-w-0 flex-1", !isLast && "pb-4 sm:pb-6 md:pb-8")}
            >
              <Card>
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] sm:gap-x-4">
                  <h3 className="text-heading text-md md:text-lg tracking-wide">
                    {item.instituteName}
                  </h3>
                  <h4 className="text-impheading tracking-wider text-sm sm:col-start-1 sm:row-start-2">
                    {item.role}
                  </h4>
                  <p className="text-subheading tracking-wider text-sm sm:col-start-2 sm:row-start-1 sm:self-center">
                    {item.duration}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Education;