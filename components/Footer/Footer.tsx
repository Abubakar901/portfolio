import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/LinkButton";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

const Footer = () => {
  return (
    <div className="flex flex-col gap-5">
      <hr className="border-divider" />
      <section
        className="flex justify-between items-center"
        aria-label="Contact"
      >
        <p className="text-impheading text-sm tracking-wider mr-5">
          Have a project in mind?
        </p>

        <LinkButton
          href="mailto:shaikhabubakar789@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="h-[40px] min-h-[40px] w-[152px] min-w-[152px] !p-0"
        >
          Let&apos;s connect <ArrowUpRight aria-hidden="true" size={18} />
        </LinkButton>
      </section>

      <hr className="border-divider" />
      <footer className="flex items-center justify-between mb-6">
        <Link
          className="hidden sm:flex items-center gap-1 text-sm text-subheading invisible"
          href="#home"
        >
          <ArrowDownRight aria-hidden="true" size={18}/> Back to top
        </Link>

        <p className="text-sm text-subheading tracking-wide">
          Designed &amp; built by{" "}<br className="inline-block sm:hidden"/>
          <span className="text-heading tracking-wider">
            Abubakar Shaikh
          </span>
        </p>

        <SocialLinks header={false} />
      </footer>
    </div>
  );
};

export default Footer;
