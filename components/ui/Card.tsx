import clsx from "clsx";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={clsx(
        "bg-brand/10 border border-brand rounded-lg p-4 transition duration-700 ease-out starting:-translate-y-8 starting:opacity-0 motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
};