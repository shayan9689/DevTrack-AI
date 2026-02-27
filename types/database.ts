export type ProjectStatus = "Building" | "Completed" | "Paused";
export type ApplicationStatus = "Applied" | "Interview" | "Rejected" | "Offer";

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  tech_stack: string[];
  status: ProjectStatus;
  github_link: string | null;
  live_link: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  progress_pct: number;
  deadline: string | null;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  user_id: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  notes: string | null;
  date_applied: string;
  created_at: string;
  updated_at: string;
}

export interface DailyLog {
  id: string;
  user_id: string;
  log_date: string;
  hours_studied: number;
  problems_solved: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  age: number | null;
  gender: string | null;
  profile_completed_at: string | null;
  created_at: string;
  updated_at: string;
}
