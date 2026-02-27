"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { LogOut, Menu } from "lucide-react";

type HeaderProps = {
  onMenuClick?: () => void;
};

export function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOut() {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.refresh();
      router.push("/login");
    } catch {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-border/80 bg-card/50 px-3 backdrop-blur-sm sm:px-4">
      <div className="flex items-center gap-2">
        {onMenuClick && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="min-h-[44px] min-w-[44px] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <Button
          variant="ghost"
          onClick={signOut}
          disabled={isSigningOut}
          aria-label="Sign out"
          title="Sign out"
          className="group min-h-[44px] gap-0 overflow-hidden px-2 text-muted-foreground hover:text-foreground sm:px-3"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,margin] duration-200 group-hover:ml-2 group-hover:max-w-[80px] group-hover:opacity-100">
            Sign out
          </span>
        </Button>
      </div>
    </header>
  );
}
