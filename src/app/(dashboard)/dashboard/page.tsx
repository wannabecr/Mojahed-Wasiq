"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Clock,
  Archive,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { formatRelativeTime } from "@/lib/utils";
import type { IItem } from "@/models/Item";
import Link from "next/link";

interface Stats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  archived: number;
  completionRate: number;
}

interface DashboardData {
  stats: Stats;
  priorityBreakdown: Record<string, number>;
  recentItems: IItem[];
  weeklyActivity: { _id: string; count: number }[];
}

const statCards = [
  {
    key: "total",
    label: "Total Items",
    icon: Circle,
    color: "text-zinc-400",
    bg: "bg-zinc-800",
  },
  {
    key: "inProgress",
    label: "In Progress",
    icon: Clock,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    key: "done",
    label: "Completed",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    key: "archived",
    label: "Archived",
    icon: Archive,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm shadow-xl">
        <p className="text-zinc-400 mb-1">{label}</p>
        <p className="font-semibold text-indigo-400">{payload[0].value} items</p>
      </div>
    );
  }
  return null;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/dashboard/stats");
        if (!res.ok) throw new Error("Failed to load stats");
        const json = await res.json();
        setData(json);
      } catch {
        setError("Failed to load dashboard data. Please refresh.");
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-zinc-500">{error}</p>
      </div>
    );
  }

  // Fill in missing days for the chart
  const chartData = (() => {
    const days: { date: string; label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const found = data.weeklyActivity.find((a) => a._id === dateStr);
      days.push({
        date: dateStr,
        label: d.toLocaleDateString("en-US", { weekday: "short" }),
        count: found?.count ?? 0,
      });
    }
    return days;
  })();

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ key, label, icon: Icon, color, bg }) => (
          <motion.div key={key} variants={item}>
            <Card className="flex flex-col gap-3">
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {data.stats[key as keyof Stats]}
                </p>
                <p className="text-sm text-zinc-500 mt-0.5">{label}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart + Completion */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area chart */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Activity this week</CardTitle>
                <TrendingUp className="h-4 w-4 text-zinc-500" />
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#71717a", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#71717a", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#colorCount)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Completion rate */}
        <motion.div variants={item}>
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Completion rate</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center gap-4">
              <div className="relative h-32 w-32">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#27272a" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${data.stats.completionRate * 2.51} 251`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {data.stats.completionRate}%
                  </span>
                </div>
              </div>
              <p className="text-sm text-zinc-500 text-center">
                {data.stats.done} of {data.stats.total} items completed
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent items */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent items</CardTitle>
              <Link
                href="/projects"
                className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                View all <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {data.recentItems.length === 0 ? (
              <p className="text-sm text-zinc-500 py-4 text-center">
                No items yet.{" "}
                <Link href="/projects/new" className="text-indigo-400 hover:underline">
                  Create your first one →
                </Link>
              </p>
            ) : (
              <div className="flex flex-col divide-y divide-zinc-800">
                {data.recentItems.map((i) => (
                  <div key={String(i._id)} className="flex items-center gap-4 py-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{i.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {formatRelativeTime(i.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <PriorityBadge priority={i.priority} />
                      <StatusBadge status={i.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
