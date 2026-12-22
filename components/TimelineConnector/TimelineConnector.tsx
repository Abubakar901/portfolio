import clsx from "clsx";

interface TimelineConnectorProps {
  dotClass?: string;
  lineClass?: string;
}

const TimelineConnector = ({ dotClass, lineClass }: TimelineConnectorProps) => {
  return (
    <div className="relative w-5">
      <div className={clsx("w-5 h-5 bg-brand/50 rounded-full mt-1", dotClass)} />
      <div
        className={clsx(
          "h-full w-1.5 bg-brand/50 absolute left-1/2 -translate-x-1/2 transition duration-700 ease-out starting:-translate-y-8 starting:opacity-0 motion-reduce:transition-none",
          lineClass
        )}
      />
    </div>
  );
};

export default TimelineConnector;