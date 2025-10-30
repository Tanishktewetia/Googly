// API base URL setup
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';
import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Save, X, Plus, Trash2, Eye, EyeOff } from 'lucide-react'

interface SocialLink {
  id: number
  platform: string
  url: string
  icon_name: string
  display_order: number
  is_active: boolean
  created_at: string
}

interface FooterService {
  id: number
  name: string
  description: string
  display_order: number
  is_active: boolean
  created_at: string
}

interface ContactInfo {
  id: number
  phone: string
  email: string
  address: string
  city: string
  state: string
  postal_code: string
  country: string
  hours_monday_friday: string
  hours_saturday: string
  hours_sunday: string
  emergency_note: string
  created_at: string
}

interface LegalPage {
  id: number
  page_type: string
  title: string
  content: string
  is_active: boolean
  created_at: string
}

interface BottomBar {
  id: number
  content: string
  is_active: boolean
  created_at: string
}

export default function FooterManager() {
  const { isDark } = useTheme()
  const [activeTab, setActiveTab] = useState('social-links')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Social Links
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [editingSocialId, setEditingSocialId] = useState<number | null>(null)
  const [socialFormData, setSocialFormData] = useState({ platform: '', url: '', icon_name: '', display_order: 0, is_active: true })

  // Services
  const [services, setServices] = useState<FooterService[]>([])
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null)
  const [serviceFormData, setServiceFormData] = useState({ name: '', description: '', display_order: 0, is_active: true })

  // Contact Info
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null)
  const [editingContact, setEditingContact] = useState(false)
  const [contactFormData, setContactFormData] = useState<Partial<ContactInfo>>({})

  // Legal Pages
  const [legalPages, setLegalPages] = useState<LegalPage[]>([])
  const [editingLegalId, setEditingLegalId] = useState<string | null>(null)
  const [legalFormData, setLegalFormData] = useState({ title: '', content: '', is_active: true })

  // Bottom Bar
  const [bottomBars, setBottomBars] = useState<BottomBar[]>([])
  const [editingBarId, setEditingBarId] = useState<number | null>(null)
  const [barFormData, setBarFormData] = useState({ content: '', is_active: true })

  const adminToken = localStorage.getItem('adminToken')

  // Fetch all data
  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      const headers = { 'Authorization': `Bearer ${adminToken}` }

      const [socialRes, servicesRes, contactRes, legalRes, barRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/footer/admin/social-links`, { headers }),
        fetch(`${API_BASE_URL}/api/footer/admin/services`, { headers }),
        fetch(`${API_BASE_URL}/api/footer/contact-info`),
        fetch(`${API_BASE_URL}/api/footer/admin/legal-pages`, { headers }),
        fetch(`${API_BASE_URL}/api/footer/admin/bottom-bar`, { headers })
      ])

      if (socialRes.ok) setSocialLinks(await socialRes.json())
      if (servicesRes.ok) setServices(await servicesRes.json())
      if (contactRes.ok) setContactInfo(await contactRes.json())
      if (legalRes.ok) setLegalPages(await legalRes.json())
      if (barRes.ok) setBottomBars(await barRes.json())

      setError(null)
    } catch (err) {
      setError('Failed to load footer data')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // ============ SOCIAL LINKS HANDLERS ============
  const handleUpdateSocialLink = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
  const response = await fetch(`${API_BASE_URL}/api/footer/admin/social-links/${editingSocialId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(socialFormData)
      })

      if (!response.ok) throw new Error('Failed to update social link')
      await fetchAllData()
      setEditingSocialId(null)
    } catch (err) {
      setError('Error updating social link')
      console.error(err)
    }
  }

  const handleDeleteSocialLink = async (id: number) => {
    // Note: Delete via update is_active to false
    try {
  await fetch(`${API_BASE_URL}/api/footer/admin/social-links/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ is_active: false })
      })
      await fetchAllData()
    } catch (err) {
      setError('Error deleting social link')
    }
  }

  // ============ SERVICES HANDLERS ============
  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
  const response = await fetch(`${API_BASE_URL}/api/footer/admin/services/${editingServiceId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(serviceFormData)
      })

      if (!response.ok) throw new Error('Failed to update service')
      await fetchAllData()
      setEditingServiceId(null)
    } catch (err) {
      setError('Error updating service')
      console.error(err)
    }
  }

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:5002/api/footer/admin/services', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ ...serviceFormData, display_order: services.length + 1 })
      })

      if (!response.ok) throw new Error('Failed to create service')
      await fetchAllData()
      setServiceFormData({ name: '', description: '', display_order: 0, is_active: true })
    } catch (err) {
      setError('Error creating service')
    }
  }

  const handleDeleteService = async (id: number) => {
    try {
  await fetch(`${API_BASE_URL}/api/footer/admin/services/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      })
      await fetchAllData()
    } catch (err) {
      setError('Error deleting service')
    }
  }

  // ============ CONTACT INFO HANDLERS ============
  const handleUpdateContactInfo = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch(`http://localhost:5002/api/footer/admin/contact-info/${contactInfo?.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(contactFormData)
      })

      if (!response.ok) throw new Error('Failed to update contact info')
      await fetchAllData()
      setEditingContact(false)
    } catch (err) {
      setError('Error updating contact info')
    }
  }

  // ============ LEGAL PAGES HANDLERS ============
  const handleUpdateLegalPage = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const page = legalPages.find(p => p.page_type === editingLegalId)
      if (!page) return

      const response = await fetch(`http://localhost:5002/api/footer/admin/legal-pages/${page.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(legalFormData)
      })

      if (!response.ok) throw new Error('Failed to update legal page')
      await fetchAllData()
      setEditingLegalId(null)
    } catch (err) {
      setError('Error updating legal page')
    }
  }

  // ============ BOTTOM BAR HANDLERS ============
  const handleUpdateBottomBar = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch(`http://localhost:5002/api/footer/admin/bottom-bar/${editingBarId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(barFormData)
      })

      if (!response.ok) throw new Error('Failed to update bottom bar')
      await fetchAllData()
      setEditingBarId(null)
    } catch (err) {
      setError('Error updating bottom bar')
    }
  }

  if (loading) {
    return <div className={`p-6 rounded-lg ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
    </div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Footer Manager
        </h2>
        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage all footer content including social links, services, contact info, legal pages, and bottom bar.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className={`flex flex-wrap gap-2 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'} pb-2`}>
        {[
          { id: 'social-links', label: 'Social Links' },
          { id: 'services', label: 'Services' },
          { id: 'contact', label: 'Contact Info' },
          { id: 'legal', label: 'Legal Pages' },
          { id: 'bottom-bar', label: 'Bottom Bar' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded transition ${
              activeTab === tab.id
                ? isDark ? 'bg-accent-orange text-white' : 'bg-orange-500 text-white'
                : isDark ? 'text-gray-300 hover:bg-dark-card' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {/* SOCIAL LINKS TAB */}
        {activeTab === 'social-links' && (
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Social Media Links</h3>
            <div className="grid gap-4">
              {socialLinks.map(link => (
                <div key={link.id} className={`p-4 rounded-lg border ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                  {editingSocialId === link.id ? (
                    <form onSubmit={handleUpdateSocialLink} className="space-y-3">
                      <input
                        type="text"
                        placeholder="URL"
                        value={socialFormData.url}
                        onChange={(e) => setSocialFormData({ ...socialFormData, url: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                          <Save size={18} /> Save
                        </button>
                        <button type="button" onClick={() => setEditingSocialId(null)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                          <X size={18} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{link.platform}</h4>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{link.url}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingSocialId(link.id); setSocialFormData(link); }} className="text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900 p-2 rounded">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDeleteSocialLink(link.id)} className="text-red-500 hover:bg-red-100 dark:hover:bg-red-900 p-2 rounded">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Services</h3>
            
            {/* Create New Service */}
            {!editingServiceId && (
              <form onSubmit={handleCreateService} className={`p-4 rounded-lg border-2 border-dashed ${isDark ? 'border-gray-700 bg-dark-card' : 'border-gray-300 bg-gray-50'}`}>
                <h4 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Add New Service</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Service Name"
                    value={serviceFormData.name}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, name: e.target.value })}
                    className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                    required
                  />
                  <textarea
                    placeholder="Description"
                    value={serviceFormData.description}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, description: e.target.value })}
                    className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                    rows={2}
                  />
                  <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                    <Plus size={18} /> Create Service
                  </button>
                </div>
              </form>
            )}

            {/* List Services */}
            <div className="grid gap-4">
              {services.map(service => (
                <div key={service.id} className={`p-4 rounded-lg border ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                  {editingServiceId === service.id ? (
                    <form onSubmit={handleUpdateService} className="space-y-3">
                      <input
                        type="text"
                        placeholder="Service Name"
                        value={serviceFormData.name}
                        onChange={(e) => setServiceFormData({ ...serviceFormData, name: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      />
                      <textarea
                        placeholder="Description"
                        value={serviceFormData.description}
                        onChange={(e) => setServiceFormData({ ...serviceFormData, description: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                        rows={2}
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                          <Save size={18} /> Save
                        </button>
                        <button type="button" onClick={() => setEditingServiceId(null)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                          <X size={18} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{service.name}</h4>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{service.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingServiceId(service.id); setServiceFormData(service); }} className="text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900 p-2 rounded">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDeleteService(service.id)} className="text-red-500 hover:bg-red-100 dark:hover:bg-red-900 p-2 rounded">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT INFO TAB */}
        {activeTab === 'contact' && contactInfo && (
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Contact Information</h3>
            {editingContact ? (
              <form onSubmit={handleUpdateContactInfo} className={`p-6 rounded-lg border ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Phone" value={contactFormData.phone || ''} onChange={(e) => setContactFormData({ ...contactFormData, phone: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="email" placeholder="Email" value={contactFormData.email || ''} onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Address" value={contactFormData.address || ''} onChange={(e) => setContactFormData({ ...contactFormData, address: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="City" value={contactFormData.city || ''} onChange={(e) => setContactFormData({ ...contactFormData, city: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="State" value={contactFormData.state || ''} onChange={(e) => setContactFormData({ ...contactFormData, state: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Postal Code" value={contactFormData.postal_code || ''} onChange={(e) => setContactFormData({ ...contactFormData, postal_code: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Mon-Fri Hours" value={contactFormData.hours_monday_friday || ''} onChange={(e) => setContactFormData({ ...contactFormData, hours_monday_friday: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Saturday Hours" value={contactFormData.hours_saturday || ''} onChange={(e) => setContactFormData({ ...contactFormData, hours_saturday: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Sunday Hours" value={contactFormData.hours_sunday || ''} onChange={(e) => setContactFormData({ ...contactFormData, hours_sunday: e.target.value })} className={`px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                  <input type="text" placeholder="Emergency Note" value={contactFormData.emergency_note || ''} onChange={(e) => setContactFormData({ ...contactFormData, emergency_note: e.target.value })} className={`col-span-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`} />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                    <Save size={18} /> Save
                  </button>
                  <button type="button" onClick={() => { setEditingContact(false); setContactFormData({}); }} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                    <X size={18} />
                  </button>
                </div>
              </form>
            ) : (
              <div className={`p-6 rounded-lg border space-y-3 ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>PHONE</p>
                    <p className={isDark ? 'text-white' : 'text-gray-900'}>{contactInfo.phone}</p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>EMAIL</p>
                    <p className={isDark ? 'text-white' : 'text-gray-900'}>{contactInfo.email}</p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>ADDRESS</p>
                    <p className={isDark ? 'text-white' : 'text-gray-900'}>{contactInfo.address}</p>
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>EMERGENCY NOTE</p>
                    <p className={isDark ? 'text-white' : 'text-gray-900'}>{contactInfo.emergency_note}</p>
                  </div>
                </div>
                <button onClick={() => { setEditingContact(true); setContactFormData(contactInfo); }} className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                  <Edit2 size={18} /> Edit Contact Info
                </button>
              </div>
            )}
          </div>
        )}

        {/* LEGAL PAGES TAB */}
        {activeTab === 'legal' && (
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Legal Pages</h3>
            <div className="grid gap-4">
              {legalPages.map(page => (
                <div key={page.id} className={`p-6 rounded-lg border ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                  {editingLegalId === page.page_type ? (
                    <form onSubmit={handleUpdateLegalPage} className="space-y-4">
                      <input
                        type="text"
                        placeholder="Title"
                        value={legalFormData.title}
                        onChange={(e) => setLegalFormData({ ...legalFormData, title: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      />
                      <textarea
                        placeholder="Content"
                        value={legalFormData.content}
                        onChange={(e) => setLegalFormData({ ...legalFormData, content: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                        rows={6}
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                          <Save size={18} /> Save
                        </button>
                        <button type="button" onClick={() => setEditingLegalId(null)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                          <X size={18} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>{page.title}</h4>
                          <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{page.content.substring(0, 100)}...</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${page.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>
                          {page.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setEditingLegalId(page.page_type)
                          setLegalFormData(page)
                        }}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
                      >
                        <Edit2 size={18} /> Edit
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOTTOM BAR TAB */}
        {activeTab === 'bottom-bar' && (
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Bottom Bar</h3>
            <div className="grid gap-4">
              {bottomBars.map(bar => (
                <div key={bar.id} className={`p-6 rounded-lg border ${isDark ? 'bg-dark-card border-gray-700' : 'bg-white border-gray-200'}`}>
                  {editingBarId === bar.id ? (
                    <form onSubmit={handleUpdateBottomBar} className="space-y-4">
                      <textarea
                        placeholder="Bottom Bar Content"
                        value={barFormData.content}
                        onChange={(e) => setBarFormData({ ...barFormData, content: e.target.value })}
                        className={`w-full px-3 py-2 rounded border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                        rows={2}
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2">
                          <Save size={18} /> Save
                        </button>
                        <button type="button" onClick={() => setEditingBarId(null)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                          <X size={18} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      <p className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{bar.content}</p>
                      <button
                        onClick={() => {
                          setEditingBarId(bar.id)
                          setBarFormData(bar)
                        }}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
                      >
                        <Edit2 size={18} /> Edit
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
