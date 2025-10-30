// API base URL setup
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';
import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Trash2, Save, X } from 'lucide-react'

interface DealItem {
  text: string
}

interface Deal {
  id: number
  title: string
  description: string
  discount_percentage: number
  main_text: string
  items: DealItem[]
  cta_text: string
  footer_text: string
  is_active: boolean
  created_at: string
}

export default function DealsManager() {
  const { isDark } = useTheme()
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discount_percentage: '',
    main_text: '',
    items: [{ text: '' }],
    cta_text: 'Book Now & Save 30%',
    footer_text: '*Offer valid for new and existing customers. T&C apply.',
    is_active: true,
  })

  // Fetch deals
  useEffect(() => {
    fetchDeals()
  }, [])

  const fetchDeals = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/api/deals/admin/all`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      })
      
      if (!response.ok) throw new Error('Failed to fetch deals')
      
      const data = await response.json()
      setDeals(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch deals')
    } finally {
      setLoading(false)
    }
  }

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { text: '' }]
    }))
  }

  const handleRemoveItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_: any, i: number) => i !== index)
    }))
  }

  const handleItemChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item: any, i: number) => 
        i === index ? { text: value } : item
      )
    }))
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
      setError(null) // Clear previous errors
      
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) {
        throw new Error('Admin token not found. Please login again.')
      }
      
  const endpoint = `${API_BASE_URL}/api/deals/admin/update/${editingId}`
      
      const payload = {
        title: formData.title,
        description: formData.description,
        discount_percentage: parseInt(formData.discount_percentage as any),
        main_text: formData.main_text,
        items: formData.items,
        cta_text: formData.cta_text,
        footer_text: formData.footer_text,
        is_active: formData.is_active,
      }
      
      console.log('📤 Sending update request to:', endpoint)
      console.log('📦 Payload:', JSON.stringify(payload, null, 2))
      console.log('🔐 Token exists:', !!adminToken)
      
      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(payload)
      })

      const responseData = await response.json()
      console.log('📥 Response status:', response.status)
      console.log('📥 Response data:', responseData)

      if (!response.ok) {
        throw new Error(responseData.message || `Failed to update deal: ${response.status} ${response.statusText}`)
      }

      console.log('✅ Deal updated successfully')
      await fetchDeals()
      resetForm()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      console.error('❌ Error updating deal:', errorMsg)
      setError(errorMsg)
    }
  }

  const handleEdit = (deal: Deal) => {
    setFormData({
      title: deal.title,
      description: deal.description,
      discount_percentage: deal.discount_percentage.toString(),
      main_text: deal.main_text,
      items: deal.items || [{ text: '' }],
      cta_text: deal.cta_text,
      footer_text: deal.footer_text,
      is_active: deal.is_active,
    })
    setEditingId(deal.id)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this deal?')) return

    try {
  const response = await fetch(`${API_BASE_URL}/api/deals/admin/delete/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      })

      if (!response.ok) throw new Error('Failed to delete deal')

      await fetchDeals()
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete deal')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      discount_percentage: '',
      main_text: '',
      items: [{ text: '' }],
      cta_text: 'Book Now & Save 30%',
      footer_text: '*Offer valid for new and existing customers. T&C apply.',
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
          Manage Deals Popup
        </h2>
        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Edit existing deals to update the popup content displayed on the frontend. You can modify text, discount percentages, items, and active status.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Deals List - Edit Only */}
      <div className="grid gap-4">
        {deals.length === 0 ? (
          <div className={`p-8 text-center rounded-lg ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              No deals available yet. Please create deals in the database first.
            </p>
          </div>
        ) : (
          <>
            {/* Edit Form - Shows when editing */}
            {editingId && (
              <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} border border-blue-500`}>
                <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ✏️ Editing Deal
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Title */}
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Title
                      </label>
                      <input
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        placeholder="e.g., Grooming Services"
                        required
                        className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Description
                      </label>
                      <input
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="e.g., All grooming packages"
                        required
                        className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                      />
                    </div>

                    {/* Discount Percentage */}
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Discount Percentage
                      </label>
                      <input
                        type="number"
                        name="discount_percentage"
                        value={formData.discount_percentage}
                        onChange={handleInputChange}
                        placeholder="30"
                        required
                        className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                      />
                    </div>

                    {/* Main Text */}
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Main Text
                      </label>
                      <input
                        name="main_text"
                        value={formData.main_text}
                        onChange={handleInputChange}
                        placeholder="e.g., On all grooming services"
                        required
                        className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                      />
                    </div>
                  </div>

                  {/* CTA Text */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Call-to-Action Button Text
                    </label>
                    <input
                      name="cta_text"
                      value={formData.cta_text}
                      onChange={handleInputChange}
                      placeholder="Book Now & Save 30%"
                      className={`w-full px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                    />
                  </div>

                  {/* Deal Items */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Deal Items (one per line)
                      </label>
                      <button
                        type="button"
                        onClick={handleAddItem}
                        className="text-sm text-orange-500 hover:text-orange-600"
                      >
                        + Add Item
                      </button>
                    </div>
                    <div className="space-y-2">
                      {formData.items.map((item: any, index: number) => (
                        <div key={index} className="flex gap-2">
                          <input
                            value={item.text}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleItemChange(index, e.target.value)}
                            placeholder={`Item ${index + 1}`}
                            className={`flex-1 px-3 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-orange-500 ${isDark ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                          />
                          {formData.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(index)}
                              className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                            >
                              <Trash2 size={18} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Text */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Footer Text
                    </label>
                    <textarea
                      name="footer_text"
                      value={formData.footer_text}
                      onChange={handleInputChange}
                      placeholder="*Offer valid for new and existing customers. T&C apply."
                      rows={2}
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
                      Active (show on frontend)
                    </label>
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

            {/* Deals List */}
            {deals.map((deal: Deal) => (
              <div
                key={deal.id}
                className={`p-6 rounded-lg ${isDark ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'} border ${editingId === deal.id ? 'opacity-50' : ''}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {deal.title}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded ${deal.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>
                        {deal.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{deal.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(deal)}
                      disabled={editingId !== null && editingId !== deal.id}
                      className={`p-2 rounded transition ${editingId === deal.id ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900'} ${editingId !== null && editingId !== deal.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(deal.id)}
                      disabled={editingId !== null}
                      className={`p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded ${editingId !== null ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded ${isDark ? 'bg-dark-sidebar' : 'bg-gray-50'}`}>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>DISCOUNT</p>
                    <p className={`text-2xl font-bold ${isDark ? 'text-accent-orange' : 'text-orange-600'}`}>
                      {deal.discount_percentage}%
                    </p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>MAIN TEXT</p>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{deal.main_text}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>ITEMS</p>
                    <ul className={`space-y-1 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {deal.items?.map((item: DealItem, idx: number) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-orange-500">•</span>
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`mt-4 p-3 rounded text-xs ${isDark ? 'bg-dark-sidebar text-gray-400' : 'bg-gray-50 text-gray-600'}`}>
                  <p className="font-semibold mb-1">CTA: {deal.cta_text}</p>
                  <p className="italic">{deal.footer_text}</p>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
