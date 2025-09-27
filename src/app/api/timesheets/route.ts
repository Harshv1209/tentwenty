import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { mockTimesheetData } from "@/lib/mockData";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const dateRange = searchParams.get("dateRange");
    const status = searchParams.get("status");

    let filteredData = mockTimesheetData;

    // Filter by status
    if (status && status !== "all") {
      filteredData = filteredData.filter((week) => week.status === status);
    }

    // Filter by date range (simplified implementation)
    if (dateRange) {
      // In a real app, you'd parse the date range and filter accordingly
      // For now, we'll just return all data
    }

    return NextResponse.json(filteredData);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // In a real app, you'd save this to a database
    // For now, we'll just return success
    return NextResponse.json({
      message: "Timesheet entry created successfully",
      id: Date.now().toString(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
