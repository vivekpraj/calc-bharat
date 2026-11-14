"use client";

interface AdSlotProps {
  slot: string;
  format?: "rectangle" | "leaderboard" | "mobile";
  className?: string;
}

export default function AdSlot({ slot: _slot, format = "rectangle", className = "" }: AdSlotProps) {  // eslint-disable-line @typescript-eslint/no-unused-vars
  const dimensions: Record<string, string> = {
    rectangle: "w-[300px] h-[600px]",
    leaderboard: "w-[728px] h-[90px]",
    mobile: "w-[320px] h-[100px]",
  };

  // Invisible placeholder — reserves layout space to prevent CLS when AdSense loads
  return <div aria-hidden="true" className={`${dimensions[format]} ${className}`} />;
}
