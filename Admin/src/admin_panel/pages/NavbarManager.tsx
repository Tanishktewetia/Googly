// API base URL setup
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';
import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Save, X, Eye, EyeOff } from 'lucide-react'

interface NavbarConfig {
  id: number
  phone_number: string
  is_active: boolean
  created_at: string
}

export default function NavbarManager() {
  const { isDark } = useTheme()
  const [configs, setConfigs] = useState<NavbarConfig[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    phone_number: '',
    is_active: true,
  })

  // Fetch configs
  useEffect(() => {
    fetchConfigs()
  }, [])

  const fetchConfigs = async () => {
    try {
      setLoading(true)
  const response = await fetch(`${API_BASE_URL}/api/navbars/admin/all`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      })

      if (!response.ok) throw new Error('Failed to fetch navbar configs')

      const data = await response.json()
      setConfigs(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch navbar configs')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      setError(null)

      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) {
        throw new Error('Admin token not found. Please login again.')
      }

      if (!formData.phone_number) {
        throw new Error('Phone number is required')
      }

  const endpoint = `${API_BASE_URL}/api/navbars/admin/update/${editingId}`

      const payload = {
        phone_number: formData.phone_number,
        is_active: formData.is_active,
      }

      console.log('📤 Sending update request to:', endpoint)
      console.log('📦 Payload:', JSON.stringify(payload, null, 2))

      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(payload)
      })

      const responseData = await response.json()

      if (!response.ok) {
        throw new Error(responseData.message || `Failed to update navbar config: ${response.status}`)
      }

      console.log('✅ Navbar config updated successfully')
      await fetchConfigs()
      resetForm()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      console.error('❌ Error updating navbar config:', errorMsg)
      setError(errorMsg)
    }
  }

  const handleEdit = (config: NavbarConfig) => {
    setFormData({
      phone_number: config.phone_number,
      is_active: config.is_active,
    })
    setEditingId(config.id)
  }

  const resetForm = () => {
    setFormData({
      phone_number: '',
      is_active: true,
    })
    setEditingId(null)
  }

  if (loading) {
    return (
      <div className={`p-6 rounded-lg ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Navbar Phone Number Manager
        </h2>
        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage the phone number displayed in the navigation bar header.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Config List */}
      <div className="grid gap-4">
        {configs.length === 0 ? (
          <div className={`p-8 text-center rounded-lg ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              No navbar configurations available.
            </p>
          </div>
        ) : (
          <>
            {/* Edit Form - Shows when editing */}
            {editingId && (
              <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} border border-blue-500`}>
                <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ✏️ Editing Navbar Phone Number
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Phone Number */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Phone Number
                    </label>
                    <input
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      placeholder="e.g., +91 8265838679"
                      required
                      className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                    />
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={formData.is_active}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <label className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Show phone number in navbar
                    </label>
                  </div>

                  {/* Preview */}
                  <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded">
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="font-semibold">Preview:</span> {formData.phone_number}
                    </p>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 flex-1"
                    >
                      <Save size={18} />
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => resetForm()}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Configs List */}
            {configs.map((config: NavbarConfig) => (
              <div
                key={config.id}
                className={`p-6 rounded-lg ${isDark ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'} border ${editingId === config.id ? 'opacity-50' : ''}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Navbar Config #{config.id}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${config.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>
                        {config.is_active ? (
                          <>
                            <Eye size={14} />
                            Active
                          </>
                        ) : (
                          <>
                            <EyeOff size={14} />
                            Inactive
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleEdit(config)}
                    disabled={editingId !== null && editingId !== config.id}
                    className={`p-2 rounded transition ${editingId === config.id ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900'} ${editingId !== null && editingId !== config.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Edit2 size={18} />
                  </button>
                </div>

                {/* Config Details */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded ${isDark ? 'bg-dark-sidebar' : 'bg-gray-50'}`}>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>PHONE NUMBER</p>
                    <p className={`text-lg font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{config.phone_number}</p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>CREATED AT</p>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {new Date(config.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
