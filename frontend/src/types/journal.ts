export type Role = "VIEWER" | "CITIZEN" | "HUNTER" | "ADMIN";

export type CaseStatus = "OPEN" | "IN_PROGRESS" | "SOLVED";

export type CaseCategory =
  | "Criminal"
  | "Cold Case"
  | "Folklore"
  | "Historical Mystery";

export interface UserDossier {
  name: string;
  role: Role;
  rank: string;
  activeCasesCount: number;
  solvedCasesCount: number;
}

export interface CaseItem {
  id: string;
  title: string;
  category: CaseCategory;
  status: CaseStatus;
  location: string;
  difficulty: number;
  reportedDate: string;
  leadHunter: string;
  summary: string;
  fieldNotes: string[];
  evidenceCount: number;
}

export interface BookmarkItem {
  id: "cases" | "community" | "archives" | "profile";
  label: string;
  path: string;
  variant: "b1" | "b2" | "b3" | "b4";
}
