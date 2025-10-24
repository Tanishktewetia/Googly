import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'
import { Edit2, Save, X, Plus, Trash2, ChevronDown, ChevronUp, Upload } from 'lucide-react'
import { uploadImageToSupabase, deleteImageFromSupabase } from '../../utils/supabaseUpload'

interface Stat {
  id: number
  stat_value: string
  stat_label: string
}

interface SpecialService {
  id: number
  title: string
  description: string
  price_range: string
  image_url: string | null
  features: string[]
  status: 'active' | 'coming-soon' | 'inactive'
  order_position: number
}

interface PremiumAddon {
  id: number
  title: string
  description: string
  price: string | null
  status: 'active' | 'coming-soon' | 'inactive'
  order_position: number
}

const API_URL = 'http://localhost:5002/api/services-page'

export default function ServicesPageManager() {
  const { isDark } = useTheme()
  const { showToast } = useToast()

  // State management
  const [stats, setStats] = useState<Stat[]>([])
  const [specialServices, setSpecialServices] = useState<SpecialService[]>([])
  const [premiumAddons, setPremiumAddons] = useState<PremiumAddon[]>([])

  const [editingStatId, setEditingStatId] = useState<number | null>(null)
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null)
  const [editingAddonId, setEditingAddonId] = useState<number | null>(null)
  const [isAddingAddon, setIsAddingAddon] = useState(false)

  const [statForm, setStatForm] = useState<Partial<Stat>>({})
  const [serviceForm, setServiceForm] = useState<Partial<SpecialService>>({})
  const [addonForm, setAddonForm] = useState<Partial<PremiumAddon>>({})

  const [loading, setLoading] = useState(true)
  const [expandedSections, setExpandedSections] = useState({
    stats: true,
    services: true,
    addons: true,
  })

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [serviceImageFile, setServiceImageFile] = useState<File | null>(null)

  // Fetch all data on mount
  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      const [statsRes, servicesRes, addonsRes] = await Promise.all([
        fetch(`${API_URL}/stats`),
        fetch(`${API_URL}/special-services`),
        fetch(`${API_URL}/premium-addons`),
      ])

      const statsData = await statsRes.json()
      const servicesData = await servicesRes.json()
      const addonsData = await addonsRes.json()

      if (statsData.success) setStats(statsData.data)
      if (servicesData.success) setSpecialServices(servicesData.data)
      if (addonsData.success) setPremiumAddons(addonsData.data)
    } catch (err) {
      console.error('Error fetching data:', err)
      showToast('Error fetching data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const showSuccess = (message: string) => showToast(message, 'success')
  const showError = (message: string) => showToast(message, 'error')

  // ============================================================
  // STATS HANDLERS
  // ============================================================

  const handleEditStat = (stat: Stat) => {
    setEditingStatId(stat.id)
    setStatForm(stat)
  }

  const handleSaveStat = async () => {
    if (!editingStatId) return

    try {
      const response = await fetch(`${API_URL}/stats/${editingStatId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(statForm),
      })

      const data = await response.json()

      if (data.success) {
        setStats(stats.map(s => (s.id === editingStatId ? data.data : s)))
        setEditingStatId(null)
        setStatForm({})
        showSuccess('Statistic updated successfully')
      } else {
        showError(data.message || 'Failed to update statistic')
      }
    } catch (err) {
      console.error('Error saving statistic:', err)
      showError('Error saving statistic')
    }
  }

  const handleCancelEditStat = () => {
    setEditingStatId(null)
    setStatForm({})
  }

  // ============================================================
  // SPECIAL SERVICES HANDLERS
  // ============================================================

  const handleEditService = (service: SpecialService) => {
    setEditingServiceId(service.id)
    setServiceForm(service)
    if (service.image_url) {
      setImagePreview(service.image_url)
    }
  }

  const handleServiceImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setServiceImageFile(file)
      const objectUrl = URL.createObjectURL(file)
      setImagePreview(objectUrl)
      return () => URL.revokeObjectURL(objectUrl)
    }
  }

  const handleSaveService = async () => {
    if (!editingServiceId) return

    try {
      let imageUrl = serviceForm.image_url

      // Upload new image if selected
      if (serviceImageFile) {
        // Delete old image if exists
        if (serviceForm.image_url) {
          await deleteImageFromSupabase(serviceForm.image_url)
        }

        imageUrl = await uploadImageToSupabase(serviceImageFile, 'special-services')
      }

      const response = await fetch(`${API_URL}/special-services/${editingServiceId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify({
          ...serviceForm,
          image_url: imageUrl,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSpecialServices(specialServices.map(s => (s.id === editingServiceId ? data.data : s)))
        setEditingServiceId(null)
        setServiceForm({})
        setServiceImageFile(null)
        setImagePreview(null)
        showSuccess('Special service updated successfully')
      } else {
        showError(data.message || 'Failed to update special service')
      }
    } catch (err) {
      console.error('Error saving special service:', err)
      showError('Error saving special service')
    }
  }

  const handleDeleteService = async (id: number) => {
    if (!confirm('Are you sure you want to delete this service?')) return

    try {
      const service = specialServices.find(s => s.id === id)
      if (service?.image_url) {
        await deleteImageFromSupabase(service.image_url)
      }

      const response = await fetch(`${API_URL}/special-services/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setSpecialServices(specialServices.filter(s => s.id !== id))
        showSuccess('Special service deleted successfully')
      } else {
        showError(data.message || 'Failed to delete special service')
      }
    } catch (err) {
      console.error('Error deleting special service:', err)
      showError('Error deleting special service')
    }
  }

  const handleCancelEditService = () => {
    setEditingServiceId(null)
    setServiceForm({})
    setServiceImageFile(null)
    setImagePreview(null)
  }

  // ============================================================
  // PREMIUM ADDONS HANDLERS
  // ============================================================

  const handleAddAddon = () => {
    setIsAddingAddon(true)
    setAddonForm({
      title: '',
      description: '',
      price: '',
      status: 'active',
    })
  }

  const handleEditAddon = (addon: PremiumAddon) => {
    setEditingAddonId(addon.id)
    setAddonForm(addon)
  }

  const handleSaveAddon = async () => {
    if (!addonForm.title || !addonForm.description) {
      showError('Please fill in all required fields')
      return
    }

    try {
      const isNew = !editingAddonId || isAddingAddon

      if (isNew) {
        const response = await fetch(`${API_URL}/premium-addons`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
          body: JSON.stringify(addonForm),
        })

        const data = await response.json()

        if (data.success) {
          setPremiumAddons([...premiumAddons, data.data])
          setIsAddingAddon(false)
          setAddonForm({})
          showSuccess('Premium addon created successfully')
        } else {
          showError(data.message || 'Failed to create premium addon')
        }
      } else {
        const response = await fetch(`${API_URL}/premium-addons/${editingAddonId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
          },
          body: JSON.stringify(addonForm),
        })

        const data = await response.json()

        if (data.success) {
          setPremiumAddons(premiumAddons.map(a => (a.id === editingAddonId ? data.data : a)))
          setEditingAddonId(null)
          setAddonForm({})
          showSuccess('Premium addon updated successfully')
        } else {
          showError(data.message || 'Failed to update premium addon')
        }
      }
    } catch (err) {
      console.error('Error saving premium addon:', err)
      showError('Error saving premium addon')
    }
  }

  const handleDeleteAddon = async (id: number) => {
    if (!confirm('Are you sure you want to delete this addon?')) return

    try {
      const response = await fetch(`${API_URL}/premium-addons/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setPremiumAddons(premiumAddons.filter(a => a.id !== id))
        showSuccess('Premium addon deleted successfully')
      } else {
        showError(data.message || 'Failed to delete premium addon')
      }
    } catch (err) {
      console.error('Error deleting premium addon:', err)
      showError('Error deleting premium addon')
    }
  }

  const handleCancelEditAddon = () => {
    setEditingAddonId(null)
    setIsAddingAddon(false)
    setAddonForm({})
  }

  // ============================================================
  // RENDER
  // ============================================================

  if (loading) {
    return (
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* STATS SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <button
          onClick={() => setExpandedSections({ ...expandedSections, stats: !expandedSections.stats })}
          className="w-full flex items-center justify-between mb-4"
        >
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Service Page Statistics
          </h2>
          {expandedSections.stats ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>

        {expandedSections.stats && (
          <div className="space-y-4">
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Edit the statistics displayed on the services page.
            </p>
            {stats.map((stat) => (
              <div key={stat.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingStatId === stat.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Value
                        </label>
                        <input
                          type="text"
                          value={statForm.stat_value || ''}
                          onChange={(e) => setStatForm({ ...statForm, stat_value: e.target.value })}
                          placeholder="e.g., 8+"
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Label
                        </label>
                        <input
                          type="text"
                          value={statForm.stat_label || ''}
                          onChange={(e) => setStatForm({ ...statForm, stat_label: e.target.value })}
                          placeholder="e.g., Years Experience"
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={handleSaveStat}
                        className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
                      >
                        <Save size={18} /> Save
                      </button>
                      <button
                        onClick={handleCancelEditStat}
                        className={`px-4 py-2 rounded flex items-center gap-2 ${
                          isDark
                            ? 'bg-gray-600 hover:bg-gray-500 text-white'
                            : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                        }`}
                      >
                        <X size={18} /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`text-3xl font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {stat.stat_value}
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {stat.stat_label}
                      </p>
                    </div>
                    <button
                      onClick={() => handleEditStat(stat)}
                      className="px-4 py-2 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700"
                    >
                      <Edit2 size={18} /> Edit
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SPECIAL SERVICES SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <button
          onClick={() => setExpandedSections({ ...expandedSections, services: !expandedSections.services })}
          className="w-full flex items-center justify-between mb-4"
        >
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Special Services
          </h2>
          {expandedSections.services ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>

        {expandedSections.services && (
          <div className="space-y-4">
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Manage your special service offerings.
            </p>
            {specialServices.map((service) => (
              <div key={service.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingServiceId === service.id ? (
                  <ServiceForm
                    service={serviceForm as SpecialService}
                    setService={setServiceForm}
                    imagePreview={imagePreview}
                    onImageChange={handleServiceImageChange}
                    isDark={isDark}
                    onSave={handleSaveService}
                    onCancel={handleCancelEditService}
                  />
                ) : (
                  <div className="flex gap-4">
                    {service.image_url && (
                      <div className="w-24 h-24 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={service.image_url}
                          alt={service.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999" font-family="Arial" font-size="14"%3E No Image%3C/text%3E%3C/svg%3E'
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <h3 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {service.title}
                          </h3>
                          <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {service.description}
                          </p>
                          <p className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Price: {service.price_range}
                          </p>
                          <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                            service.status === 'active'
                              ? 'bg-green-900/50 text-green-400'
                              : service.status === 'coming-soon'
                              ? 'bg-yellow-900/50 text-yellow-400'
                              : 'bg-gray-600 text-gray-300'
                          }`}>
                            {service.status.charAt(0).toUpperCase() + service.status.slice(1).replace('-', ' ')}
                          </span>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => handleEditService(service)}
                            className="px-3 py-2 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700"
                          >
                            <Edit2 size={16} /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteService(service.id)}
                            className="px-3 py-2 bg-red-600 text-white rounded flex items-center gap-2 hover:bg-red-700"
                          >
                            <Trash2 size={16} /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PREMIUM ADDONS SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setExpandedSections({ ...expandedSections, addons: !expandedSections.addons })}
            className="flex items-center gap-2"
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Premium Add-Ons
            </h2>
            {expandedSections.addons ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          <button
            onClick={handleAddAddon}
            className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
          >
            <Plus size={18} /> Add Add-On
          </button>
        </div>

        {expandedSections.addons && (
          <div className="space-y-4">
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Create and manage premium add-on packages.
            </p>

            {isAddingAddon && (
              <div className={`p-6 rounded-lg border-2 border-green-500 ${
                isDark ? 'bg-gray-700' : 'bg-green-50'
              }`}>
                <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Add New Premium Add-On
                </h3>
                <AddonForm
                  addon={addonForm as PremiumAddon}
                  setAddon={setAddonForm}
                  isDark={isDark}
                  onSave={handleSaveAddon}
                  onCancel={handleCancelEditAddon}
                />
              </div>
            )}

            {premiumAddons.map((addon) => (
              <div key={addon.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingAddonId === addon.id ? (
                  <AddonForm
                    addon={addonForm as PremiumAddon}
                    setAddon={setAddonForm}
                    isDark={isDark}
                    onSave={handleSaveAddon}
                    onCancel={handleCancelEditAddon}
                  />
                ) : (
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <h3 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {addon.title}
                      </h3>
                      <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {addon.description}
                      </p>
                      <div className="flex items-center gap-4">
                        {addon.price && (
                          <p className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Price: {addon.price}
                          </p>
                        )}
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                          addon.status === 'active'
                            ? 'bg-green-900/50 text-green-400'
                            : addon.status === 'coming-soon'
                            ? 'bg-yellow-900/50 text-yellow-400'
                            : 'bg-gray-600 text-gray-300'
                        }`}>
                          {addon.status.charAt(0).toUpperCase() + addon.status.slice(1).replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEditAddon(addon)}
                        className="px-3 py-2 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700"
                      >
                        <Edit2 size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteAddon(addon.id)}
                        className="px-3 py-2 bg-red-600 text-white rounded flex items-center gap-2 hover:bg-red-700"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================
// SERVICE FORM COMPONENT
// ============================================================

function ServiceForm({
  service,
  setService,
  imagePreview,
  onImageChange,
  isDark,
  onSave,
  onCancel
}: {
  service: SpecialService
  setService: (service: Partial<SpecialService>) => void
  imagePreview: string | null
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  isDark: boolean
  onSave: () => void
  onCancel: () => void
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Title
          </label>
          <input
            type="text"
            value={service.title || ''}
            onChange={(e) => setService({ ...service, title: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Price Range
          </label>
          <input
            type="text"
            value={service.price_range || ''}
            placeholder="e.g., ₹500 - ₹1000"
            onChange={(e) => setService({ ...service, price_range: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Description
        </label>
        <textarea
          value={service.description || ''}
          onChange={(e) => setService({ ...service, description: e.target.value })}
          rows={4}
          className={`w-full px-3 py-2 rounded border ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Status
        </label>
        <select
          value={service.status || 'active'}
          onChange={(e) => setService({ ...service, status: e.target.value as any })}
          className={`w-full px-3 py-2 rounded border ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="active">Active</option>
          <option value="coming-soon">Coming Soon</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Service Image
        </label>
        {imagePreview && (
          <div className="mb-3 w-40 h-40 rounded overflow-hidden">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <label className={`flex items-center justify-center gap-2 px-4 py-2 rounded border-2 border-dashed cursor-pointer ${
          isDark
            ? 'bg-gray-600 border-gray-500 hover:bg-gray-500'
            : 'bg-gray-50 border-gray-300 hover:bg-gray-100'
        }`}>
          <Upload size={18} />
          <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Upload Image
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={onImageChange}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          onClick={onSave}
          className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
        >
          <Save size={18} /> Save
        </button>
        <button
          onClick={onCancel}
          className={`px-4 py-2 rounded flex items-center gap-2 ${
            isDark
              ? 'bg-gray-600 hover:bg-gray-500 text-white'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          }`}
        >
          <X size={18} /> Cancel
        </button>
      </div>
    </div>
  )
}

// ============================================================
// ADDON FORM COMPONENT
// ============================================================

function AddonForm({
  addon,
  setAddon,
  isDark,
  onSave,
  onCancel
}: {
  addon: PremiumAddon
  setAddon: (addon: Partial<PremiumAddon>) => void
  isDark: boolean
  onSave: () => void
  onCancel: () => void
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Title *
          </label>
          <input
            type="text"
            value={addon.title || ''}
            onChange={(e) => setAddon({ ...addon, title: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Price
          </label>
          <input
            type="text"
            value={addon.price || ''}
            placeholder="e.g., ₹500"
            onChange={(e) => setAddon({ ...addon, price: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Description *
        </label>
        <textarea
          value={addon.description || ''}
          onChange={(e) => setAddon({ ...addon, description: e.target.value })}
          rows={4}
          className={`w-full px-3 py-2 rounded border ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Status
        </label>
        <select
          value={addon.status || 'active'}
          onChange={(e) => setAddon({ ...addon, status: e.target.value as any })}
          className={`w-full px-3 py-2 rounded border ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="active">Active</option>
          <option value="coming-soon">Coming Soon</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          onClick={onSave}
          className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
        >
          <Save size={18} /> Save
        </button>
        <button
          onClick={onCancel}
          className={`px-4 py-2 rounded flex items-center gap-2 ${
            isDark
              ? 'bg-gray-600 hover:bg-gray-500 text-white'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          }`}
        >
          <X size={18} /> Cancel
        </button>
      </div>
    </div>
  )
}
