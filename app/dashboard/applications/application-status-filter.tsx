"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ApplicationStatus } from "@/types/database";

type Props = {
  currentStatus?: ApplicationStatus;
};

export function ApplicationStatusFilter({ currentStatus }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function onValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("status");
    } else {
      params.set("status", value);
    }
    router.push(`/dashboard/applications?${params.toString()}`);
  }

  return (
    <Select value={currentStatus ?? "all"} onValueChange={onValueChange}>
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder="Filter by status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All statuses</SelectItem>
        <SelectItem value="Applied">Applied</SelectItem>
        <SelectItem value="Interview">Interview</SelectItem>
        <SelectItem value="Rejected">Rejected</SelectItem>
        <SelectItem value="Offer">Offer</SelectItem>
      </SelectContent>
    </Select>
  );
}
