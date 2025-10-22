import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

export default function Placeholder({ title }: { title: string }) {
  const { isDark } = useTheme()
  
  return (
    <div className={`min-h-[70vh] flex items-center justify-center px-4`}>
      <div className={`w-full max-w-2xl mx-auto p-4 sm:p-6 md:p-8 rounded-lg shadow-lg ${
        isDark ? 'bg-dark-card' : 'bg-white'
      }`}>
        <div className="text-center">
          {/* Coming Soon Icon */}
          <div className={`text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 ${isDark ? 'text-accent-orange' : 'text-orange-500'}`}>
            🚀
          </div>
          
          {/* Title - Responsive heading */}
          <h1 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h1>
          
          {/* Status Badge */}
          <div className={`inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 ${
            isDark 
              ? 'bg-dark-bg text-accent-orange border border-accent-orange' 
              : 'bg-orange-50 text-orange-600 border border-orange-200'
          }`}>
            <span className="text-xs sm:text-sm font-semibold">Coming Soon</span>
          </div>
          
          {/* Description */}
          <p className={`text-base sm:text-lg mb-6 sm:mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            This page is under development. We're working hard to bring you amazing features!
          </p>
          
          {/* Progress Indicator */}
          <div className="space-y-2">
            <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-200'}`}>
              <div className={`h-full ${isDark ? 'bg-accent-orange' : 'bg-orange-500'} rounded-full`} 
                   style={{ width: '65%', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            </div>
            <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Development Progress: 65%
            </p>
          </div>
          
          {/* Additional Message */}
          <div className={`mt-6 sm:mt-8 pt-4 sm:pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Check back soon for updates or contact support for more information.
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}
