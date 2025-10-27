import React, { useState, useRef, useEffect } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
import { useTheme } from "../../contexts/ThemeContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartSectionProps {
  data: {
    label: string;
    value: number;
  }[];
  onPeriodChange?: (period: "7days" | "30days") => void;
  currentPeriod?: "7days" | "30days";
}

type TimePeriod = "7days" | "30days";

export default function BarChartSection({ 
  data,
  onPeriodChange,
  currentPeriod = "30days"
}: BarChartSectionProps) {
  const { isDark } = useTheme();
  const [timePeriod, setTimePeriod] = useState<TimePeriod>(currentPeriod);
  const chartRef = useRef<any>(null);

  // Destroy chart instance on unmount
  useEffect(() => {
    return () => {
      if (chartRef.current && chartRef.current.chart) {
        chartRef.current.chart.destroy();
      }
    };
  }, [chartRef, data, timePeriod]);

  // Update local state when currentPeriod prop changes
  useEffect(() => {
    setTimePeriod(currentPeriod);
  }, [currentPeriod]);

  // Filter data based on selected time period
  const getFilteredData = (period: TimePeriod): { label: string; value: number }[] => {
    const periodDays = period === "7days" ? 7 : 30;
    return data.slice(Math.max(0, data.length - periodDays));
  };

  const handlePeriodChange = (period: TimePeriod) => {
    setTimePeriod(period);
    if (onPeriodChange) {
      onPeriodChange(period);
    }
  };

  const filteredData = getFilteredData(timePeriod);

  const chartData = {
    labels: filteredData.map((item) => item.label),
    datasets: [
      {
        label: "Views",
        data: filteredData.map((item) => item.value),
        backgroundColor: "rgba(99, 102, 241, 0.8)",
        borderColor: "rgba(99, 102, 241, 1)",
        borderWidth: 1,
        borderRadius: 4,
        hoverBackgroundColor: "rgba(99, 102, 241, 1)",
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: isDark ? "#e5e7eb" : "#374151",
          font: {
            size: 12,
          },
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        tilt: 45,
        grid: {
          display: false,
          color: isDark ? "#374151" : "#e5e7eb",
        },
        ticks: {
          color: isDark ? "#9ca3af" : "#6b7280",
          font: {
            size: 11,
          },
          maxRotation: 45,
          minRotation: 0,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: isDark ? "#374151" : "#e5e7eb",
        },
        ticks: {
          color: isDark ? "#9ca3af" : "#6b7280",
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3
          className={`text-lg font-semibold ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Total Views Over Time
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => handlePeriodChange("7days")}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              timePeriod === "7days"
                ? "bg-indigo-600 text-white"
                : isDark
                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => handlePeriodChange("30days")}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              timePeriod === "30days"
                ? "bg-indigo-600 text-white"
                : isDark
                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>
      <div style={{ position: "relative", height: "300px" }}>
        <Bar
          key={data.map(d => d.label + d.value).join("-") + '-' + timePeriod}
          ref={chartRef}
          data={chartData}
          options={options}
        />
      </div>
    </div>
  );
}
