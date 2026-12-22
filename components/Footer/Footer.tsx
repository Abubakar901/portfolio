import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/ui/LinkButton";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

const Footer = () => {
  return (
    <div className="flex flex-col gap-5">
      <hr className="border-[#272f49]" />
      <section
        className="flex justify-between items-center"
        aria-label="Contact"
      >
        <p className="text-[#c7c5ff] text-sm tracking-wider">
          Have a project in mind?
        </p>

        <LinkButton
          href="mailto:shaikhabubakar789@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Let&apos;s connect <ArrowUpRight aria-hidden="true" size={18} />
        </LinkButton>
      </section>

      <hr className="border-[#272f49]" />
      <footer className="flex items-center justify-between mb-6">
        <Link
          className="flex items-center gap-1 text-sm text-heading/50 invisible"
          href="#home"
        >
          <ArrowDownRight aria-hidden="true" size={18}/> Back to top
        </Link>

        <p className="text-sm text-heading/70 tracking-wide">
          Designed &amp; built by{" "}
          <span className="text-heading font-medium tracking-wider">
            Abubakar Shaikh
          </span>
        </p>

        <SocialLinks header={false} />
      </footer>
    </div>
  );
};

export default Footer;
