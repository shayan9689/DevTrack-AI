"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  Briefcase,
  BookOpen,
  Lightbulb,
  Globe,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/browse", label: "Browse", icon: Globe },
  { href: "/dashboard/skills", label: "Skills", icon: Sparkles },
  { href: "/dashboard/applications", label: "Applications", icon: Briefcase },
  { href: "/dashboard/logs", label: "Daily Logs", icon: BookOpen },
  { href: "/dashboard/insights", label: "AI Insights", icon: Lightbulb },
];

type SidebarProps = {
  onNavigate?: () => void;
};

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 flex-col border-r border-border/80 bg-card shadow-sm md:w-56">
      <div className="flex h-14 items-center border-b border-border/80 px-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <Image
            src="/logo.png"
            alt="DevTrack AI"
            width={36}
            height={36}
            className="rounded-lg object-contain"
            priority
          />
          <span className="truncate">DevTrack AI</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-0.5 p-3">
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-primary/90 to-violet-500/90 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
