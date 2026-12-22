
import { Card } from "@/components/ui/Card";
import TimelineConnector from "@/components/TimelineConnector/TimelineConnector";

import { educationList } from "@/constant/education";

const Education = () => {
  return (
    <div className="flex flex-col gap-8">
      {educationList.map((item, index) => {
        const isLast = index === educationList.length - 1;
        return (
          <div className="flex gap-4" key={item.role}>
            <TimelineConnector
              dotClass={isLast ? "mt-[20px]" : "!mt-5"}
              lineClass={isLast ? "!h-[43px]" : "!h-[94px]"}
            />
            <div className="w-full">
              <Card>
                <div className="flex justify-between items-center">
                  <h3 className="text-heading text-lg tracking-wide font-medium">
                    {item.instituteName}
                  </h3>
                  <p className="text-heading/70 tracking-wider text-sm">
                    {item.duration}
                  </p>
                </div>
                <h4 className="text-subheading tracking-wider text-sm">
                  {item.role}
                </h4>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Education;
