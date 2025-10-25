import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login'
import AdminPanel from './AdminPanel'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ToastProvider } from './contexts/ToastContext'

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  console.log('🔐 ProtectedRoute check:', isAuthenticated)

  if (isAuthenticated === null) {
    // Loading state
    console.log('⏳ Auth still loading...')
    return (
      <div className="min-h-screen w-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    console.log('❌ Not authenticated, redirecting to login')
    return <Navigate to="/login" replace />
  }

  console.log('✅ Authenticated, showing admin panel')
  return (
    <>
      {children}
    </>
  )
  // TODO: Re-enable InactivityProvider after fixing state update issue
  // return (
  //   <InactivityProvider>
  //     {children}
  //   </InactivityProvider>
  // )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin-panel" replace />} />
      <Route path="/login" element={<Login />} />
      <Route 
        path="/admin-panel/*" 
        element={
          <ProtectedRoute>
            <AdminPanel />
          </ProtectedRoute>
        } 
      />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
