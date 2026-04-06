import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import Item from "@/models/Item";
import mongoose from "mongoose";

// GET /api/dashboard/stats
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const userId = new mongoose.Types.ObjectId(session.user.id);

    // Run all aggregations in parallel
    const [statusCounts, priorityCounts, recentItems, weeklyActivity] =
      await Promise.all([
        // Status distribution
        Item.aggregate([
          { $match: { userId } },
          { $group: { _id: "$status", count: { $sum: 1 } } },
        ]),

        // Priority distribution
        Item.aggregate([
          { $match: { userId } },
          { $group: { _id: "$priority", count: { $sum: 1 } } },
        ]),

        // Recent 5 items
        Item.find({ userId }).sort({ createdAt: -1 }).limit(5).lean(),

        // Weekly activity: items created per day over last 7 days
        Item.aggregate([
          {
            $match: {
              userId,
              createdAt: {
                $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
              },
            },
          },
          {
            $group: {
              _id: {
                $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
              },
              count: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]),
      ]);

    // Build status map
    const statusMap: Record<string, number> = {
      todo: 0,
      in_progress: 0,
      done: 0,
      archived: 0,
    };
    statusCounts.forEach((s) => {
      statusMap[s._id] = s.count;
    });

    // Build priority map
    const priorityMap: Record<string, number> = {
      low: 0,
      medium: 0,
      high: 0,
      urgent: 0,
    };
    priorityCounts.forEach((p) => {
      priorityMap[p._id] = p.count;
    });

    const total = Object.values(statusMap).reduce((a, b) => a + b, 0);
    const completionRate =
      total > 0 ? Math.round((statusMap.done / total) * 100) : 0;

    return NextResponse.json({
      stats: {
        total,
        todo: statusMap.todo,
        inProgress: statusMap.in_progress,
        done: statusMap.done,
        archived: statusMap.archived,
        completionRate,
      },
      priorityBreakdown: priorityMap,
      recentItems,
      weeklyActivity,
    });
  } catch (error) {
    console.error("[DASHBOARD_STATS]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
