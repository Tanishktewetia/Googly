import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import { useAuth } from './contexts/AuthContext'

const API_URL = 'http://localhost:5002/api/admin'

function LoginForm() {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const { login } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Use auth context to store token
      login(data.token)
      console.log('✅ Login successful')
      navigate('/admin-panel')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
      console.error('❌ Login failed:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={`min-h-screen w-screen overflow-x-hidden flex items-center justify-center transition-colors ${
      isDark ? 'bg-gradient-to-b from-dark-bg to-dark-sidebar' : 'bg-gradient-to-b from-gray-100 to-gray-200'
    }`}>
      <div className={`w-full max-w-md mx-4 rounded-2xl shadow-lg p-8 ${
        isDark ? 'bg-dark-card border border-gray-800' : 'bg-white/80 backdrop-blur-md'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="text-accent-orange">Admin</span> Login
          </h1>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded transition-colors ${isDark ? 'bg-dark-sidebar hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} text-center mb-6`}>
          Enter your password to access the admin panel
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-dark-sidebar border-gray-700 text-white placeholder-gray-500 focus:ring-accent-orange'
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-orange-400'
              } focus:outline-none focus:ring-2`}
              placeholder="••••••••"
              required
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className={`text-sm rounded-md p-3 ${
              isDark
                ? 'bg-red-900/30 text-red-400 border border-red-900/50'
                : 'bg-red-50 text-red-600 border border-red-200'
            }`}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full mt-4 py-3 rounded-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-medium ${
              isDark
                ? 'bg-gradient-to-r from-accent-orange to-orange-600 text-white hover:from-orange-600 hover:to-orange-700'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <div className={`text-center text-xs mt-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          <p>© 2024 Googly Pet. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default function Login() {
  return (
    <ThemeProvider>
      <LoginForm />
    </ThemeProvider>
  )
}
