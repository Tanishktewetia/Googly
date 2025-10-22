import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

export default function NotFound() {
  const { isDark } = useTheme()
  const navigate = useNavigate()

  return (
    <div className={`min-h-screen w-screen flex items-center justify-center px-4 ${
      isDark ? 'bg-dark-bg' : 'bg-gray-50'
    }`}>
      <div className="text-center">
        {/* 404 Number */}
        <div className={`text-8xl sm:text-9xl font-bold mb-4 ${
          isDark ? 'text-accent-orange' : 'text-orange-500'
        }`}>
          404
        </div>

        {/* Title */}
        <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Page Not Found
        </h1>

        {/* Description */}
        <p className={`text-lg sm:text-xl mb-8 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Back Button */}
        <button
          onClick={() => navigate('/admin-panel')}
          className={`px-6 sm:px-8 py-3 rounded-lg font-semibold transition-colors ${
            isDark
              ? 'bg-accent-orange hover:bg-orange-600 text-white'
              : 'bg-orange-600 hover:bg-orange-700 text-white'
          }`}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  )
}
