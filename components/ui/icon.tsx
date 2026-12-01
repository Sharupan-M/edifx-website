import {
  ArrowUpRight,
  Building2,
  SquarePlay,
  Mic,
  Clapperboard,
  Box,
  Sparkles,
  Upload,
  Scissors,
  MessageSquare,
  Send,
  Play,
  Mail,
  Phone,
  MapPin,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Film,
  Camera,
} from "lucide-react";
const icons = {
  arrow: ArrowUpRight,
  building: Building2,
  youtube: SquarePlay,
  talk: Mic,
  event: Clapperboard,
  product: Box,
  ai: Sparkles,
  upload: Upload,
  edit: Scissors,
  review: MessageSquare,
  delivery: Send,
  play: Play,
  mail: Mail,
  phone: Phone,
  location: MapPin,
  check: Check,
  left: ChevronLeft,
  right: ChevronRight,
  menu: Menu,
  close: X,
  film: Film,
  camera: Camera,
};
export function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const Component = icons[name as keyof typeof icons] || Film;
  return (
    <Component
      className={className}
      size={20}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}
