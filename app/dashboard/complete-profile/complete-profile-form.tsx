"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileCompleteSchema, type ProfileCompleteFormData } from "@/lib/validations/profile";
import { completeProfileAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  defaultValues: Partial<ProfileCompleteFormData>;
};

export function CompleteProfileForm({ defaultValues }: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileCompleteFormData>({
    resolver: zodResolver(profileCompleteSchema),
    defaultValues: {
      display_name: defaultValues.display_name ?? "",
      age: defaultValues.age,
      gender: defaultValues.gender ?? "",
      avatar_url: defaultValues.avatar_url ?? "",
    },
  });

  const gender = watch("gender") ?? "";

  async function onSubmit(data: ProfileCompleteFormData) {
    await completeProfileAction({
      ...data,
      avatar_url: data.avatar_url || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="display_name">Display name</Label>
        <Input
          id="display_name"
          {...register("display_name")}
          placeholder="How you want to be called"
        />
        {errors.display_name && (
          <p className="text-sm text-destructive">{errors.display_name.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label>Gender</Label>
        <Select value={gender} onValueChange={(v) => setValue("gender", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Select (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Male">Male</SelectItem>
            <SelectItem value="Female">Female</SelectItem>
            <SelectItem value="Non-binary">Non-binary</SelectItem>
            <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="age">Age (optional)</Label>
        <Input
          id="age"
          type="number"
          min={1}
          max={150}
          placeholder="e.g. 25"
          {...register("age")}
        />
        {errors.age && (
          <p className="text-sm text-destructive">{errors.age.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="avatar_url">Profile photo URL (optional)</Label>
        <Input
          id="avatar_url"
          type="url"
          {...register("avatar_url")}
          placeholder="https://..."
        />
        {errors.avatar_url && (
          <p className="text-sm text-destructive">{errors.avatar_url.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Continue to dashboard"}
      </Button>
    </form>
  );
}
