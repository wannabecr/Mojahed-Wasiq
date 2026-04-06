import { cn } from "@/lib/utils";
import { ItemPriority, ItemStatus } from "@/models/Item";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantMap: Record<BadgeVariant, string> = {
  default: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  danger: "bg-red-500/15 text-red-400 border-red-500/20",
  info: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  neutral: "bg-zinc-700/50 text-zinc-400 border-zinc-700",
};

const dotMap: Record<BadgeVariant, string> = {
  default: "bg-indigo-400",
  success: "bg-emerald-400",
  warning: "bg-amber-400",
  danger: "bg-red-400",
  info: "bg-sky-400",
  neutral: "bg-zinc-400",
};

export function Badge({ children, variant = "default", className, dot = false }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border",
        variantMap[variant],
        className
      )}
    >
      {dot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", dotMap[variant])} />
      )}
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: ItemStatus }) {
  const config: Record<ItemStatus, { label: string; variant: BadgeVariant }> = {
    todo: { label: "To Do", variant: "neutral" },
    in_progress: { label: "In Progress", variant: "info" },
    done: { label: "Done", variant: "success" },
    archived: { label: "Archived", variant: "warning" },
  };
  const { label, variant } = config[status];
  return <Badge variant={variant} dot>{label}</Badge>;
}

export function PriorityBadge({ priority }: { priority: ItemPriority }) {
  const config: Record<ItemPriority, { label: string; variant: BadgeVariant }> = {
    low: { label: "Low", variant: "neutral" },
    medium: { label: "Medium", variant: "info" },
    high: { label: "High", variant: "warning" },
    urgent: { label: "Urgent", variant: "danger" },
  };
  const { label, variant } = config[priority];
  return <Badge variant={variant}>{label}</Badge>;
}

export default Badge;
