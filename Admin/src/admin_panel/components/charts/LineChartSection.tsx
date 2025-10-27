import React, { useState, useMemo } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { TrendingUp, ArrowUp, ArrowDown } from "lucide-react";

interface LineChartSectionProps {
  data: {
    hour: string;
    value: number;
  }[];
}

export default function LineChartSection({ data }: LineChartSectionProps) {
  const { isDark } = useTheme();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Calculate statistics
  const stats = useMemo(() => {
    if (data.length === 0) return { max: 0, min: 0, avg: 0, total: 0 };

  const views = data.map((item) => item.value);
    const max = Math.max(...views);
    const min = Math.min(...views);
    const total = views.reduce((sum, val) => sum + val, 0);
    const avg = Math.round(total / views.length);

    return { max, min, avg, total };
  }, [data]);

  // Calculate trend
  const trend = useMemo(() => {
    if (data.length < 2) return { isUp: false, percentage: 0 };

    const firstHalf = data.slice(0, Math.floor(data.length / 2));
    const secondHalf = data.slice(Math.floor(data.length / 2));

  const firstAvg = firstHalf.reduce((sum, item) => sum + item.value, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((sum, item) => sum + item.value, 0) / secondHalf.length;

    const percentage = Math.round(((secondAvg - firstAvg) / firstAvg) * 100);
    return { isUp: secondAvg > firstAvg, percentage: Math.abs(percentage) };
  }, [data]);

  // Get max value for scaling
  const maxValue = stats.max || 1;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3
            className={`text-lg font-semibold flex items-center gap-2 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            <TrendingUp size={20} />
            Hourly Engagement Trend
          </h3>
          <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Real-time views over 24 hours
          </p>
        </div>

        {/* Trend Indicator */}
        <div
          className={`flex items-center gap-2 px-3 py-1 rounded-full ${
            trend.isUp
              ? isDark
                ? "bg-green-900 text-green-200"
                : "bg-green-100 text-green-700"
              : isDark
              ? "bg-red-900 text-red-200"
              : "bg-red-100 text-red-700"
          }`}
        >
          {trend.isUp ? (
            <ArrowUp size={16} />
          ) : (
            <ArrowDown size={16} />
          )}
          <span className="text-sm font-semibold">{trend.percentage}%</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div
          className={`p-3 rounded-lg ${
            isDark
              ? "bg-gray-700 border border-gray-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >
          <p className={`text-xs font-semibold uppercase tracking-wide ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            Max
          </p>
          <p className={`text-lg font-bold mt-1 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            {stats.max}
          </p>
        </div>

        <div
          className={`p-3 rounded-lg ${
            isDark
              ? "bg-gray-700 border border-gray-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >
          <p className={`text-xs font-semibold uppercase tracking-wide ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            Min
          </p>
          <p className={`text-lg font-bold mt-1 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            {stats.min}
          </p>
        </div>

        <div
          className={`p-3 rounded-lg ${
            isDark
              ? "bg-gray-700 border border-gray-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >
          <p className={`text-xs font-semibold uppercase tracking-wide ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            Avg
          </p>
          <p className={`text-lg font-bold mt-1 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            {stats.avg}
          </p>
        </div>

        <div
          className={`p-3 rounded-lg ${
            isDark
              ? "bg-gray-700 border border-gray-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >
          <p className={`text-xs font-semibold uppercase tracking-wide ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            Total
          </p>
          <p className={`text-lg font-bold mt-1 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            {stats.total}
          </p>
        </div>
      </div>

      {/* Custom Bar Chart - Simplified Visual */}
      <div className="space-y-1">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-2 group cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Hour Label */}
            <div
              className={`w-12 text-right text-xs font-medium transition-colors ${
                hoveredIndex === index
                  ? isDark
                    ? "text-blue-400"
                    : "text-blue-600"
                  : isDark
                  ? "text-gray-500"
                  : "text-gray-500"
              }`}
            >
              {item.hour}
            </div>

            {/* Bar Container */}
            <div
              className="flex-1 relative h-7 rounded-full overflow-hidden"
              style={{
                backgroundColor: isDark ? "#374151" : "#e5e7eb",
              }}
            >
              {/* Animated Bar */}
              <div
                className={`h-full rounded-full transition-all duration-300 flex items-center justify-end pr-2 ${
                  hoveredIndex === index
                    ? "bg-gradient-to-r from-blue-500 to-blue-400 shadow-lg"
                    : "bg-gradient-to-r from-indigo-500 to-blue-500"
                }`}
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                }}
              >
                {hoveredIndex === index && (
                  <span className="text-white text-xs font-bold whitespace-nowrap">
                    {item.value}
                  </span>
                )}
              </div>
            </div>

            {/* Value Display */}
            <div
              className={`w-12 text-left text-xs font-semibold transition-colors ${
                hoveredIndex === index
                  ? isDark
                    ? "text-blue-400"
                    : "text-blue-600"
                  : isDark
                  ? "text-gray-400"
                  : "text-gray-600"
              }`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Peak Activity Time */}
      <div
        className={`mt-6 p-4 rounded-lg ${
          isDark
            ? "bg-blue-900 border border-blue-700"
            : "bg-blue-50 border border-blue-200"
        }`}
      >
        <p
          className={`text-xs font-semibold uppercase tracking-wide ${
            isDark ? "text-blue-300" : "text-blue-700"
          }`}
        >
          Peak Activity
        </p>
        <p className={`text-sm mt-2 ${isDark ? "text-blue-100" : "text-blue-900"}`}>
          Peak views at{" "}
          <span className="font-bold">
            {data.length > 0
              ? data.reduce((max, item) => (item.value > max.value ? item : max)).hour
              : "N/A"}
          </span>{" "}
          with <span className="font-bold">{stats.max}</span> views
        </p>
      </div>
    </div>
  );
}
