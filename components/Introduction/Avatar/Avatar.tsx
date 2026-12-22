"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";

const Avatar = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="h-18 w-18 rounded-full border border-brand overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={isHovered ? "/mini-me.gif" : "/mini-me.png"}
        alt=""
        width={72}
        height={72}
        unoptimized
        className={clsx("h-full w-full object-contain", !isHovered && "translate-y-2.0")}
      />
    </div>
  );
};

export default Avatar;