"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { deleteDailyLogAction } from "./actions";
import type { DailyLog } from "@/types/database";

export function LogsList({ logs }: { logs: DailyLog[] }) {
  const router = useRouter();

  async function handleDelete(id: string, date: string) {
    if (!confirm(`Delete log for ${date}?`)) return;
    await deleteDailyLogAction(id);
    router.refresh();
  }

  if (!logs.length) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No logs yet. Use the form above to log your first day.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {logs.map((log) => (
        <li
          key={log.id}
          className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0"
        >
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-medium">
              {new Date(log.log_date).toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="text-sm text-muted-foreground">
              {Number(log.hours_studied)} hrs · {log.problems_solved} problems
            </span>
            {log.notes && (
              <span className="text-sm text-muted-foreground">· {log.notes}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/dashboard/logs/${log.log_date}/edit`} aria-label="Edit log">
                <Pencil className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(log.id, log.log_date)}
              aria-label="Delete log"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
