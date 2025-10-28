import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Edit2, Save, X, Plus, Trash2, ChevronDown, ChevronUp, AlertCircle, Check } from 'lucide-react'

interface Stat {
  id: number
  value: string
  label: string
  description: string
  display_order: number
  is_active: boolean
}

interface TeamMember {
  id: number
  name: string
  title: string
  experience: string
  specialization: string
  credentials: string | string[]
  photo_url: string
  photo_bucket_path: string
  display_order: number
  is_active: boolean
}

interface JourneyEvent {
  id: number
  year: string
  title: string
  description: string
  event_type: 'achievement' | 'upcoming'
  display_order: number
  is_active: boolean
}

interface AboutUsManagerProps {
  page?: string
}

export default function AboutUsManager({ page }: AboutUsManagerProps) {
  const { isDark } = useTheme()

  // State management
  const [stats, setStats] = useState<Stat[]>([])
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [journeyEvents, setJourneyEvents] = useState<JourneyEvent[]>([])

  const [editingStatId, setEditingStatId] = useState<number | null>(null)
  const [editingTeamId, setEditingTeamId] = useState<number | null>(null)
  const [editingJourneyId, setEditingJourneyId] = useState<number | null>(null)
  const [isAddingTeam, setIsAddingTeam] = useState(false)

  const [statForm, setStatForm] = useState<Partial<Stat>>({})
  const [teamForm, setTeamForm] = useState<Partial<TeamMember>>({})
  const [journeyForm, setJourneyForm] = useState<Partial<JourneyEvent>>({})

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const [expandedSections, setExpandedSections] = useState({
    stats: true,
    team: true,
    journey: true,
  })

  // Fetch all data on mount
  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      const baseUrl = import.meta.env.VITE_API_URL;
      const [statsRes, teamRes, journeyRes] = await Promise.all([
        fetch(`${baseUrl}/api/about/stats`),
        fetch(`${baseUrl}/api/about/team`),
        fetch(`${baseUrl}/api/about/journey`),
      ])

      const statsData = await statsRes.json()
      const teamData = await teamRes.json()
      const journeyData = await journeyRes.json()

      if (statsData.success) setStats(statsData.data)
      if (teamData.success) setTeamMembers(teamData.data)
      if (journeyData.success) setJourneyEvents(journeyData.data)
    } catch (err) {
      console.error('Error fetching data:', err)
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const showSuccess = (msg: string) => {
    setSuccess(msg)
    setTimeout(() => setSuccess(null), 3000)
  }

  const showError = (msg: string) => {
    setError(msg)
    setTimeout(() => setError(null), 3000)
  }

  // ============================================
  // STATS HANDLERS
  // ============================================

  const handleEditStat = (stat: Stat) => {
    setEditingStatId(stat.id)
    setStatForm({ ...stat })
  }

  const handleSaveStat = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (!token) {
        showError('Not authenticated')
        return
      }

      if (!statForm.value || !statForm.label) {
        showError('Value and label are required')
        return
      }

      const baseUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${baseUrl}/api/about/stats/${editingStatId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(statForm),
      })

      const result = await response.json()

      if (result.success) {
        setStats(stats.map((s) => (s.id === editingStatId ? result.data : s)))
        setEditingStatId(null)
        setStatForm({})
        showSuccess('Stat updated successfully')
      } else {
        showError(result.message || 'Failed to update stat')
      }
    } catch (err) {
      showError(`Error: ${err instanceof Error ? err.message : 'Failed to save'}`)
    }
  }

  // ============================================
  // TEAM HANDLERS
  // ============================================

  const handleEditTeam = (member: TeamMember) => {
    setEditingTeamId(member.id)
    setIsAddingTeam(false)
    setTeamForm({ ...member })
  }

  const handleSaveTeam = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (!token) {
        showError('Not authenticated')
        return
      }

      if (!teamForm.name || !teamForm.title) {
        showError('Name and title are required')
        return
      }

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/about/team/${editingTeamId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(teamForm),
      })

      const result = await response.json()

      if (result.success) {
        setTeamMembers(teamMembers.map((m) => (m.id === editingTeamId ? result.data : m)))
        setEditingTeamId(null)
        setIsAddingTeam(false)
        setTeamForm({})
        showSuccess('Team member updated successfully')
      } else {
        showError(result.message || 'Failed to update')
      }
    } catch (err) {
      showError(`Error: ${err instanceof Error ? err.message : 'Failed to save'}`)
    }
  }

  const handleAddTeamClick = () => {
    setIsAddingTeam(true)
    setEditingTeamId(-1)
    setTeamForm({
      name: '',
      title: '',
      experience: '',
      specialization: '',
      credentials: '',
      photo_url: '',
      photo_bucket_path: '',
    })
  }

  const handleCreateTeam = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (!token) {
        showError('Not authenticated')
        return
      }

      if (!teamForm.name || !teamForm.title) {
        showError('Name and title are required')
        return
      }

      console.log('Creating team with data:', teamForm)

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/about/team`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(teamForm),
      })

      const result = await response.json()
      console.log('Create team response:', result)

      if (result.success) {
        setTeamMembers([...teamMembers, result.data])
        setEditingTeamId(null)
        setIsAddingTeam(false)
        setTeamForm({})
        showSuccess('Team member added successfully')
        fetchAllData()
      } else {
        showError(result.message || 'Failed to add team member')
      }
    } catch (err) {
      console.error('Error creating team:', err)
      showError(`Error: ${err instanceof Error ? err.message : 'Failed to create'}`)
    }
  }

  const handleDeleteTeam = async (id: number) => {
    if (!window.confirm('Delete this team member?')) return

    try {
      const token = localStorage.getItem('adminToken')
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/about/team/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })

      const result = await response.json()

      if (result.success) {
        setTeamMembers(teamMembers.filter((m) => m.id !== id))
        showSuccess('Team member deleted successfully')
      } else {
        showError(result.message || 'Failed to delete')
      }
    } catch (err) {
      showError('Failed to delete')
    }
  }

  // ============================================
  // JOURNEY HANDLERS
  // ============================================

  const handleEditJourney = (event: JourneyEvent) => {
    setEditingJourneyId(event.id)
    setJourneyForm({ ...event })
  }

  const handleSaveJourney = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (!token) {
        showError('Not authenticated')
        return
      }

      if (!journeyForm.year || !journeyForm.title) {
        showError('Year and title are required')
        return
      }

  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/about/journey/${editingJourneyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(journeyForm),
      })

      const result = await response.json()

      if (result.success) {
        setJourneyEvents(
          journeyEvents.map((e) => (e.id === editingJourneyId ? result.data : e))
        )
        setEditingJourneyId(null)
        setJourneyForm({})
        showSuccess('Journey event updated successfully')
      } else {
        showError(result.message || 'Failed to update')
      }
    } catch (err) {
      showError(`Error: ${err instanceof Error ? err.message : 'Failed to save'}`)
    }
  }

  // ============================================
  // UI COMPONENTS
  // ============================================

  if (loading) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>Loading About Us data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-6 ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">About Us Management</h1>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            Manage stats, team members, and company journey
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 border ${
              isDark ? 'bg-red-900/20 border-red-700 text-red-200' : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            <AlertCircle size={20} />
            <p className="flex-1">{error}</p>
            <button onClick={() => setError(null)}>
              <X size={20} />
            </button>
          </div>
        )}

        {success && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 border ${
              isDark ? 'bg-green-900/20 border-green-700 text-green-200' : 'bg-green-50 border-green-200 text-green-800'
            }`}
          >
            <Check size={20} />
            <p className="flex-1">{success}</p>
            <button onClick={() => setSuccess(null)}>
              <X size={20} />
            </button>
          </div>
        )}

        {/* STATS SECTION */}
        <div className="mb-8">
          <button
            onClick={() =>
              setExpandedSections({ ...expandedSections, stats: !expandedSections.stats })
            }
            className={`w-full flex items-center justify-between p-4 rounded-lg font-bold text-lg transition-all ${
              isDark
                ? 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white border border-gray-600'
                : 'bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-50 hover:to-gray-100 text-gray-900 border border-gray-200'
            }`}
          >
            <span>📊 Statistics</span>
            {expandedSections.stats ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {expandedSections.stats && (
            <div className={`mt-4 space-y-3 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className={`p-4 rounded-lg border-2 ${
                    editingStatId === stat.id
                      ? isDark
                        ? 'border-blue-600 bg-gray-900'
                        : 'border-blue-300 bg-blue-50'
                      : isDark
                      ? 'border-gray-700 bg-gray-900'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  {editingStatId === stat.id ? (
                    <div className="space-y-4">
                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Value
                        </label>
                        <input
                          type="text"
                          value={statForm.value || ''}
                          onChange={(e) => setStatForm({ ...statForm, value: e.target.value })}
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Label
                        </label>
                        <input
                          type="text"
                          value={statForm.label || ''}
                          onChange={(e) => setStatForm({ ...statForm, label: e.target.value })}
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Description
                        </label>
                        <textarea
                          value={statForm.description || ''}
                          onChange={(e) => setStatForm({ ...statForm, description: e.target.value })}
                          rows={3}
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={handleSaveStat}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                        >
                          <Save size={18} /> Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingStatId(null)
                            setStatForm({})
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold"
                        >
                          <X size={18} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2 mb-1">
                          <h3 className="text-3xl font-bold text-blue-500">{stat.value}</h3>
                        </div>
                        <p className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {stat.label}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {stat.description}
                        </p>
                      </div>
                      <button
                        onClick={() => handleEditStat(stat)}
                        className="ml-4 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                      >
                        <Edit2 size={20} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TEAM MEMBERS SECTION */}
        <div className="mb-8">
          <button
            onClick={() =>
              setExpandedSections({ ...expandedSections, team: !expandedSections.team })
            }
            className={`w-full flex items-center justify-between p-4 rounded-lg font-bold text-lg transition-all ${
              isDark
                ? 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white border border-gray-600'
                : 'bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-50 hover:to-gray-100 text-gray-900 border border-gray-200'
            }`}
          >
            <span>👥 Team Members</span>
            {expandedSections.team ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {expandedSections.team && (
            <div className={`mt-4 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              {/* Add form when isAddingTeam or editingTeamId is set */}
              {(isAddingTeam || editingTeamId) && (
                <div className={`mb-8 p-6 rounded-lg border-2 ${isDark ? 'border-blue-600 bg-gray-900' : 'border-blue-300 bg-blue-50'}`}>
                  <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {isAddingTeam ? 'Add New Team Member' : 'Edit Team Member'}
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Form Section */}
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Name
                          </label>
                          <input
                            type="text"
                            value={teamForm.name || ''}
                            onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                            placeholder="e.g., Vishal"
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Title
                          </label>
                          <input
                            type="text"
                            value={teamForm.title || ''}
                            onChange={(e) => setTeamForm({ ...teamForm, title: e.target.value })}
                            placeholder="e.g., Lead Trainer"
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Experience
                          </label>
                          <input
                            type="text"
                            value={teamForm.experience || ''}
                            onChange={(e) => setTeamForm({ ...teamForm, experience: e.target.value })}
                            placeholder="e.g., 12+ years"
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Specialization
                          </label>
                          <input
                            type="text"
                            value={teamForm.specialization || ''}
                            onChange={(e) => setTeamForm({ ...teamForm, specialization: e.target.value })}
                            placeholder="e.g., Behavioral Training"
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Photo URL
                        </label>
                        <select
                          value={teamForm.photo_url || ''}
                          onChange={(e) => setTeamForm({ ...teamForm, photo_url: e.target.value })}
                          className={`w-full p-3 rounded-lg border-2 mb-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        >
                          <option value="">-- Select or paste URL --</option>
                          <option value="https://mpmrnxbdbouauyphqgic.supabase.co/storage/v1/object/public/about-team-photos/vishal.png">Vishal (Supabase)</option>
                          <option value="https://mpmrnxbdbouauyphqgic.supabase.co/storage/v1/object/public/about-team-photos/rohit.png">Rohit (Supabase)</option>
                          <option value="https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODczNDR8MA&ixlib=rb-4.1.0&q=80&w=1080">Professional Man (Unsplash)</option>
                          <option value="https://images.unsplash.com/photo-1570170609489-43197f518df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODU0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080">Professional Person (Unsplash)</option>
                        </select>
                        <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Or paste custom URL:
                        </p>
                        <input
                          type="text"
                          value={teamForm.photo_url || ''}
                          onChange={(e) => setTeamForm({ ...teamForm, photo_url: e.target.value })}
                          placeholder="https://..."
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none text-xs`}
                        />
                        {teamForm.photo_url && (
                          <div className="mt-3">
                            <img 
                              src={teamForm.photo_url} 
                              alt="Photo preview" 
                              className="w-32 h-32 object-cover rounded-lg border-2 border-blue-500"
                              onError={(e) => {
                                console.error('Failed to load photo:', teamForm.photo_url);
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128?text=No+Image'
                              }}
                              onLoad={() => {
                                console.log('Photo loaded successfully:', teamForm.photo_url);
                              }}
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Credentials (comma-separated)
                        </label>
                        <textarea
                          value={Array.isArray(teamForm.credentials) ? teamForm.credentials.join(', ') : (teamForm.credentials || '')}
                          onChange={(e) =>
                            setTeamForm({ ...teamForm, credentials: e.target.value })
                          }
                          rows={2}
                          placeholder="Certified Dog Trainer, Behavioral Specialist"
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 pt-4">
                        <button
                          onClick={isAddingTeam ? handleCreateTeam : handleSaveTeam}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                        >
                          <Save size={18} /> {isAddingTeam ? 'Add Member' : 'Save'}
                        </button>
                        <button
                          onClick={() => {
                            setEditingTeamId(null)
                            setIsAddingTeam(false)
                            setTeamForm({})
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold"
                        >
                          <X size={18} /> Cancel
                        </button>
                      </div>
                    </div>

                    {/* Preview Section */}
                    <div>
                      <h4 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Preview - How it will look on frontend:
                      </h4>
                      <div className={`p-6 rounded-lg border-2 ${isDark ? 'border-gray-700 bg-gray-950' : 'border-gray-200 bg-gray-50'}`}>
                        {teamForm.photo_url ? (
                          <img 
                            src={teamForm.photo_url} 
                            alt={teamForm.name} 
                            className="w-full h-48 object-cover rounded-lg mb-4"
                            onError={(e) => {
                              console.error('Failed to load preview image:', teamForm.photo_url);
                              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Failed+to+Load'
                            }}
                            onLoad={() => {
                              console.log('Preview image loaded successfully:', teamForm.photo_url);
                            }}
                          />
                        ) : (
                          <div className={`w-full h-48 rounded-lg mb-4 flex items-center justify-center ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>No photo</span>
                          </div>
                        )}
                        <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {teamForm.name || 'Name...'}
                        </h3>
                        <p className="text-blue-500 font-semibold mb-2">
                          {teamForm.title || 'Title...'}
                        </p>
                        <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {teamForm.experience || 'Experience...'}
                        </p>
                        <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {teamForm.specialization || 'Specialization...'}
                        </p>
                        {Array.isArray(teamForm.credentials) && teamForm.credentials.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {teamForm.credentials.map((cred: string, idx: number) => (
                              <span key={idx} className="text-xs px-3 py-1 bg-blue-500 text-white rounded-full">
                                {cred.trim()}
                              </span>
                            ))}
                          </div>
                        ) : teamForm.credentials ? (
                          <div className="flex flex-wrap gap-2">
                            {String(teamForm.credentials).split(',').map((cred: string, idx: number) => (
                              <span key={idx} className="text-xs px-3 py-1 bg-blue-500 text-white rounded-full">
                                {cred.trim()}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Team Members List */}
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className={`p-4 rounded-lg border-2 ${
                      isDark
                        ? 'border-gray-700 bg-gray-900'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        {member.photo_url && (
                          <img
                            src={member.photo_url}
                            alt={member.name}
                            className="w-20 h-20 object-cover rounded-lg mb-3"
                          />
                        )}
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {member.name}
                          </h3>
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleEditTeam(member)}
                              className="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded inline-flex"
                              title="Edit member"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteTeam(member.id)}
                              className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded inline-flex"
                              title="Delete member"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <p className="text-blue-500 font-semibold">{member.title}</p>
                        <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {member.experience}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {member.specialization}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Button */}
              {!isAddingTeam && !editingTeamId && (
                <button
                  onClick={handleAddTeamClick}
                  className={`w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed rounded-lg font-semibold transition-all mt-4 ${
                    isDark
                      ? 'border-gray-600 hover:bg-gray-900 text-blue-400'
                      : 'border-gray-300 hover:bg-gray-50 text-blue-600'
                  }`}
                >
                  <Plus size={20} /> Add Team Member
                </button>
              )}
            </div>
          )}
        </div>

        {/* JOURNEY SECTION */}
        <div className="mb-8">
          <button
            onClick={() =>
              setExpandedSections({ ...expandedSections, journey: !expandedSections.journey })
            }
            className={`w-full flex items-center justify-between p-4 rounded-lg font-bold text-lg transition-all ${
              isDark
                ? 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white border border-gray-600'
                : 'bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-50 hover:to-gray-100 text-gray-900 border border-gray-200'
            }`}
          >
            <span>📅 Our Journey</span>
            {expandedSections.journey ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {expandedSections.journey && (
            <div className={`mt-4 space-y-3 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
              {journeyEvents.map((event) => (
                <div
                  key={event.id}
                  className={`p-4 rounded-lg border-2 ${
                    editingJourneyId === event.id
                      ? isDark
                        ? 'border-blue-600 bg-gray-900'
                        : 'border-blue-300 bg-blue-50'
                      : isDark
                      ? 'border-gray-700 bg-gray-900'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  {editingJourneyId === event.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Year
                          </label>
                          <input
                            type="text"
                            value={journeyForm.year || ''}
                            onChange={(e) => setJourneyForm({ ...journeyForm, year: e.target.value })}
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Type
                          </label>
                          <select
                            value={journeyForm.event_type || 'achievement'}
                            onChange={(e) =>
                              setJourneyForm({
                                ...journeyForm,
                                event_type: e.target.value as 'achievement' | 'upcoming',
                              })
                            }
                            className={`w-full p-3 rounded-lg border-2 ${
                              isDark
                                ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                            } focus:outline-none`}
                          >
                            <option value="achievement">Achievement</option>
                            <option value="upcoming">Upcoming</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Title
                        </label>
                        <input
                          type="text"
                          value={journeyForm.title || ''}
                          onChange={(e) => setJourneyForm({ ...journeyForm, title: e.target.value })}
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Description
                        </label>
                        <textarea
                          value={journeyForm.description || ''}
                          onChange={(e) => setJourneyForm({ ...journeyForm, description: e.target.value })}
                          rows={3}
                          className={`w-full p-3 rounded-lg border-2 ${
                            isDark
                              ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                          } focus:outline-none`}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={handleSaveJourney}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                        >
                          <Save size={18} /> Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingJourneyId(null)
                            setJourneyForm({})
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold"
                        >
                          <X size={18} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-2xl font-bold text-blue-500">{event.year}</h3>
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-semibold ${
                              event.event_type === 'achievement'
                                ? isDark
                                  ? 'bg-green-900/40 text-green-200 border border-green-700'
                                  : 'bg-green-100 text-green-800 border border-green-300'
                                : isDark
                                ? 'bg-amber-900/40 text-amber-200 border border-amber-700'
                                : 'bg-amber-100 text-amber-800 border border-amber-300'
                            }`}
                          >
                            <span className="hidden md:inline">{event.event_type === 'achievement' ? '✓ Achievement' : '⭐ Upcoming'}</span>
                            <span className="inline md:hidden">{event.event_type === 'achievement' ? '✓' : '⭐'}</span>
                          </span>
                          <button
                            onClick={() => handleEditJourney(event)}
                            className="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded inline-flex"
                            title="Edit event"
                          >
                            <Edit2 size={14} />
                          </button>
                        </div>
                        <h4 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {event.title}
                        </h4>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {event.description}
                        </p>
                      </div>
                    </div>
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
