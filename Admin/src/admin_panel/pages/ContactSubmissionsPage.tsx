import React, { useState, useEffect } from 'react'
import { Trash2, RefreshCw, AlertCircle, X } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

interface Submission {
  id: number
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  dog_name?: string
  service?: string
  status: string
  created_at: string
}

export function ContactSubmissionsPage() {
  const { isDark } = useTheme()
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [token, setToken] = useState('')
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)

  // Get token from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('adminToken')
    if (storedToken) {
      setToken(storedToken)
    } else {
      console.warn('❌ No admin token found in localStorage')
      setLoading(false)
      setError('Not authenticated. Please log in to view submissions.')
    }
  }, [])

  // Fetch submissions
  useEffect(() => {
    if (!token) {
      console.log('⏳ Waiting for token...')
      return
    }

    const fetchSubmissions = async () => {
      try {
        setLoading(true)
        setError('')
        
        console.log('📡 Fetching submissions with token:', token.substring(0, 20) + '...')
        
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/admin/contact-submissions`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        console.log('📊 Response status:', response.status)

        if (!response.ok) {
          const errorText = await response.text()
          console.error('❌ Error response:', errorText)
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log('✅ Submissions loaded:', data)
        setSubmissions(data.data || [])
      } catch (err) {
        console.error('❌ Error fetching submissions:', err)
        setError(`Failed to load submissions: ${err instanceof Error ? err.message : 'Unknown error'}`)
      } finally {
        setLoading(false)
      }
    }

    fetchSubmissions()
  }, [token])

  // Delete single submission
  const deleteSubmission = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return

    try {
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/admin/contact-submissions/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to delete submission')
      }

      setSubmissions(submissions.filter(s => s.id !== id))
    } catch (err) {
      setError(`Failed to delete submission: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  // Delete all submissions
  const deleteAllSubmissions = async () => {
    if (!window.confirm('Are you sure you want to delete ALL submissions? This cannot be undone!')) return

    try {
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/admin/contact-submissions`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to delete all submissions')
      }

      setSubmissions([])
    } catch (err) {
      setError(`Failed to delete all submissions: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  // Refresh submissions
  const refreshSubmissions = async () => {
    if (!token) return

    try {
      setLoading(true)
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${baseUrl}/api/admin/contact-submissions`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch submissions')
      }

      const data = await response.json()
      setSubmissions(data.data || [])
    } catch (err) {
      setError(`Failed to refresh: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <div className={`ml-0 md:ml-72 px-4 md:px-8 min-h-screen`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8 mt-6">
          <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Contact Submissions
          </h1>
          <button
            onClick={refreshSubmissions}
            disabled={loading}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={24} className={`${loading ? 'animate-spin' : ''} ${isDark ? 'text-white' : 'text-gray-900'}`} />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${isDark ? 'bg-red-900/20 border border-red-500' : 'bg-red-100 border border-red-300'}`}>
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <p className={`text-sm ${isDark ? 'text-red-200' : 'text-red-800'}`}>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent-orange"></div>
            <p className="mt-4">Loading submissions...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && submissions.length === 0 && (
          <div className={`text-center py-12 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <p className="text-lg">No submissions yet</p>
          </div>
        )}

        {/* Submissions Table */}
        {!loading && submissions.length > 0 && (
          <>
            {/* Desktop View */}
            <div className="hidden md:block overflow-x-auto rounded-lg shadow-lg">
              <table className={`w-full text-sm ${isDark ? 'bg-dark-card' : 'bg-white'}`}>
                <thead>
                  <tr className={`${isDark ? 'bg-dark-sidebar border-b border-gray-700' : 'bg-gray-100 border-b'}`}>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Name</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Phone</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Subject</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Service</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Message</th>
                    <th className={`px-6 py-4 text-left font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                    <th className={`px-6 py-4 text-center font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((submission, index) => (
                    <tr key={submission.id} className={`border-b ${index % 2 === 0 ? (isDark ? 'bg-dark-card' : 'bg-white') : (isDark ? 'bg-dark-sidebar/30' : 'bg-gray-50')} hover:${isDark ? 'bg-gray-700/30' : 'bg-gray-100'} transition-colors`}>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{submission.name}</td>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{submission.email}</td>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{submission.phone || '-'}</td>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{submission.subject || '-'}</td>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{submission.service || '-'}</td>
                      <td className={`px-6 py-4 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="text-accent-orange hover:text-orange-400 underline cursor-pointer max-w-xs truncate"
                          title="Click to view full message"
                        >
                          {submission.message.substring(0, 40)}...
                        </button>
                      </td>
                      <td className={`px-6 py-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {new Date(submission.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => deleteSubmission(submission.id)}
                          className="p-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-500 hover:text-red-600"
                          title="Delete submission"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-4">
              {submissions.map((submission) => (
                <div
                  key={submission.id}
                  className={`p-4 rounded-lg ${isDark ? 'bg-dark-card border border-gray-700' : 'bg-white border border-gray-200'}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{submission.name}</h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{submission.email}</p>
                    </div>
                    <button
                      onClick={() => deleteSubmission(submission.id)}
                      className="p-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  {submission.phone && <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>📱 {submission.phone}</p>}
                  {submission.subject && <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>📌 {submission.subject}</p>}
                  {submission.service && <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>🔧 {submission.service}</p>}
                  <p className={`text-sm mt-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{submission.message}</p>
                  <p className={`text-xs mt-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {new Date(submission.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Delete All Button */}
            {submissions.length > 0 && (
              <div className="mt-8 flex justify-center md:justify-end">
                <button
                  onClick={deleteAllSubmissions}
                  className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete All Submissions
                </button>
              </div>
            )}

            {/* Stats */}
            <div className="mt-8">
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Total submissions: <span className="font-bold text-accent-orange">{submissions.length}</span>
              </p>
            </div>
          </>
        )}

        {/* Message Modal */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className={`${isDark ? 'bg-dark-card' : 'bg-white'} rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl`}>
              {/* Modal Header */}
              <div className={`flex justify-between items-center p-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Full Message</h2>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className={`p-2 rounded-lg hover:bg-gray-700 transition-colors ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>From</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.name} ({selectedSubmission.email})</p>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Phone</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.phone || '-'}</p>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Subject</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.subject || '-'}</p>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Service</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.service || '-'}</p>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Pet Name</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.dog_name || '-'}</p>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Message</label>
                  <div className={`mt-2 p-4 rounded-lg ${isDark ? 'bg-dark-sidebar/50' : 'bg-gray-50'} whitespace-pre-wrap break-words`}>
                    <p className={`${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{selectedSubmission.message}</p>
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Submitted On</label>
                  <p className={`mt-1 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                    {new Date(selectedSubmission.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className={`flex gap-3 p-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    deleteSubmission(selectedSubmission.id)
                    setSelectedSubmission(null)
                  }}
                  className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
