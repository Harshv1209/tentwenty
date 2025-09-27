"use client";

import { useState } from "react";
import { TimesheetWeek } from "@/types";
import StatusBadge from "./StatusBadge";
import { ChevronUp, ChevronDown } from "lucide-react";

interface TimesheetTableProps {
  timesheets: TimesheetWeek[];
  onUpdate: (weekNumber: number) => void;
  onCreate: (weekNumber: number) => void;
}

export default function TimesheetTable({
  timesheets,
  onUpdate,
  onCreate,
}: TimesheetTableProps) {
  const [sortBy, setSortBy] = useState<"week" | "date" | "status">("week");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (column: "week" | "date" | "status") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const sortedTimesheets = [...timesheets].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case "week":
        comparison = a.weekNumber - b.weekNumber;
        break;
      case "date":
        const dateA = new Date(
          a.date.split(" - ")[0] + ", " + a.date.split(", ")[1]
        );
        const dateB = new Date(
          b.date.split(" - ")[0] + ", " + b.date.split(", ")[1]
        );
        comparison = dateA.getTime() - dateB.getTime();
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
    }

    return sortOrder === "asc" ? comparison : -comparison;
  });

  const getActionButton = (timesheet: TimesheetWeek) => {
    switch (timesheet.status) {
      case "completed":
        return (
          <button
            disabled
            className="text-gray-400 cursor-not-allowed font-medium"
          >
            View
          </button>
        );
      case "incomplete":
        return (
          <button
            onClick={() => onUpdate(timesheet.weekNumber)}
            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
          >
            Update
          </button>
        );
      case "missing":
        return (
          <button
            onClick={() => onCreate(timesheet.weekNumber)}
            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
          >
            Create
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <span>WEEK #</span>
                  <button
                    onClick={() => handleSort("week")}
                    className="hover:bg-gray-100 rounded p-1"
                  >
                    {sortBy === "week" ? (
                      sortOrder === "asc" ? (
                        <ChevronUp className="h-4 w-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-gray-600" />
                      )
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <span>DATE</span>
                  <button
                    onClick={() => handleSort("date")}
                    className="hover:bg-gray-100 rounded p-1"
                  >
                    {sortBy === "date" ? (
                      sortOrder === "asc" ? (
                        <ChevronUp className="h-4 w-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-gray-600" />
                      )
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <span>STATUS</span>
                  <button
                    onClick={() => handleSort("status")}
                    className="hover:bg-gray-100 rounded p-1"
                  >
                    {sortBy === "status" ? (
                      sortOrder === "asc" ? (
                        <ChevronUp className="h-4 w-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-gray-600" />
                      )
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedTimesheets.map((timesheet) => (
              <tr key={timesheet.weekNumber} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {timesheet.weekNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {timesheet.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={timesheet.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {getActionButton(timesheet)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
