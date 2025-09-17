
export type ClassLevel = "Beginner" | "Intermediate" | "Advanced";

export interface ClassItem {
  id: string;
  name: string;
  level: ClassLevel;
  instructor: string;
  center: string;
}

export interface UserProfile {
  id: string;
  name: string;
  mobile: string;
  credits: number;
  city: string;
  joinedDate: string;
}
