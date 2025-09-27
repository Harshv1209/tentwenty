export interface TimesheetEntry {
  id: string;
  weekNumber: number;
  date: string;
  status: "completed" | "incomplete" | "missing";
  hours: number;
  projectName: string;
  taskDescription: string;
  typeOfWork: string;
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface TimesheetWeek {
  weekNumber: number;
  date: string;
  status: "completed" | "incomplete" | "missing";
  totalHours: number;
  entries: TimesheetEntry[];
}
