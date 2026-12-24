import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type LinkButtonProps = ComponentProps<typeof Link>;

export const LinkButton = ({
  children,
  className,
  ...props
}: LinkButtonProps) => {
  return (
    <Link
      className={cn(
        "flex items-center justify-center gap-2 text-[14px] sm:text-sm bg-button text-white hover:bg-button-hover rounded-md px-4 py-2 tracking-wide",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
};
