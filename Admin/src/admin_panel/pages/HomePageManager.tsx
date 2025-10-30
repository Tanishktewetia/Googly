import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'
import { Edit2, Save, X, Plus, Trash2, ChevronDown, ChevronUp, AlertCircle, Check, Upload } from 'lucide-react'
import { uploadImageToSupabase, deleteImageFromSupabase } from '../../utils/supabaseUpload'

interface Stat {
  id: number
  stat_key: string
  label: string
  icon: string
  color: string
  gradient_from: string
  gradient_to: string
}

interface Service {
  id: number
  title: string
  subtitle: string
  description: string
  image_url: string
  icon: string
  old_price: string
  price: string
  display_order: number
  features?: ServiceFeature[]
}

interface ServiceFeature {
  id: number
  service_id: number
  feature_text: string
  display_order: number
}

interface Membership {
  id: number
  title: string
  price: string
  duration: string
  is_popular: boolean
  gradient_from: string
  gradient_to: string
  whatsapp_enabled: boolean
  display_order: number
  features?: MembershipFeature[]
}

interface MembershipFeature {
  id: number
  membership_id: number
  feature_text: string
  display_order: number
}

interface HomePageManagerProps {
  page?: string
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';
const API_URL = `${API_BASE_URL}/api/home-page`;

export default function HomePageManager({ page }: HomePageManagerProps) {
  const { isDark } = useTheme()
  const { showToast } = useToast()

  // State management
  const [stats, setStats] = useState<Stat[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [memberships, setMemberships] = useState<Membership[]>([])

  const [editingStatId, setEditingStatId] = useState<number | null>(null)
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null)
  const [editingMembershipId, setEditingMembershipId] = useState<number | null>(null)
  const [isAddingService, setIsAddingService] = useState(false)

  const [statForm, setStatForm] = useState<Partial<Stat>>({})
  const [serviceForm, setServiceForm] = useState<Partial<Service>>({
    features: []
  })
  const [membershipForm, setMembershipForm] = useState<Partial<Membership>>({
    features: []
  })

  const [loading, setLoading] = useState(true)

  const [expandedSections, setExpandedSections] = useState({
    stats: true,
    services: true,
    memberships: true,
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
      const [statsRes, servicesRes, membershipsRes] = await Promise.all([
        fetch(`${API_URL}/stats`),
        fetch(`${API_URL}/services`),
        fetch(`${API_URL}/memberships`),
      ])

      const statsData = await statsRes.json()
      const servicesData = await servicesRes.json()
      const membershipsData = await membershipsRes.json()

      if (statsData.success) setStats(statsData.data)
      if (servicesData.success) setServices(servicesData.data)
      if (membershipsData.success) setMemberships(membershipsData.data)
    } catch (err) {
      console.error('Error fetching data:', err)
      showToast('Failed to load data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const showSuccess = (msg: string) => {
    showToast(msg, 'success', 3000)
  }

  const showError = (msg: string) => {
    showToast(msg, 'error', 5000)
  }

  // ============================================================
  // STATS HANDLERS
  // ============================================================

  const handleEditStat = (stat: Stat) => {
    setEditingStatId(stat.id)
    setStatForm({ ...stat })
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
        showSuccess('Stat updated successfully')
      } else {
        showError(data.message || 'Failed to update stat')
      }
    } catch (err) {
      console.error('Error saving stat:', err)
      showError('Error saving stat')
    }
  }

  const handleCancelEditStat = () => {
    setEditingStatId(null)
    setStatForm({})
  }

  // ============================================================
  // SERVICES HANDLERS
  // ============================================================

  const handleEditService = (service: Service) => {
    setEditingServiceId(service.id)
    setServiceForm({
      ...service,
      features: (service.features?.map(f => f.feature_text) || []) as any
    })
    setImagePreview(service.image_url)
  }

  const handleAddService = () => {
    setIsAddingService(true)
    setServiceForm({
      title: '',
      subtitle: '',
      description: '',
      image_url: '',
      icon: 'Shield',
      old_price: '',
      price: '',
      features: []
    })
    setImagePreview(null)
    setServiceImageFile(null)
  }

  const handleServiceImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setServiceImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveService = async () => {
    if (!serviceForm.title || !serviceForm.subtitle || !serviceForm.price) {
      showError('Please fill in required fields')
      return
    }

    // Check if image URL or file is provided
    if (!serviceForm.image_url && !serviceImageFile) {
      showError('Please provide either an image URL or upload an image')
      return
    }

    try {
      let imageUrl = serviceForm.image_url

      // If a file was uploaded, upload to Supabase
      if (serviceImageFile) {
        // Delete old image if it exists and is from Supabase
        const oldImageUrl = services.find(s => s.id === editingServiceId)?.image_url
        if (oldImageUrl && oldImageUrl.includes('supabase.co')) {
          try {
            await deleteImageFromSupabase(oldImageUrl)
          } catch (err) {
            console.warn('Could not delete old image:', err)
          }
        }

        // Upload new image to Supabase
        const uploadResult = await uploadImageToSupabase(serviceImageFile, 'landing-page-services')
        imageUrl = uploadResult.publicUrl
      }

      const payload = {
        ...serviceForm,
        image_url: imageUrl,
        features: serviceForm.features || []
      }

      const method = isAddingService ? 'POST' : 'PUT'
      const url = isAddingService ? `${API_URL}/services` : `${API_URL}/services/${editingServiceId}`

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (data.success) {
        if (isAddingService) {
          setServices([...services, data.data])
          setIsAddingService(false)
          showSuccess('Service created successfully')
        } else {
          setServices(services.map(s => (s.id === editingServiceId ? data.data : s)))
          setEditingServiceId(null)
          showSuccess('Service updated successfully')
        }
        setServiceForm({})
        setImagePreview(null)
        setServiceImageFile(null)
      } else {
        showError(data.message || 'Failed to save service')
      }
    } catch (err) {
      console.error('Error saving service:', err)
      showError(`Error saving service: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  const handleDeleteService = async (id: number) => {
    if (!confirm('Are you sure you want to delete this service?')) return

    try {
      const response = await fetch(`${API_URL}/services/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setServices(services.filter(s => s.id !== id))
        showSuccess('Service deleted successfully')
      } else {
        showError(data.message || 'Failed to delete service')
      }
    } catch (err) {
      console.error('Error deleting service:', err)
      showError('Error deleting service')
    }
  }

  const handleCancelEditService = () => {
    setEditingServiceId(null)
    setIsAddingService(false)
    setServiceForm({})
    setImagePreview(null)
    setServiceImageFile(null)
  }

  const handleAddFeature = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      const newFeatures = [...(serviceForm.features || []), e.currentTarget.value]
      setServiceForm({ ...serviceForm, features: newFeatures as any })
      e.currentTarget.value = ''
    }
  }

  const handleRemoveFeature = (index: number) => {
    const newFeatures = (serviceForm.features || []).filter((_, i) => i !== index)
    setServiceForm({ ...serviceForm, features: newFeatures })
  }

  // ============================================================
  // MEMBERSHIPS HANDLERS
  // ============================================================

  const handleEditMembership = (membership: Membership) => {
    setEditingMembershipId(membership.id)
    setMembershipForm({
      ...membership,
      features: (membership.features?.map(f => f.feature_text) || []) as any
    })
  }

  const handleSaveMembership = async () => {
    if (!editingMembershipId) return

    try {
      const payload = {
        ...membershipForm,
        features: membershipForm.features || []
      }

      const response = await fetch(`${API_URL}/memberships/${editingMembershipId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (data.success) {
        setMemberships(memberships.map(m => (m.id === editingMembershipId ? data.data : m)))
        setEditingMembershipId(null)
        showSuccess('Membership updated successfully')
      } else {
        showError(data.message || 'Failed to update membership')
      }
    } catch (err) {
      console.error('Error saving membership:', err)
      showError('Error saving membership')
    }
  }

  const handleCancelEditMembership = () => {
    setEditingMembershipId(null)
    setMembershipForm({})
  }

  const handleAddMembershipFeature = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      const newFeatures = [...(membershipForm.features || []), e.currentTarget.value]
      setMembershipForm({ ...membershipForm, features: newFeatures as any })
      e.currentTarget.value = ''
    }
  }

  const handleRemoveMembershipFeature = (index: number) => {
    const newFeatures = (membershipForm.features || []).filter((_, i) => i !== index)
    setMembershipForm({ ...membershipForm, features: newFeatures })
  }

  // ============================================================
  // RENDER
  // ============================================================

  if (loading) {
    return (
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Toast notifications are now handled by ToastProvider - no need for inline alerts */}

      {/* STATS SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <button
          onClick={() => setExpandedSections({ ...expandedSections, stats: !expandedSections.stats })}
          className="w-full flex items-center justify-between mb-4"
        >
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Page Statistics
          </h2>
          {expandedSections.stats ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>

        {expandedSections.stats && (
          <div className="space-y-4">
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Edit the statistics displayed on the home page. You cannot delete statistics.
            </p>
            {stats.map((stat) => (
              <div key={stat.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingStatId === stat.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Label
                        </label>
                        <input
                          type="text"
                          value={statForm.label || ''}
                          onChange={(e) => setStatForm({ ...statForm, label: e.target.value })}
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Color
                        </label>
                        <input
                          type="text"
                          value={statForm.color || ''}
                          placeholder="e.g., red, blue"
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                          onChange={(e) => setStatForm({ ...statForm, color: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Gradient From
                        </label>
                        <input
                          type="text"
                          value={statForm.gradient_from || ''}
                          placeholder="e.g., pink-500"
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                          onChange={(e) => setStatForm({ ...statForm, gradient_from: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                          Gradient To
                        </label>
                        <input
                          type="text"
                          value={statForm.gradient_to || ''}
                          placeholder="e.g., rose-500"
                          className={`w-full px-3 py-2 rounded border ${
                            isDark
                              ? 'bg-gray-600 border-gray-500 text-white'
                              : 'bg-white border-gray-300 text-gray-900'
                          }`}
                          onChange={(e) => setStatForm({ ...statForm, gradient_to: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 justify-end">
                      <button
                        onClick={handleSaveStat}
                        className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center sm:justify-start"
                      >
                        <Save size={18} /> Save
                      </button>
                      <button
                        onClick={handleCancelEditStat}
                        className={`px-4 py-2 rounded flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start ${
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
                      <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {stat.label}
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Key: {stat.stat_key} | Icon: {stat.icon}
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

      {/* SERVICES SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setExpandedSections({ ...expandedSections, services: !expandedSections.services })}
            className="flex items-center gap-2"
          >
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Services
            </h2>
            {expandedSections.services ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          <button
            onClick={handleAddService}
            className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
          >
            <Plus size={18} /> Add Service
          </button>
        </div>

        {expandedSections.services && (
          <div className="space-y-4">
            {isAddingService && (
              <div className={`p-6 rounded-lg border-2 border-green-500 ${
                isDark ? 'bg-gray-700' : 'bg-green-50'
              }`}>
                <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Add New Service
                </h3>
                <ServiceForm
                  service={serviceForm as Service}
                  setService={setServiceForm}
                  imagePreview={imagePreview}
                  onImageChange={handleServiceImageChange}
                  onAddFeature={handleAddFeature}
                  onRemoveFeature={handleRemoveFeature}
                  isDark={isDark}
                  onSave={handleSaveService}
                  onCancel={handleCancelEditService}
                />
              </div>
            )}

            {services.map((service) => (
              <div key={service.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingServiceId === service.id ? (
                  <ServiceForm
                    service={serviceForm as Service}
                    setService={setServiceForm}
                    imagePreview={imagePreview}
                    onImageChange={handleServiceImageChange}
                    onAddFeature={handleAddFeature}
                    onRemoveFeature={handleRemoveFeature}
                    isDark={isDark}
                    onSave={handleSaveService}
                    onCancel={handleCancelEditService}
                  />
                ) : (
                  <div className="flex flex-col md:flex-row gap-4">
                    {service.image_url && (
                      <div className="w-full md:w-24 h-48 md:h-24 rounded overflow-hidden flex-shrink-0">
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
                      <h3 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {service.title}
                      </h3>
                      <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {service.subtitle}
                      </p>
                      <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {service.old_price} → {service.price}
                      </p>
                      {service.features && service.features.length > 0 && (
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          <strong>Features:</strong> {service.features.map(f => f.feature_text).join(', ')}
                        </div>
                      )}
                      <div className="flex flex-col sm:flex-row gap-2 mt-3">
                        <button
                          onClick={() => handleEditService(service)}
                          className="px-3 py-2 bg-blue-600 text-white rounded flex items-center justify-center gap-2 hover:bg-blue-700"
                        >
                          <Edit2 size={16} /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="px-3 py-2 bg-red-600 text-white rounded flex items-center justify-center gap-2 hover:bg-red-700"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MEMBERSHIPS SECTION */}
      <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <button
          onClick={() => setExpandedSections({ ...expandedSections, memberships: !expandedSections.memberships })}
          className="w-full flex items-center justify-between mb-4"
        >
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Membership Plans
          </h2>
          {expandedSections.memberships ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>

        {expandedSections.memberships && (
          <div className="space-y-4">
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Edit text and button links for membership plans.
            </p>
            {memberships.map((membership) => (
              <div key={membership.id} className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-gray-700 border-gray-600'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                {editingMembershipId === membership.id ? (
                  <MembershipForm
                    membership={membershipForm as Membership}
                    setMembership={setMembershipForm}
                    onAddFeature={handleAddMembershipFeature}
                    onRemoveFeature={handleRemoveMembershipFeature}
                    isDark={isDark}
                    onSave={handleSaveMembership}
                    onCancel={handleCancelEditMembership}
                  />
                ) : (
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-grow">
                      <h3 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {membership.title}
                      </h3>
                      <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {membership.price} - {membership.duration}
                        {membership.is_popular && ' ⭐ Popular'}
                      </p>
                      {membership.features && membership.features.length > 0 && (
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          <strong>Features:</strong> {membership.features.map(f => f.feature_text).join(', ')}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleEditMembership(membership)}
                      className="px-4 py-2 bg-blue-600 text-white rounded flex items-center justify-center gap-2 hover:bg-blue-700 w-full md:w-auto"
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
  onAddFeature,
  onRemoveFeature,
  isDark,
  onSave,
  onCancel
}: {
  service: Service
  setService: (service: Partial<Service>) => void
  imagePreview: string | null
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onAddFeature: (e: React.KeyboardEvent<HTMLInputElement>) => void
  onRemoveFeature: (index: number) => void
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
            Subtitle
          </label>
          <input
            type="text"
            value={service.subtitle || ''}
            onChange={(e) => setService({ ...service, subtitle: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Old Price
          </label>
          <input
            type="text"
            value={service.old_price || ''}
            placeholder="₹999"
            onChange={(e) => setService({ ...service, old_price: e.target.value })}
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
            value={service.price || ''}
            placeholder="₹699"
            onChange={(e) => setService({ ...service, price: e.target.value })}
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
          rows={3}
          className={`w-full px-3 py-2 rounded border ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Service Image URL (Unsplash or External Link)
        </label>
        <input
          type="url"
          value={service.image_url || ''}
          placeholder="https://images.unsplash.com/... or any image URL"
          onChange={(e) => {
            setService({ ...service, image_url: e.target.value })
          }}
          className={`w-full px-3 py-2 rounded border mb-3 ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />

        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Or Upload Image to Supabase Storage (services-photos bucket)
        </label>
        {imagePreview && (
          <div className="mb-2 w-32 h-32 rounded overflow-hidden border-2 border-green-500">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={onImageChange}
          className={`block w-full text-sm ${
            isDark
              ? 'text-gray-300 file:bg-gray-600 file:text-white'
              : 'text-gray-500 file:bg-gray-200 file:text-gray-700'
          }`}
        />
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          📤 Upload a new file to replace the image in Supabase, or paste an image URL above
        </p>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Features (Press Enter to add)
        </label>
        <input
          type="text"
          onKeyDown={onAddFeature}
          placeholder="Enter feature and press Enter"
          className={`w-full px-3 py-2 rounded border mb-2 ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
        <div className="space-y-2">
          {(service.features || []).map((feature: any, idx) => (
            <div key={idx} className={`p-2 rounded flex items-center justify-between ${
              isDark ? 'bg-gray-600' : 'bg-gray-100'
            }`}>
              <span>{typeof feature === 'string' ? feature : feature.feature_text}</span>
              <button
                type="button"
                onClick={() => onRemoveFeature(idx)}
                className="text-red-600 hover:text-red-800"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 justify-end">
        <button
          onClick={onSave}
          className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center sm:justify-start"
        >
          <Save size={18} /> Save
        </button>
        <button
          onClick={onCancel}
          className={`px-4 py-2 rounded flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start ${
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
// MEMBERSHIP FORM COMPONENT
// ============================================================

function MembershipForm({
  membership,
  setMembership,
  onAddFeature,
  onRemoveFeature,
  isDark,
  onSave,
  onCancel
}: {
  membership: Membership
  setMembership: (membership: Partial<Membership>) => void
  onAddFeature: (e: React.KeyboardEvent<HTMLInputElement>) => void
  onRemoveFeature: (index: number) => void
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
            value={membership.title || ''}
            onChange={(e) => setMembership({ ...membership, title: e.target.value })}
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
            value={membership.price || ''}
            onChange={(e) => setMembership({ ...membership, price: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Duration
          </label>
          <input
            type="text"
            value={membership.duration || ''}
            onChange={(e) => setMembership({ ...membership, duration: e.target.value })}
            className={`w-full px-3 py-2 rounded border ${
              isDark
                ? 'bg-gray-600 border-gray-500 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            Is Popular?
          </label>
          <input
            type="checkbox"
            checked={membership.is_popular || false}
            onChange={(e) => setMembership({ ...membership, is_popular: e.target.checked })}
            className="w-5 h-5 rounded"
          />
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
          Features (Press Enter to add)
        </label>
        <input
          type="text"
          onKeyDown={onAddFeature}
          placeholder="Enter feature and press Enter"
          className={`w-full px-3 py-2 rounded border mb-2 ${
            isDark
              ? 'bg-gray-600 border-gray-500 text-white'
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
        <div className="space-y-2">
          {(membership.features || []).map((feature: any, idx) => (
            <div key={idx} className={`p-2 rounded flex items-center justify-between ${
              isDark ? 'bg-gray-600' : 'bg-gray-100'
            }`}>
              <span>{typeof feature === 'string' ? feature : feature.feature_text}</span>
              <button
                type="button"
                onClick={() => onRemoveFeature(idx)}
                className="text-red-600 hover:text-red-800"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 justify-end">
        <button
          onClick={onSave}
          className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center sm:justify-start"
        >
          <Save size={18} /> Save
        </button>
        <button
          onClick={onCancel}
          className={`px-4 py-2 rounded flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start ${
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
