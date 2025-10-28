import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Trash2, Save, X, Eye, EyeOff } from 'lucide-react'

interface Banner {
  id: number
  title: string
  subtitle: string
  is_active: boolean
  created_at: string
}

export default function BannerManager() {
  const { isDark } = useTheme()
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    is_active: true,
  })

  // Fetch banners
  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    try {
      setLoading(true)
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/banners/admin/all`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      })

      if (!response.ok) throw new Error('Failed to fetch banners')

      const data = await response.json()
      setBanners(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch banners')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const baseUrl = import.meta.env.VITE_API_URL;
  const endpoint = `${baseUrl}/api/banners/admin/update/${editingId}`

      const payload = {
        title: formData.title,
        subtitle: formData.subtitle,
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
        throw new Error(responseData.message || `Failed to update banner: ${response.status}`)
      }

      console.log('✅ Banner updated successfully')
      await fetchBanners()
      resetForm()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      console.error('❌ Error updating banner:', errorMsg)
      setError(errorMsg)
    }
  }

  const handleEdit = (banner: Banner) => {
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle,
      is_active: banner.is_active,
    })
    setEditingId(banner.id)
  }

  const handleActivate = async (id: number) => {
    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/banners/admin/activate/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      })

      if (!response.ok) throw new Error('Failed to activate banner')

      await fetchBanners()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to activate banner')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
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
          Ad Banner Manager
        </h2>
        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage the banner that appears at the top of the homepage. Edit the text that users see.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Banner List */}
      <div className="grid gap-4">
        {banners.length === 0 ? (
          <div className={`p-8 text-center rounded-lg ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              No banners available yet.
            </p>
          </div>
        ) : (
          <>
            {/* Edit Form - Shows when editing */}
            {editingId && (
              <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} border border-blue-500`}>
                <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ✏️ Editing Banner
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Title */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      First Line Text
                    </label>
                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g., Limited period offer"
                      required
                      className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                    />
                  </div>

                  {/* Subtitle */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Second Line Text
                    </label>
                    <input
                      name="subtitle"
                      value={formData.subtitle}
                      onChange={handleInputChange}
                      placeholder="e.g., Flat 30% OFF on Grooming"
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
                      Show banner on frontend
                    </label>
                  </div>

                  {/* Preview */}
                  <div className="mt-4 p-4 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded text-white">
                    <p className="text-sm md:text-base">
                      <span className="text-white/90">{formData.title}</span>
                      {" "}
                      <span className="animate-pulse text-yellow-300 font-semibold">{formData.subtitle}</span>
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

            {/* Banners List */}
            {banners.map((banner: Banner) => (
              <div
                key={banner.id}
                className={`p-6 rounded-lg ${isDark ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'} border ${editingId === banner.id ? 'opacity-50' : ''}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Banner #{banner.id}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${banner.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>
                        {banner.is_active ? (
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
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(banner)}
                      disabled={editingId !== null && editingId !== banner.id}
                      className={`p-2 rounded transition ${editingId === banner.id ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900'} ${editingId !== null && editingId !== banner.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Edit2 size={18} />
                    </button>
                    {!banner.is_active && (
                      <button
                        onClick={() => handleActivate(banner.id)}
                        disabled={editingId !== null}
                        className={`p-2 text-green-500 hover:bg-green-100 dark:hover:bg-green-900 rounded ${editingId !== null ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title="Activate this banner"
                      >
                        <Eye size={18} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Banner Preview */}
                <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-3 rounded text-white mb-4">
                  <p className="text-sm md:text-base">
                    <span className="text-white/90">{banner.title}</span>
                    {" "}
                    <span className="animate-pulse text-yellow-300 font-semibold">{banner.subtitle}</span>
                  </p>
                </div>

                {/* Banner Details */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded ${isDark ? 'bg-dark-sidebar' : 'bg-gray-50'}`}>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>FIRST LINE</p>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{banner.title}</p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>SECOND LINE</p>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{banner.subtitle}</p>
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
