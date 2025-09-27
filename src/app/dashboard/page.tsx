"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { TimesheetWeek } from "@/types";
import AddEntryModal from "@/components/AddEntryModal";
import TimesheetTable from "@/components/TimesheetTable";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [timesheets, setTimesheets] = useState<TimesheetWeek[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    const fetchTimesheets = async () => {
      try {
        const params = new URLSearchParams();
        if (dateRange !== "all") params.append("dateRange", dateRange);
        if (statusFilter !== "all") params.append("status", statusFilter);

        const response = await fetch(`/api/timesheets?${params}`);
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched timesheets:", data);
          setTimesheets(data);
        } else {
          console.error("Failed to fetch timesheets:", response.status);
        }
      } catch (error) {
        console.error("Error fetching timesheets:", error);
      } finally {
        setLoading(false);
      }
    };

    if (session) {
      fetchTimesheets();
    }
  }, [session, dateRange, statusFilter]);

  const handleUpdate = (weekNumber: number) => {
    console.log("Update timesheet for week:", weekNumber);
    setSelectedWeek(weekNumber);
    setIsModalOpen(true);
  };

  const handleCreate = (weekNumber: number) => {
    console.log("Create timesheet for week:", weekNumber);
    setSelectedWeek(weekNumber);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (formData: any) => {
    try {
      const response = await fetch("/api/timesheets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          weekNumber: selectedWeek,
        }),
      });

      if (response.ok) {
        // Refresh timesheets data
        const params = new URLSearchParams();
        if (dateRange !== "all") params.append("dateRange", dateRange);
        if (statusFilter !== "all") params.append("status", statusFilter);

        const fetchResponse = await fetch(`/api/timesheets?${params}`);
        if (fetchResponse.ok) {
          const data = await fetchResponse.json();
          setTimesheets(data);
        }
      }
    } catch (error) {
      console.error("Error creating timesheet entry:", error);
    }
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white text-gray-900 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">ticktock</h1>
            <span className="text-gray-600">Timesheets</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">{session.user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 lg:p-6">
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Timesheets
            </h2>

            {/* Filters */}
            <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div>
                <label
                  htmlFor="dateRange"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Date Range
                </label>
                <select
                  id="dateRange"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 font-medium"
                >
                  <option value="all">All</option>
                  <option value="thisMonth">This Month</option>
                  <option value="lastMonth">Last Month</option>
                  <option value="thisYear">This Year</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Status
                </label>
                <select
                  id="status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 font-medium"
                >
                  <option value="all">All</option>
                  <option value="completed">Completed</option>
                  <option value="incomplete">Incomplete</option>
                  <option value="missing">Missing</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6">
            {timesheets.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No timesheets found</p>
              </div>
            ) : (
              <TimesheetTable
                timesheets={timesheets}
                onUpdate={handleUpdate}
                onCreate={handleCreate}
              />
            )}

            {/* Pagination */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Show</span>
                <select className="border-2 border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="25">25</option>
                </select>
                <span className="text-sm text-gray-700">per page</span>
              </div>

              <div className="flex items-center space-x-1 sm:space-x-2">
                <button className="px-3 py-2 text-sm font-medium border-2 border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-colors">
                  Previous
                </button>
                <button className="px-3 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  1
                </button>
                <button className="px-3 py-2 text-sm font-medium border-2 border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-colors">
                  2
                </button>
                <button className="px-3 py-2 text-sm font-medium border-2 border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-colors">
                  3
                </button>
                <span className="text-sm text-gray-500 hidden sm:inline px-2">
                  ...
                </span>
                <button className="px-3 py-2 text-sm font-medium border-2 border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-colors">
                  99
                </button>
                <button className="px-3 py-2 text-sm font-medium border-2 border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="w-full p-6 bg-white rounded-lg shadow-sm mx-auto"
          style={{
            height: "45px",
            gap: "0px",
            opacity: 1,
            padding: "0px",
            borderRadius: "8px",
            background: "#FFFFFF",
            boxShadow:
              "0px 1px 2px -1px #0000001A, 0px 1px 3px 0px #0000001A, 0px 1px 2px -1px #0000001A, 0px 1px 3px 0px #0000001A",
          }}
        >
          <div className="flex items-center justify-center h-full">
            <p
              className="text-gray-500"
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                letterSpacing: "0%",
                color: "#6B7280",
              }}
            >
              © 2024 tentwenty. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Add Entry Modal */}
      <AddEntryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        weekNumber={selectedWeek || undefined}
      />
    </div>
  );
}
