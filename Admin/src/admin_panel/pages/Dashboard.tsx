import React, { useState, useEffect } from "react"
import { useTheme } from "../contexts/ThemeContext"
import DashboardCards from "../components/DashboardCards"
import BarChartSection from "../components/charts/BarChartSection"
import LineChartSection from "../components/charts/LineChartSection"
import PieChartSection from "../components/charts/PieChartSection"
import ResetDataButton from "../components/ResetDataButton"
import { mockAnalyticsData, AnalyticsData } from "../utils/mockData"
import { fetchStats, fetchBarChartData, fetchHourlyData, fetchWeeklyData, resetAnalyticsData } from "../utils/apiIntegration"

const CONFIG = { USE_REAL_API: true, REFRESH_INTERVAL: 30000, DEFAULT_BAR_PERIOD: "30days" as const }

export default function Dashboard() {
  const { isDark } = useTheme()
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(mockAnalyticsData)
  const [chartRemountKey, setChartRemountKey] = useState(0)
  const [showCharts, setShowCharts] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentBarPeriod, setCurrentBarPeriod] = useState<"7days" | "30days">("30days")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const fetchAllData = async () => {
    try {
      setLoading(true)
      setError(null)
      if (CONFIG.USE_REAL_API) {
        const [stats, barData, hourlyData, weeklyData] = await Promise.all([
          fetchStats(), fetchBarChartData(currentBarPeriod), fetchHourlyData(), fetchWeeklyData()
        ])
        setAnalyticsData({ stats, barChartData: barData, hourlyData, weeklyData })
      } else {
        setAnalyticsData(mockAnalyticsData)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllData()
    const interval = setInterval(fetchAllData, CONFIG.REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [currentBarPeriod])

  const handleReset = async () => {
    if (!window.confirm("Reset all counts?")) return
    try {
      setLoading(true)
      setShowCharts(false)
      if (CONFIG.USE_REAL_API) {
        await resetAnalyticsData(); await fetchAllData()
      } else {
        setAnalyticsData({
          stats: { currentHour: 0, today: 0, totalVisits: 0, last7Days: 0 },
          barChartData: analyticsData.barChartData.map(x => ({ ...x, views: 0 })),
          hourlyData: analyticsData.hourlyData.map(x => ({ ...x, views: 0 })),
          weeklyData: analyticsData.weeklyData.map(x => ({ ...x, views: 0 }))
        })
      }
      setChartRemountKey(prev => prev + 1)
      setTimeout(() => setShowCharts(true), 50)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error")
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await fetchAllData()
    setTimeout(() => setIsRefreshing(false), 600)
  }

  const bg = isDark ? "bg-dark-bg" : "bg-gray-50"
  const text = isDark ? "text-white" : "text-gray-900"
  const card = isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"

  return (
    <div className={`min-h-screen w-full pt-20 pb-8 ${bg}`}>
      <div className="ml-0 md:ml-72 px-4 md:px-8">
        <div className="max-w-7xl">
          <h1 className={`text-3xl font-bold mb-2 ${text}`}>Analytics</h1>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>Performance {CONFIG.USE_REAL_API ? "(Live)" : "(Mock)"}</p>
          {error && <div className={`p-4 mb-6 rounded-lg ${isDark ? "bg-red-900 text-red-100" : "bg-red-100 text-red-700"}`}><p>{error}</p></div>}
          {loading && <div className={`p-4 mb-6 rounded-lg ${isDark ? "bg-blue-900 text-blue-100" : "bg-blue-100 text-blue-700"}`}><p>Loading...</p></div>}
          <div className="mb-8">
            <div className="flex justify-between mb-6">
              <h2 className={`text-xl font-semibold ${text}`}>Metrics</h2>
              <div className="flex gap-4">
                <button 
                  onClick={handleRefresh}
                  disabled={loading || isRefreshing}
                  className={`px-4 py-2 rounded font-medium transition-all duration-300 flex items-center gap-2 ${isDark ? "bg-blue-600 hover:bg-blue-700 active:scale-95" : "bg-blue-500 hover:bg-blue-600 active:scale-95"} text-white disabled:opacity-60 disabled:cursor-not-allowed`}
                  title="Refresh all dashboard data"
                >
                  <span className={`inline-block transition-transform duration-600 ${isRefreshing ? "animate-spin" : ""}`}>🔄</span>
                  Refresh
                </button>
                <ResetDataButton onClick={handleReset} isDark={isDark} />
              </div>
            </div>
            <DashboardCards stats={analyticsData.stats} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {showCharts && (
              <>
                <div className={`rounded-lg shadow p-6 ${card}`}>
                  <BarChartSection
                    key={chartRemountKey + '-bar'}
                    data={analyticsData.barChartData.map(item => ({
                      label: item.date ?? '',
                      value: item.views ?? 0
                    }))}
                    onPeriodChange={setCurrentBarPeriod}
                    currentPeriod={currentBarPeriod}
                  />
                </div>
                <div className={`rounded-lg shadow p-6 ${card}`}>
                  <PieChartSection
                    key={chartRemountKey + '-pie'}
                    data={analyticsData.weeklyData.map(item => ({
                      day: item.day ?? '',
                      value: item.views ?? 0
                    }))}
                  />
                </div>
              </>
            )}
          </div>
          <div className={`rounded-lg shadow p-6 ${card}`}>
            <LineChartSection
              data={analyticsData.hourlyData.map(item => ({
                hour: item.hour ?? '',
                value: item.views ?? 0
              }))}
            />
          </div>
          <div className={`mt-8 p-4 rounded text-sm ${isDark ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}`}><p>Updated: {new Date().toLocaleTimeString()}</p></div>
        </div>
      </div>
    </div>
  )
}
