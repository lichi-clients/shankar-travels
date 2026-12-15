import {
  Compass,
  Mountain,
  Plane,
  Route,
  Sparkles,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/types/travel";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "mountain":
      return <Mountain className={className} aria-hidden="true" />;
    case "route":
      return <Route className={className} aria-hidden="true" />;
    case "plane":
      return <Plane className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
  }
}
