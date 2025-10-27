import React, { useRef, useMemo } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useTheme } from "../../contexts/ThemeContext";

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartSectionProps {
  data: {
    day: string;
    value: number;
  }[];
}

export default function PieChartSection({ data }: PieChartSectionProps) {
  const { isDark } = useTheme();
  const chartRef = useRef<any>(null);

  // Destroy chart instance on unmount
  React.useEffect(() => {
    return () => {
      if (chartRef.current && chartRef.current.chart) {
        chartRef.current.chart.destroy();
      }
    };
  }, [chartRef, data]);

  const colors = [
    "rgba(99, 102, 241, 0.8)",    // Indigo
    "rgba(59, 130, 246, 0.8)",    // Blue
    "rgba(34, 197, 94, 0.8)",     // Green
    "rgba(251, 146, 60, 0.8)",    // Orange
    "rgba(239, 68, 68, 0.8)",     // Red
    "rgba(168, 85, 247, 0.8)",    // Purple
    "rgba(236, 72, 153, 0.8)",    // Pink
  ];

  const borderColors = [
    "rgba(99, 102, 241, 1)",
    "rgba(59, 130, 246, 1)",
    "rgba(34, 197, 94, 1)",
    "rgba(251, 146, 60, 1)",
    "rgba(239, 68, 68, 1)",
    "rgba(168, 85, 247, 1)",
    "rgba(236, 72, 153, 1)",
  ];

  // Check if all views are zero
  const hasZeroViews = useMemo(() => {
    return data.every((item) => item.value === 0);
  }, [data]);

  // If all views are zero, show greyed-out donut
  const chartData = hasZeroViews
    ? {
        labels: data.map((item) => item.day),
        datasets: [
          {
            label: "Views by Day",
            data: data.map(() => 1), // Equal segments
            backgroundColor: data.map(() => "rgba(156, 163, 175, 0.5)"), // Grey
            borderColor: data.map(() => "rgba(107, 114, 128, 1)"), // Darker grey
            borderWidth: 2,
            hoverOffset: 10,
          },
        ],
      }
    : {
        labels: data.map((item) => item.day),
        datasets: [
          {
            label: "Views by Day",
            data: data.map((item) => item.value),
            backgroundColor: colors,
            borderColor: borderColors,
            borderWidth: 2,
            hoverOffset: 10,
          },
        ],
      };

  const options: any = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: isDark ? "#e5e7eb" : "#374151",
          font: {
            size: 11,
          },
          padding: 12,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: isDark ? "#1f2937" : "#fff",
        titleColor: isDark ? "#f3f4f6" : "#000",
        bodyColor: isDark ? "#e5e7eb" : "#374151",
        borderColor: isDark ? "#374151" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        enabled: !hasZeroViews, // Disable tooltips when no data
      },
    },
  };

  return (
    <div>
      <h3
        className={`text-lg font-semibold mb-4 ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        Views by Day of Week
      </h3>
      {hasZeroViews && (
        <div
          className={`text-center mb-4 p-3 rounded-lg ${
            isDark
              ? "bg-gray-700 border border-gray-600"
              : "bg-gray-100 border border-gray-300"
          }`}
        >
          <p
            className={`text-sm font-medium ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            No data available for this period
          </p>
        </div>
      )}
      <div
        style={{
          position: "relative",
          height: "280px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: hasZeroViews ? 0.6 : 1,
        }}
      >
        <Doughnut
          key={data.map(d => d.day + d.value).join("-")}
          ref={chartRef}
          data={chartData}
          options={options}
        />
      </div>
    </div>
  );
}
