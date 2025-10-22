import React from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { label: 'Dashboard', path: '/admin-panel' },
  { label: 'Bookings/queries', path: '/admin-panel/bookings' },
  { label: 'Deals popup', path: '/admin-panel/deals' },
  { label: 'Ad banner', path: '/admin-panel/ad-banner' },
  { label: 'Navbar', path: '/admin-panel/navbar' },
  { label: 'Landing page', path: '/admin-panel/landing' },
  { label: 'Services page', path: '/admin-panel/services' },
  { label: 'Gallery page', path: '/admin-panel/gallery' },
  { label: 'About us page', path: '/admin-panel/about' },
  { label: 'Contact page', path: '/admin-panel/contact' },
  { label: 'Footer', path: '/admin-panel/footer' },
  { label: 'WhatsApp floating icon', path: '/admin-panel/whatsapp' },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { isDark } = useTheme()

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30 pt-14"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar - Increased width to w-72, reduced height with tight spacing */}
      <aside
        className={`fixed left-0 top-14 bottom-0 w-72 transition-transform duration-300 z-40 md:z-10 
        ${isDark ? 'bg-dark-sidebar' : 'bg-gray-50'} border-r ${isDark ? 'border-gray-800' : 'border-gray-200'}
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent hover:scrollbar-thumb-gray-500`}
        style={{
          scrollbarWidth: 'thin',
        }}
      >
        <style>{`
          aside::-webkit-scrollbar {
            width: 2px;
          }
          aside::-webkit-scrollbar-track {
            background: transparent;
          }
          aside::-webkit-scrollbar-thumb {
            background: ${isDark ? '#4a5568' : '#9ca3af'};
            border-radius: 1px;
          }
          aside::-webkit-scrollbar-thumb:hover {
            background: ${isDark ? '#718096' : '#6b7280'};
          }
        `}</style>

        <div className="flex flex-col h-full p-3">
          {/* Navigation Title */}
          <div className="mb-3">
            <h2 className={`text-xs font-bold tracking-wider ${isDark ? 'text-accent-orange' : 'text-orange-600'}`}>
              NAVIGATION
            </h2>
          </div>

          {/* Menu Items - Tight spacing */}
          <nav className="flex-1 space-y-0 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                end={item.path === '/admin-panel'}
                className={({ isActive }) =>
                  `block px-3 py-2 text-sm transition-colors rounded ${
                    isActive
                      ? isDark
                        ? 'bg-dark-card text-accent-orange'
                        : 'bg-orange-100 text-orange-600'
                      : isDark
                        ? 'text-gray-300 hover:text-white hover:bg-dark-card'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Footer Section */}
          <div className={`border-t ${isDark ? 'border-gray-800' : 'border-gray-200'} pt-2 space-y-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <div>
              <p className="font-semibold text-xs">Last login:</p>
              <p className="text-xs">-</p>
            </div>
            <div>
              <p className="font-semibold text-xs">Current login:</p>
              <p className="text-xs">-</p>
            </div>
            <div className={`text-center py-1 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'} mt-1`}>
              <p className="text-xs">© 2025</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
