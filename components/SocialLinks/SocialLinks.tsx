import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { ArrowDownToLine } from "lucide-react";

import { LinkButton } from "@/components/ui/LinkButton";

interface SocialLinksProps {
  header?: boolean;
}

const SocialLinks = ({ header = true }: SocialLinksProps) => {
  const linkClass = clsx(
    "p-1 rounded-md flex items-center justify-center",
    header ? "border border-line bg-button hover:bg-button-hover min-w-9 min-h-9" : "border border-subheading min-w-7 min-h-7",
  );

  return (
    <div
      className={clsx("flex items-center gap-2", !header && "justify-between ")}
    >
      <Link
        href="https://github.com/Abubakar901"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className={linkClass}
      >
        <Image src="/Github.svg" alt="" width={20} height={20} />
      </Link>

      <Link
        href="https://www.linkedin.com/in/shaikhabubakarmansoor/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className={linkClass}
      >
        <Image src="/Linkedin.svg" alt="" width={20} height={20} />
      </Link>
      {header && (
        <LinkButton
          href="/Abubakar-Shaikh-Resume.pdf"
          download="Abubakar-Shaikh-Resume.pdf"
        >
          {" "}
          Resume <ArrowDownToLine aria-hidden="true" size={18}/>
        </LinkButton>
      )}
    </div>
  );
};

export default SocialLinks;
