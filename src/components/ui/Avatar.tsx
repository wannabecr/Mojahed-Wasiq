"use client";

import { getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: { outer: "h-7 w-7", text: "text-xs" },
  md: { outer: "h-9 w-9", text: "text-sm" },
  lg: { outer: "h-12 w-12", text: "text-base" },
  xl: { outer: "h-20 w-20", text: "text-2xl" },
};

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-cyan-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-pink-500 to-rose-600",
];

function getGradient(name: string): string {
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

export default function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const { outer, text } = sizeMap[size];

  if (src) {
    return (
      <div className={cn("relative rounded-full overflow-hidden flex-shrink-0", outer, className)}>
        <Image src={src} alt={name} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-white",
        `bg-gradient-to-br ${getGradient(name)}`,
        outer,
        text,
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
