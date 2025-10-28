import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Save, X, Plus, Trash2, ChevronDown, ChevronUp, AlertCircle, Check } from 'lucide-react'

interface ContactMethod {
  id: number
  method_type: string
  title: string
  primary_text: string
  secondary_text: string
  tertiary_text: string
  button_text: string
  button_link: string
  icon_color: string
  display_order: number
  is_active: boolean
}

interface Hour {
  id: number
  day: string
  opening_time: string
  closing_time: string
  status: string
  display_order: number
  is_active: boolean
}

interface QuickFact {
  id: number
  fact_text: string
  icon_name: string
  display_order: number
  is_active: boolean
}

interface LocationInfo {
  id: number
  address_line1: string
  address_line2: string
  address_line3: string
  phone_number: string
  directions_url: string
  latitude: number
  longitude: number
  is_active: boolean
}

interface FAQ {
  id: number
  question: string
  answer: string
  display_order: number
  is_active: boolean
}

export default function ContactUsManager() {
  const { isDark } = useTheme()

  // State management
  const [methods, setMethods] = useState<ContactMethod[]>([])
  const [hours, setHours] = useState<Hour[]>([])
  const [quickFacts, setQuickFacts] = useState<QuickFact[]>([])
  const [location, setLocation] = useState<LocationInfo | null>(null)
  const [faqs, setFaqs] = useState<FAQ[]>([])

  const [editingMethodId, setEditingMethodId] = useState<number | null>(null)
  const [editingHourId, setEditingHourId] = useState<number | null>(null)
  const [editingFactId, setEditingFactId] = useState<number | null>(null)
  const [editingLocationId, setEditingLocationId] = useState<number | null>(null)
  const [editingFaqId, setEditingFaqId] = useState<number | null>(null)
  const [isAddingFaq, setIsAddingFaq] = useState(false)

  const [methodForm, setMethodForm] = useState<Partial<ContactMethod>>({})
  const [hourForm, setHourForm] = useState<Partial<Hour>>({})
  const [factForm, setFactForm] = useState<Partial<QuickFact>>({})
  const [locationForm, setLocationForm] = useState<Partial<LocationInfo>>({})
  const [faqForm, setFaqForm] = useState<Partial<FAQ>>({})

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const [expandedSections, setExpandedSections] = useState({
    methods: true,
    hours: true,
    facts: true,
    location: true,
    faq: true,
  })

  // Fetch all data on mount
  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/all`)
      const data = await response.json()

      if (data.success && data.data) {
        setMethods(data.data.methods || [])
        setHours(data.data.hours || [])
        setQuickFacts(data.data.quickFacts || [])
        setLocation(data.data.location || null)
        setFaqs(data.data.faq || [])
      }
      setError(null)
    } catch (err) {
      console.error('Error fetching data:', err)
      setError('Failed to load contact data')
    } finally {
      setLoading(false)
    }
  }

  const showSuccess = (msg: string) => {
    setSuccess(msg)
    setTimeout(() => setSuccess(null), 3000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, setter: any) => {
    const { name, value } = e.target
    setter((prev: any) => ({
      ...prev,
      [name]: value
    }))
  }

  // ============================================================
  // CONTACT METHODS - EDIT ONLY
  // ============================================================

  const startEditMethod = (method: ContactMethod) => {
    setEditingMethodId(method.id)
    setMethodForm(method)
  }

  const handleUpdateMethod = async () => {
    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/methods/${editingMethodId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(methodForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to update method')

      showSuccess('Contact method updated successfully')
      await fetchAllData()
      setEditingMethodId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  // ============================================================
  // HOURS OF OPERATION - EDIT ONLY
  // ============================================================

  const startEditHour = (hour: Hour) => {
    setEditingHourId(hour.id)
    setHourForm(hour)
  }

  const handleUpdateHour = async () => {
    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/hours/${editingHourId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(hourForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to update hours')

      showSuccess('Hours updated successfully')
      await fetchAllData()
      setEditingHourId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  // ============================================================
  // QUICK FACTS - EDIT ONLY
  // ============================================================

  const startEditFact = (fact: QuickFact) => {
    setEditingFactId(fact.id)
    setFactForm(fact)
  }

  const handleUpdateFact = async () => {
    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/quick-facts/${editingFactId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(factForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to update quick fact')

      showSuccess('Quick fact updated successfully')
      await fetchAllData()
      setEditingFactId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  // ============================================================
  // LOCATION INFO - EDIT ONLY
  // ============================================================

  const startEditLocation = () => {
    if (location) {
      setEditingLocationId(location.id)
      setLocationForm(location)
    }
  }

  const handleUpdateLocation = async () => {
    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/location/${editingLocationId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(locationForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to update location')

      showSuccess('Location updated successfully')
      await fetchAllData()
      setEditingLocationId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  // ============================================================
  // FAQ - FULL CRUD
  // ============================================================

  const startAddFaq = () => {
    setFaqForm({ question: '', answer: '', display_order: faqs.length + 1 })
    setIsAddingFaq(true)
  }

  const handleAddFaq = async () => {
    try {
      if (!faqForm.question || !faqForm.answer) {
        throw new Error('Question and answer are required')
      }

      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/faq`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(faqForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to create FAQ')

      showSuccess('FAQ created successfully')
      await fetchAllData()
      setIsAddingFaq(false)
      setFaqForm({})
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed')
    }
  }

  const startEditFaq = (faq: FAQ) => {
    setEditingFaqId(faq.id)
    setFaqForm(faq)
  }

  const handleUpdateFaq = async () => {
    try {
      if (!faqForm.question || !faqForm.answer) {
        throw new Error('Question and answer are required')
      }

      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/faq/${editingFaqId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(faqForm)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to update FAQ')

      showSuccess('FAQ updated successfully')
      await fetchAllData()
      setEditingFaqId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  const handleDeleteFaq = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return

    try {
      const adminToken = localStorage.getItem('adminToken')
      if (!adminToken) throw new Error('Admin token not found. Please login again.')

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/contact/faq/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to delete FAQ')

      showSuccess('FAQ deleted successfully')
      await fetchAllData()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed')
    }
  }

  // UI Classes
  const bgClass = isDark ? 'bg-slate-800' : 'bg-white'
  const textClass = isDark ? 'text-slate-100' : 'text-slate-900'
  const borderClass = isDark ? 'border-slate-700' : 'border-slate-200'
  const inputBgClass = isDark ? 'bg-slate-700 text-slate-100' : 'bg-slate-50 text-slate-900'

  if (loading) {
    return (
      <div className={`flex justify-center items-center min-h-screen ${bgClass}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className={textClass}>Loading contact data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${bgClass} p-4 md:p-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl font-bold ${textClass} mb-2`}>Contact Page Manager</h1>
          <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
            Manage contact methods, hours, quick facts, location info, and FAQ
          </p>
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-lg flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-green-500">{success}</p>
          </div>
        )}

        {/* Section 1: Contact Methods - EDIT ONLY */}
        <div className={`mb-8 border ${borderClass} rounded-lg overflow-hidden`}>
          <button
            onClick={() => setExpandedSections(prev => ({ ...prev, methods: !prev.methods }))}
            className={`w-full p-4 flex items-center justify-between ${isDark ? 'bg-slate-700' : 'bg-slate-100'} hover:${isDark ? 'bg-slate-600' : 'bg-slate-200'} transition`}
          >
            <h2 className={`text-xl font-semibold ${textClass}`}>1. Contact Methods (Edit Only)</h2>
            {expandedSections.methods ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expandedSections.methods && (
            <div className="p-6 space-y-6">
              {methods.map((method) => (
                <div key={method.id} className={`border ${borderClass} rounded-lg p-4`}>
                  {editingMethodId === method.id ? (
                    <>
                      <div className="space-y-4">
                        <input
                          type="text"
                          name="title"
                          placeholder="Title"
                          value={methodForm.title || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="text"
                          name="primary_text"
                          placeholder="Primary Text"
                          value={methodForm.primary_text || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="text"
                          name="secondary_text"
                          placeholder="Secondary Text"
                          value={methodForm.secondary_text || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="text"
                          name="tertiary_text"
                          placeholder="Tertiary Text"
                          value={methodForm.tertiary_text || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="text"
                          name="button_text"
                          placeholder="Button Text"
                          value={methodForm.button_text || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="text"
                          name="button_link"
                          placeholder="Button Link"
                          value={methodForm.button_link || ''}
                          onChange={(e) => handleInputChange(e, setMethodForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <button
                          onClick={handleUpdateMethod}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex-1 sm:flex-none"
                        >
                          <Save className="w-4 h-4" /> Save
                        </button>
                        <button
                          onClick={() => setEditingMethodId(null)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex-1 sm:flex-none"
                        >
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-4">
                        <h3 className={`text-lg font-semibold ${textClass}`}>{method.title}</h3>
                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} break-words whitespace-normal`} style={{ marginTop: '0.5rem' }}>
                          {method.primary_text}
                        </p>
                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} break-words whitespace-normal`} style={{ marginTop: '0.25rem' }}>
                          {method.secondary_text}
                        </p>
                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} break-words whitespace-normal`} style={{ marginTop: '0.25rem' }}>
                          {method.tertiary_text}
                        </p>
                      </div>
                      <button
                        onClick={() => startEditMethod(method)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                      >
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Hours of Operation - EDIT ONLY */}
        <div className={`mb-8 border ${borderClass} rounded-lg overflow-hidden`}>
          <button
            onClick={() => setExpandedSections(prev => ({ ...prev, hours: !prev.hours }))}
            className={`w-full p-4 flex items-center justify-between ${isDark ? 'bg-slate-700' : 'bg-slate-100'} hover:${isDark ? 'bg-slate-600' : 'bg-slate-200'} transition`}
          >
            <h2 className={`text-xl font-semibold ${textClass}`}>2. Hours of Operation (Edit Only)</h2>
            {expandedSections.hours ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expandedSections.hours && (
            <div className="p-6 space-y-6">
              {hours.map((hour) => (
                <div key={hour.id} className={`border ${borderClass} rounded-lg p-4`}>
                  {editingHourId === hour.id ? (
                    <>
                      <div className="space-y-4">
                        <input
                          type="text"
                          name="day"
                          placeholder="Day"
                          value={hourForm.day || ''}
                          onChange={(e) => handleInputChange(e, setHourForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="time"
                          name="opening_time"
                          value={hourForm.opening_time || ''}
                          onChange={(e) => handleInputChange(e, setHourForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <input
                          type="time"
                          name="closing_time"
                          value={hourForm.closing_time || ''}
                          onChange={(e) => handleInputChange(e, setHourForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <select
                          name="status"
                          value={hourForm.status || ''}
                          onChange={(e) => handleInputChange(e, setHourForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        >
                          <option value="Open">Open</option>
                          <option value="Limited Hours">Limited Hours</option>
                          <option value="Call">Call</option>
                        </select>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <button
                          onClick={handleUpdateHour}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex-1 sm:flex-none"
                        >
                          <Save className="w-4 h-4" /> Save
                        </button>
                        <button
                          onClick={() => setEditingHourId(null)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex-1 sm:flex-none"
                        >
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-4">
                        <h3 className={`text-lg font-semibold ${textClass}`}>{hour.day}</h3>
                        <p className={isDark ? 'text-slate-400' : 'text-slate-600'} style={{ marginTop: '0.5rem' }}>
                          {hour.opening_time} - {hour.closing_time}
                        </p>
                        <p className={isDark ? 'text-slate-400' : 'text-slate-600'} style={{ marginTop: '0.25rem' }}>
                          Status: {hour.status}
                        </p>
                      </div>
                      <button
                        onClick={() => startEditHour(hour)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                      >
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 3: Quick Facts - EDIT ONLY */}
        <div className={`mb-8 border ${borderClass} rounded-lg overflow-hidden`}>
          <button
            onClick={() => setExpandedSections(prev => ({ ...prev, facts: !prev.facts }))}
            className={`w-full p-4 flex items-center justify-between ${isDark ? 'bg-slate-700' : 'bg-slate-100'} hover:${isDark ? 'bg-slate-600' : 'bg-slate-200'} transition`}
          >
            <h2 className={`text-xl font-semibold ${textClass}`}>3. Quick Facts (Edit Only)</h2>
            {expandedSections.facts ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expandedSections.facts && (
            <div className="p-6 space-y-6">
              {quickFacts.map((fact) => (
                <div key={fact.id} className={`border ${borderClass} rounded-lg p-4`}>
                  {editingFactId === fact.id ? (
                    <>
                      <div className="space-y-4">
                        <textarea
                          name="fact_text"
                          placeholder="Fact Text"
                          value={factForm.fact_text || ''}
                          onChange={(e) => handleInputChange(e, setFactForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                          rows={3}
                        />
                        <input
                          type="text"
                          name="icon_name"
                          placeholder="Icon Name"
                          value={factForm.icon_name || ''}
                          onChange={(e) => handleInputChange(e, setFactForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <button
                          onClick={handleUpdateFact}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex-1 sm:flex-none"
                        >
                          <Save className="w-4 h-4" /> Save
                        </button>
                        <button
                          onClick={() => setEditingFactId(null)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex-1 sm:flex-none"
                        >
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-4">
                        <p className={textClass}>{fact.fact_text}</p>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`} style={{ marginTop: '0.5rem' }}>
                          Icon: {fact.icon_name}
                        </p>
                      </div>
                      <button
                        onClick={() => startEditFact(fact)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                      >
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 4: Location Info - EDIT ONLY */}
        <div className={`mb-8 border ${borderClass} rounded-lg overflow-hidden`}>
          <button
            onClick={() => setExpandedSections(prev => ({ ...prev, location: !prev.location }))}
            className={`w-full p-4 flex items-center justify-between ${isDark ? 'bg-slate-700' : 'bg-slate-100'} hover:${isDark ? 'bg-slate-600' : 'bg-slate-200'} transition`}
          >
            <h2 className={`text-xl font-semibold ${textClass}`}>4. Location Info (Edit Only)</h2>
            {expandedSections.location ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expandedSections.location && location && (
            <div className="p-6">
              {editingLocationId === location.id ? (
                <>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="address_line1"
                      placeholder="Address Line 1"
                      value={locationForm.address_line1 || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                    />
                    <input
                      type="text"
                      name="address_line2"
                      placeholder="Address Line 2"
                      value={locationForm.address_line2 || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                    />
                    <input
                      type="text"
                      name="address_line3"
                      placeholder="Address Line 3"
                      value={locationForm.address_line3 || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                    />
                    <input
                      type="text"
                      name="phone_number"
                      placeholder="Phone Number"
                      value={locationForm.phone_number || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                    />
                    <input
                      type="text"
                      name="directions_url"
                      placeholder="Directions URL"
                      value={locationForm.directions_url || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                    />
                    <input
                      type="number"
                      name="latitude"
                      placeholder="Latitude"
                      value={locationForm.latitude || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                      step="0.000001"
                    />
                    <input
                      type="number"
                      name="longitude"
                      placeholder="Longitude"
                      value={locationForm.longitude || ''}
                      onChange={(e) => handleInputChange(e, setLocationForm)}
                      className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                      step="0.000001"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 mt-4">
                    <button
                      onClick={handleUpdateLocation}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex-1 sm:flex-none"
                    >
                      <Save className="w-4 h-4" /> Save
                    </button>
                    <button
                      onClick={() => setEditingLocationId(null)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex-1 sm:flex-none"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-4">
                    <h3 className={`text-lg font-semibold ${textClass}`}>Location</h3>
                    <p className={isDark ? 'text-slate-400' : 'text-slate-600'} style={{ marginTop: '0.5rem' }}>
                      {location.address_line1}
                    </p>
                    <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                      {location.address_line2}
                    </p>
                    <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                      {location.address_line3}
                    </p>
                    <p className={isDark ? 'text-slate-400' : 'text-slate-600'} style={{ marginTop: '0.5rem' }}>
                      Phone: {location.phone_number}
                    </p>
                  </div>
                  <button
                    onClick={startEditLocation}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Section 5: FAQ - FULL CRUD */}
        <div className={`border ${borderClass} rounded-lg overflow-hidden`}>
          <button
            onClick={() => setExpandedSections(prev => ({ ...prev, faq: !prev.faq }))}
            className={`w-full p-4 flex items-center justify-between ${isDark ? 'bg-slate-700' : 'bg-slate-100'} hover:${isDark ? 'bg-slate-600' : 'bg-slate-200'} transition`}
          >
            <h2 className={`text-xl font-semibold ${textClass}`}>5. FAQ (Full CRUD)</h2>
            {expandedSections.faq ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expandedSections.faq && (
            <div className="p-6 space-y-6">
              {/* Add New FAQ */}
              <div className={isAddingFaq ? `border ${borderClass} rounded-lg p-4` : 'hidden'}>
                {isAddingFaq && (
                  <>
                    <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Add New FAQ</h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        name="question"
                        placeholder="Question"
                        value={faqForm.question || ''}
                        onChange={(e) => handleInputChange(e, setFaqForm)}
                        className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                      />
                      <textarea
                        name="answer"
                        placeholder="Answer"
                        value={faqForm.answer || ''}
                        onChange={(e) => handleInputChange(e, setFaqForm)}
                        className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        rows={4}
                      />
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={handleAddFaq}
                        className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                      >
                        <Plus className="w-4 h-4" /> Create
                      </button>
                      <button
                        onClick={() => {
                          setIsAddingFaq(false)
                          setFaqForm({})
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                      >
                        <X className="w-4 h-4" /> Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Add Button */}
              {!isAddingFaq && (
                <button
                  onClick={startAddFaq}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  <Plus className="w-4 h-4" /> Add FAQ
                </button>
              )}

              {/* FAQ Items */}
              {faqs.map((faq) => (
                <div key={faq.id} className={`border ${borderClass} rounded-lg p-4`}>
                  {editingFaqId === faq.id ? (
                    <>
                      <div className="space-y-4">
                        <input
                          type="text"
                          name="question"
                          placeholder="Question"
                          value={faqForm.question || ''}
                          onChange={(e) => handleInputChange(e, setFaqForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                        />
                        <textarea
                          name="answer"
                          placeholder="Answer"
                          value={faqForm.answer || ''}
                          onChange={(e) => handleInputChange(e, setFaqForm)}
                          className={`w-full px-4 py-2 border ${borderClass} rounded-lg ${inputBgClass}`}
                          rows={4}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <button
                          onClick={handleUpdateFaq}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex-1 sm:flex-none"
                        >
                          <Save className="w-4 h-4" /> Save
                        </button>
                        <button
                          onClick={() => setEditingFaqId(null)}
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex-1 sm:flex-none"
                        >
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-4">
                        <h3 className={`font-semibold ${textClass}`}>{faq.question}</h3>
                        <p className={`mt-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{faq.answer}</p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => startEditFaq(faq)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                          <Edit2 className="w-4 h-4" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFaq(faq.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
