export type WindowId =
  | "other-problem"
  | "no-problem"
  | "my-problem"
  | "both-problem";

export interface Window {
  id: WindowId;
  title: string;
  description: string;
  icon: string;
  color: string;
  disabled: boolean;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface Skill {
  name: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export interface Roadblock {
  id: number;
  name: string;
  example: string;
}

export interface ActiveListeningMistake {
  name: string;
  description: string;
}

export interface WindowSkills {
  tags: string[];
  shouldDo: string[];
  shouldAvoid: string[];
}
