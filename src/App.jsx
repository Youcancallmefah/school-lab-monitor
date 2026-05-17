import { Monitor, LogOut, Wifi } from 'lucide-react'
import { useAuth } from './context/AuthContext'
import { LoginPage } from './components/auth/LoginPage'
import { LabFloorPlan } from './components/LabFloorPlan'
import { LAB_NAME } from './data/labData'

const ROLE_LABELS = {
  admin:    'Administrator',
  teacher:  'Teacher',
  it_staff: 'IT Staff',
}

function AppHeader({ user, logout }) {
  return (
    <header className="h-14 bg-[#111827] border-b border-[#1E293B] flex items-center px-4 gap-3 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
          <Monitor size={16} className="text-sky-400" />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-bold text-gray-100 leading-tight">Smart IT</p>
          <div className="flex items-center gap-1">
            <Wifi size={9} className="text-emerald-400" />
            <span className="text-[9px] text-emerald-400">Live</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="flex-1 px-2 sm:px-4 border-l border-[#1E293B] ml-1">
        <p className="text-sm font-semibold text-gray-100 truncate">{LAB_NAME}</p>
        <p className="text-[10px] text-gray-500 hidden sm:block">ผังห้องแล็บคอมพิวเตอร์</p>
      </div>

      {/* User info */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#243048] flex items-center justify-center text-xs font-bold text-gray-300">
            {user?.avatar}
          </div>
          <div>
            <p className="text-xs font-medium text-gray-200 leading-tight">{user?.name}</p>
            <p className="text-[10px] text-gray-500 leading-tight">{ROLE_LABELS[user?.role]}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 transition-colors text-xs px-2 py-1.5 rounded hover:bg-red-500/10"
        >
          <LogOut size={14} />
          <span className="hidden sm:inline">ออกจากระบบ</span>
        </button>
      </div>
    </header>
  )
}

export default function App() {
  const { user, logout } = useAuth()

  if (!user) return <LoginPage />

  return (
    <div className="h-screen flex flex-col bg-[#0B0F1A] overflow-hidden">
      <AppHeader user={user} logout={logout} />
      <main className="flex-1 overflow-y-auto p-4 lg:p-6">
        <LabFloorPlan />
      </main>
    </div>
  )
}
