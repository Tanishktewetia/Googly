import React from "react";
import { useTheme } from "../contexts/ThemeContext";

interface StatCardProps {
  title: string;
  value: string | number;
  gradient: string;
}

function StatCard({ title, value, gradient }: StatCardProps) {
  return (
    <div className={`p-6 rounded-lg shadow-lg ${gradient} text-white`}>
      <p className="text-xs uppercase tracking-wide opacity-75 mb-1">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

export default function DashboardCards({
  stats,
}: {
  stats: {
    totalVisits: number;
    currentHour: number;
    today: number;
    last7Days: number;
  };
}) {
  const { isDark } = useTheme();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Visits"
        value={stats?.totalVisits || 0}
        gradient="bg-gradient-to-br from-purple-700 to-indigo-500"
      />
      <StatCard
        title="Current Hour"
        value={stats?.currentHour || 0}
        gradient="bg-gradient-to-br from-green-600 to-cyan-400"
      />
      <StatCard
        title="Today"
        value={stats?.today || 0}
        gradient="bg-gradient-to-br from-orange-500 to-red-500"
      />
      <StatCard
        title="Last 7 Days"
        value={stats?.last7Days || 0}
        gradient="bg-gradient-to-br from-blue-600 to-blue-400"
      />
    </div>
  );
}
