import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminPanel() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-semibold text-gray-800">Admin Panel</div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 hidden sm:block">Admin User</div>
            <button
              onClick={() => navigate('/')}
              className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded-md hover:bg-red-100 transition-shadow shadow-sm"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 bg-white rounded-lg shadow p-4">
          <nav className="space-y-2 text-sm text-gray-700">
            <div className="font-medium mb-2">Navigation</div>
            <div className="px-3 py-2 rounded hover:bg-gray-50">Dashboard</div>
            <div className="px-3 py-2 rounded hover:bg-gray-50">Users</div>
            <div className="px-3 py-2 rounded hover:bg-gray-50">Settings</div>
          </nav>
        </aside>

        <main className="md:col-span-3 bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to the Admin Panel</h2>
          <p className="text-gray-600">This is a minimal dashboard layout. Add your widgets and content here.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-indigo-50 to-white shadow">
              <div className="text-sm text-gray-500">Quick Stats</div>
              <div className="text-3xl font-bold text-gray-800 mt-2">—</div>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-white shadow">
              <div className="text-sm text-gray-500">Active Users</div>
              <div className="text-3xl font-bold text-gray-800 mt-2">—</div>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-50 to-white shadow">
              <div className="text-sm text-gray-500">Notifications</div>
              <div className="text-3xl font-bold text-gray-800 mt-2">—</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
