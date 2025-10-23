import React, { useState, useMemo } from 'react'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { useTheme } from '../contexts/ThemeContext'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler)

export default function Charts() {
  const { isDark } = useTheme()
  const [range, setRange] = useState('7')

  // Generate random data
  const generateChartData = () => {
    const days = parseInt(range)
    const labels = Array.from({ length: days }).map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (days - i - 1))
      return `${d.getDate()} ${d.toLocaleString(undefined, { month: 'short' })}`
    })
    const values = labels.map(() => Math.floor(Math.random() * 100) + 10)
    return { labels, values }
  }

  const { labels: barLabels, values: barValues } = useMemo(() => generateChartData(), [range])

  const hourlyLabels = Array.from({ length: 24 }).map((_, i) => `${i}:00`)
  const hourlyValues = hourlyLabels.map(() => Math.floor(Math.random() * 30) + 5)

  const weekdayLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const weekdayValues = [120, 190, 150, 220, 180, 200, 210]

  // Chart colors
  const textColor = isDark ? '#e5e7eb' : '#1f2937'
  const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'

  // Bar Chart (Visitor Trends)
  const barChartData = {
    labels: barLabels,
    datasets: [
      {
        label: 'Visits',
        data: barValues,
        backgroundColor: '#FF7A00',
        borderRadius: 4,
      },
    ],
  }

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)' },
    },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: gridColor } },
      y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: gridColor } },
    },
  }

  // Line Chart (Hourly Breakdown)
  const lineChartData = {
    labels: hourlyLabels,
    datasets: [
      {
        label: 'Traffic',
        data: hourlyValues,
        borderColor: '#36A2EB',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#36A2EB',
        pointBorderColor: '#fff',
      },
    ],
  }

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)' },
    },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: gridColor } },
      y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: gridColor } },
    },
  }

  // Doughnut Chart (Traffic Distribution)
  const doughnutChartData = {
    labels: weekdayLabels,
    datasets: [
      {
        data: weekdayValues,
        backgroundColor: ['#FF7A00', '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#00FF7F'],
        borderColor: isDark ? '#1C1C1C' : '#fff',
        borderWidth: 2,
      },
    ],
  }

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: textColor, padding: 15 },
      },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)' },
    },
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Visitor Trends Card */}
      <div className={`rounded-lg p-6 ${isDark ? 'bg-dark-card' : 'bg-white'} shadow-lg border ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Visitor Trends</h3>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Track daily visits over time</p>
          </div>
          <div className="flex gap-2">
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className={`px-3 py-1 rounded text-sm border ${
                isDark
                  ? 'bg-dark-sidebar border-gray-700 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="60">60 days</option>
            </select>
            <button
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                isDark
                  ? 'bg-accent-orange text-white hover:bg-orange-600'
                  : 'bg-orange-500 text-white hover:bg-orange-600'
              }`}
            >
              Refresh
            </button>
          </div>
        </div>
        <div style={{ height: '300px' }}>
          <Bar data={barChartData} options={barChartOptions as any} />
        </div>
      </div>

      {/* Two-column layout for line and doughnut */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Breakdown Card */}
        <div className={`rounded-lg p-6 ${isDark ? 'bg-dark-card' : 'bg-white'} shadow-lg border ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="mb-4">
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Hourly Breakdown</h3>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Traffic by hour for today</p>
          </div>
          <div style={{ height: '300px' }}>
            <Line data={lineChartData} options={lineChartOptions as any} />
          </div>
        </div>

        {/* Traffic Distribution Card */}
        <div className={`rounded-lg p-6 ${isDark ? 'bg-dark-card' : 'bg-white'} shadow-lg border ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="mb-4">
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Traffic Distribution</h3>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Visits by day of week</p>
          </div>
          <div style={{ height: '300px' }}>
            <Doughnut data={doughnutChartData} options={doughnutChartOptions as any} />
          </div>
        </div>
      </div>
    </div>
  )
}
