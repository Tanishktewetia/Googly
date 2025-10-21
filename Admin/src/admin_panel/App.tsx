import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './Login'
import AdminPanel from './AdminPanel'
import { AuthProvider, RequireAuth } from './contexts/AuthContext'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/admin-panel"
          element={
            <RequireAuth>
              <AdminPanel />
            </RequireAuth>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
