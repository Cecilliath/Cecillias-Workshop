export interface SoftwareLogoMeta {
  src: string;
  alt: string;
  rounded?: string;
}

const SOFTWARE_LOGO_MAP: Record<string, SoftwareLogoMeta> = {
  illustrator: { src: "/tools/illustrator.svg", alt: "Adobe Illustrator", rounded: "rounded-[4px]" },
  "adobe illustrator": { src: "/tools/illustrator.svg", alt: "Adobe Illustrator", rounded: "rounded-[4px]" },
  photoshop: { src: "/tools/photoshop.svg", alt: "Adobe Photoshop", rounded: "rounded-[4px]" },
  "adobe photoshop": { src: "/tools/photoshop.svg", alt: "Adobe Photoshop", rounded: "rounded-[4px]" },
  "after effects": { src: "/tools/after-effects.svg", alt: "Adobe After Effects", rounded: "rounded-[4px]" },
  "adobe after effects": { src: "/tools/after-effects.svg", alt: "Adobe After Effects", rounded: "rounded-[4px]" },
  indesign: { src: "/tools/indesign.svg", alt: "Adobe InDesign", rounded: "rounded-[4px]" },
  "adobe indesign": { src: "/tools/indesign.svg", alt: "Adobe InDesign", rounded: "rounded-[4px]" },
  figma: { src: "/tools/figma.svg", alt: "Figma", rounded: "rounded-none" },
  canva: { src: "/tools/canva-app.png", alt: "Canva", rounded: "rounded-[5px]" },
  capcut: { src: "/tools/capcut.svg", alt: "CapCut", rounded: "rounded-[5px]" },
  procreate: { src: "/tools/procreate.png", alt: "Procreate", rounded: "rounded-[5px]" },
};

export const getSoftwareLogoMeta = (name: string): SoftwareLogoMeta | null =>
  SOFTWARE_LOGO_MAP[name.trim().toLowerCase()] ?? null;

