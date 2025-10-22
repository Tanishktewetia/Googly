import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login'
import AdminPanel from './AdminPanel'
import { ThemeProvider } from './contexts/ThemeContext'

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/admin-panel" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-panel/*" element={<AdminPanel />} />
      </Routes>
    </ThemeProvider>
  )
}
