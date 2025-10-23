import React from 'react'
import { Menu, X, Sun, Moon, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'

interface TopNavbarProps {
  onMenuToggle: () => void
  isMobileMenuOpen: boolean
}

export default function TopNavbar({ onMenuToggle, isMobileMenuOpen }: TopNavbarProps) {
  const { isDark, toggleTheme } = useTheme()
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${isDark ? 'bg-dark-sidebar' : 'bg-gray-100'} border-b ${isDark ? 'border-gray-800' : 'border-gray-300'} transition-all`}>
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className={`md:hidden p-1 rounded hover:${isDark ? 'bg-dark-card' : 'bg-gray-200'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className={isDark ? 'text-white' : 'text-gray-800'} />
            ) : (
              <Menu size={24} className={isDark ? 'text-white' : 'text-gray-800'} />
            )}
          </button>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-accent-orange' : 'bg-orange-500'}`}></div>
            <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Admin Dashboard
            </h1>
          </div>
        </div>

        {/* Right: Status + Theme + Logout */}
        <div className="flex items-center gap-4">
          <span className={`hidden sm:inline text-sm ${isDark ? 'text-text-muted' : 'text-gray-600'}`}>
            Uploads ready
          </span>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded transition-colors ${isDark ? 'bg-dark-card hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun size={20} className={isDark ? 'text-accent-orange' : 'text-gray-800'} />
            ) : (
              <Moon size={20} className={isDark ? 'text-accent-orange' : 'text-gray-800'} />
            )}
          </button>
          <button
            onClick={handleLogout}
            className={`p-2 px-3 rounded text-sm flex items-center gap-1 transition-colors ${
              isDark
                ? 'bg-dark-card text-white hover:bg-gray-700'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
