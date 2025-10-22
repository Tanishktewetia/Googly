import React, { createContext, useContext, useState, useEffect } from 'react'

interface ThemeContextType {
  isDark: boolean
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem('admin-theme')
      if (!stored) return true
      const parsed = JSON.parse(stored)
      return typeof parsed === 'boolean' ? parsed : true
    } catch (e) {
      // If there's any error parsing, default to true and clear the bad value
      localStorage.removeItem('admin-theme')
      return true
    }
  })

  useEffect(() => {
    localStorage.setItem('admin-theme', JSON.stringify(isDark))
    const html = document.documentElement
    if (isDark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark((prev: boolean) => !prev)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
