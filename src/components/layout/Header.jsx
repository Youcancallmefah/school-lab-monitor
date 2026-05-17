import { Menu, Bell, LogOut, RefreshCw } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const TAB_LABELS = {
  network:  'Network & Device Monitoring',
  security: 'Cybersecurity & Access Control',
  cloud:    'Cloud & Virtualization Management',
  lab:      'Lab Automation & Tasks',
  ac:       'AC Control — ผังแอร์อาคาร',
}

const NOW = new Date().toLocaleString('th-TH', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function Header({ activeTab, onMenuClick }) {
  const { logout } = useAuth()

  return (
    <header className="h-14 bg-[#111827] border-b border-[#1E293B] flex items-center px-4 gap-3 shrink-0">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden text-gray-400 hover:text-gray-200 p-1 rounded transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500">Smart IT</p>
        <p className="text-sm font-semibold text-gray-100 truncate">{TAB_LABELS[activeTab]}</p>
      </div>

      {/* Timestamp */}
      <p className="hidden sm:block text-xs text-gray-500 font-mono shrink-0">{NOW}</p>

      {/* Refresh */}
      <button className="text-gray-400 hover:text-sky-400 p-2 rounded-lg hover:bg-sky-500/10 transition-colors">
        <RefreshCw size={16} />
      </button>

      {/* Alerts */}
      <button className="relative text-gray-400 hover:text-amber-400 p-2 rounded-lg hover:bg-amber-500/10 transition-colors">
        <Bell size={16} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
      </button>

      {/* Logout */}
      <button
        onClick={logout}
        className="text-gray-400 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors"
        title="ออกจากระบบ"
      >
        <LogOut size={16} />
      </button>
    </header>
  )
}
