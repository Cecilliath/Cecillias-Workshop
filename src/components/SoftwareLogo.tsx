import React from "react";
import { getSoftwareLogoMeta } from "../data/softwareLogos";

interface Props {
  name: string;
  className?: string;
}

export const SoftwareLogo: React.FC<Props> = ({ name, className = "w-4 h-4" }) => {
  const meta = getSoftwareLogoMeta(name);
  if (!meta) return null;

  return (
    <img
      src={meta.src}
      alt={`${meta.alt} logo`}
      className={`${className} ${meta.rounded ?? "rounded-[4px]"} object-contain shrink-0 inline-block`}
      loading="lazy"
    />
  );
};
