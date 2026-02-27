"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProjectStatus } from "@/types/database";

type Props = {
  currentStatus?: ProjectStatus;
};

export function ProjectStatusFilter({ currentStatus }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function onValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("status");
    } else {
      params.set("status", value);
    }
    router.push(`/dashboard/projects?${params.toString()}`);
  }

  return (
    <Select
      value={currentStatus ?? "all"}
      onValueChange={onValueChange}
    >
      <SelectTrigger className="w-[140px]">
        <SelectValue placeholder="Filter by status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All statuses</SelectItem>
        <SelectItem value="Building">Building</SelectItem>
        <SelectItem value="Completed">Completed</SelectItem>
        <SelectItem value="Paused">Paused</SelectItem>
      </SelectContent>
    </Select>
  );
}
