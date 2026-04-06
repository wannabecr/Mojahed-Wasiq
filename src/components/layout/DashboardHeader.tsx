"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
}

const pageTitles: Record<string, { title: string; description: string }> = {
  "/dashboard": { title: "Dashboard", description: "Welcome back! Here's what's happening." },
  "/projects": { title: "Projects", description: "Manage and track all your work." },
  "/settings": { title: "Settings", description: "Manage your account preferences." },
};

export default function DashboardHeader({ user }: DashboardHeaderProps) {
  const pathname = usePathname();

  const currentPage = Object.entries(pageTitles).find(([key]) =>
    pathname === key || pathname.startsWith(key + "/")
  );
  const { title, description } = currentPage?.[1] ?? {
    title: "Flowspace",
    description: "",
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl px-6">
      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-white leading-none">{title}</h1>
        {description && (
          <p className="text-xs text-zinc-500 mt-0.5 hidden sm:block">{description}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button
          className={cn(
            "hidden sm:flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900",
            "px-3 h-9 text-sm text-zinc-500 hover:border-zinc-700 hover:text-zinc-300 transition-all w-48"
          )}
        >
          <Search className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Search...</span>
          <kbd className="ml-auto text-xs bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600">⌘K</kbd>
        </button>

        {/* Notifications */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500" />
        </button>

        {/* Avatar */}
        <Avatar name={user.name} src={user.image} size="sm" />
      </div>
    </header>
  );
}
