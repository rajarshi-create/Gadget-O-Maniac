export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  maxTeamMembers: number;
  rules: string[];
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
