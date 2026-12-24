import clsx from "clsx";

interface TimelineConnectorProps {
  isLast?: boolean;
  className?: string; // sets --dot-top
}

const TimelineConnector = ({ isLast, className }: TimelineConnectorProps) => {
  return (
    <div className={clsx("relative w-5 shrink-0", className)} aria-hidden="true">
      <div className="relative z-10 mt-[var(--dot-top)] h-5 w-5 rounded-full bg-brand" />
      <div
        className={clsx(
          "absolute left-1/2 w-1.5 -translate-x-1/2 bg-brand top-[calc(var(--dot-top)+10px)] transition duration-700 ease-out starting:-translate-y-8 starting:opacity-0 motion-reduce:transition-none",
          isLast ? "bottom-0" : "bottom-[calc(-10px-var(--dot-top))]",
        )}
      />
    </div>
  );
};

export default TimelineConnector;