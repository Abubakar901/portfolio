import { MapPin } from "lucide-react";

import Avatar from "@/components/Introduction/Avatar/Avatar";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

const Introduction = () => {
  return (
    <section className="" id="home">
      <div className="flex items-center gap-2 sm:gap-4">
        <Avatar />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-bold text-white">Abubakar Shaikh</h1>

          <p className="flex items-center gap-1.5 text-gray-400">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Mumbai, India
            <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
              <span className="h-2 w-2 rounded-full bg-success" />
              Available for work
            </span>
          </p>
        </div>
      </div>
      <p className="text-sm sm:text-md mt-4 tracking-wide text-description mb-2">
        Full Stack Developer with 3.5 years of experience, specializing in
        frontend development. I enjoy building clean interfaces and crafting
        engaging user experiences with attention to detail.
      </p>
      <SocialLinks />
    </section>
  );
};

export default Introduction;
