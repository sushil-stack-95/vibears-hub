import React from "react";
import { Feather, Sun, BookOpen, Activity } from "lucide-react";
import type { PlatformId } from "@/lib/site-data";

interface PlatformIconProps {
  id: PlatformId;
  className?: string;
}

export function PlatformIcon({ id, className = "w-6 h-6" }: PlatformIconProps) {
  switch (id) {
    case "shayari":
      return <Feather className={className} strokeWidth={1.9} />;
    case "divyagranth":
      return <Sun className={className} strokeWidth={1.9} />;
    case "balkadam":
      return <BookOpen className={className} strokeWidth={1.9} />;
    case "homepulse":
      return <Activity className={className} strokeWidth={1.9} />;
  }
}
