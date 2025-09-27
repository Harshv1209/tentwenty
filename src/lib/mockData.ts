import { TimesheetEntry, TimesheetWeek } from "@/types";

export const mockTimesheetData: TimesheetWeek[] = [
  {
    weekNumber: 1,
    date: "1 - 5 January, 2024",
    status: "completed",
    totalHours: 40,
    entries: [
      {
        id: "1",
        weekNumber: 1,
        date: "1 - 5 January, 2024",
        status: "completed",
        hours: 8,
        projectName: "Project Alpha",
        taskDescription: "Homepage Development",
        typeOfWork: "Development",
        notes: "Completed responsive design",
      },
      {
        id: "2",
        weekNumber: 1,
        date: "1 - 5 January, 2024",
        status: "completed",
        hours: 8,
        projectName: "Project Beta",
        taskDescription: "API Integration",
        typeOfWork: "Development",
        notes: "REST API implementation",
      },
    ],
  },
  {
    weekNumber: 2,
    date: "8 - 12 January, 2024",
    status: "completed",
    totalHours: 40,
    entries: [
      {
        id: "3",
        weekNumber: 2,
        date: "8 - 12 January, 2024",
        status: "completed",
        hours: 8,
        projectName: "Project Alpha",
        taskDescription: "Database Optimization",
        typeOfWork: "Development",
        notes: "Performance improvements",
      },
    ],
  },
  {
    weekNumber: 3,
    date: "15 - 19 January, 2024",
    status: "incomplete",
    totalHours: 25,
    entries: [
      {
        id: "4",
        weekNumber: 3,
        date: "15 - 19 January, 2024",
        status: "incomplete",
        hours: 5,
        projectName: "Project Gamma",
        taskDescription: "Bug Fixes",
        typeOfWork: "Bug fixes",
        notes: "Critical bug resolution",
      },
    ],
  },
  {
    weekNumber: 4,
    date: "22 - 26 January, 2024",
    status: "completed",
    totalHours: 40,
    entries: [
      {
        id: "5",
        weekNumber: 4,
        date: "22 - 26 January, 2024",
        status: "completed",
        hours: 8,
        projectName: "Project Delta",
        taskDescription: "Feature Implementation",
        typeOfWork: "Development",
        notes: "New feature development",
      },
    ],
  },
  {
    weekNumber: 5,
    date: "28 January - 1 February, 2024",
    status: "missing",
    totalHours: 0,
    entries: [],
  },
];

export const mockProjects = [
  "Project Alpha",
  "Project Beta",
  "Project Gamma",
  "Project Delta",
  "Project Epsilon",
];

export const mockWorkTypes = [
  "Development",
  "Bug fixes",
  "Testing",
  "Documentation",
  "Code Review",
  "Meeting",
];
