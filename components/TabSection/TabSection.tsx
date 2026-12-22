import { Tabs } from "@/components/ui/Tabs";
import Education from "@/components/Education/Education";
import Experience from "@/components/Experience/Experience";

const TabSection = () => {
  return (
    <Tabs
      defaultActiveTab="experience"
      id="experience"
      tabs={[
        {
          id: "experience",
          label: "Experience",
          content: <Experience />,
        },
        {
          id: "education",
          label: "Education",
          content: <Education />,
        },
      ]}
    />
  );
};

export default TabSection;
