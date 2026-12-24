import Avatar from "@/components/Introduction/Avatar/Avatar";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

const Introduction = () => {
  return (
    <section className="" id="home">
      <div className="flex items-center gap-4">
        <Avatar />
        <div>
          <h1 className="text-2xl font-bold tracking-normal text-heading">
            Abubakar Shaikh
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="h-3 w-3 bg-success inline-block rounded-full" />{" "}
            <p className="text-sm tracking-wide text-subheading">
              Available for work
            </p>
          </div>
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
