import { Monitor, Shield, Cloud, FlaskConical, X, ChevronRight, Wifi, Snowflake } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'network',  icon: Monitor,      label: 'Network & Devices',      sub: 'Monitoring'        },
  { id: 'security', icon: Shield,        label: 'Cybersecurity',          sub: 'Access Control'    },
  { id: 'cloud',    icon: Cloud,         label: 'Cloud & Virtualization', sub: 'Management'        },
  { id: 'lab',      icon: FlaskConical,  label: 'Lab Automation',         sub: 'Tasks & Booking'   },
  { id: 'ac',       icon: Snowflake,     label: 'AC Control',             sub: 'ผังแอร์อาคาร'      },
]

const ROLE_LABELS = {
  admin:    { label: 'Administrator', color: 'text-sky-400',     bg: 'bg-sky-500/10 border-sky-500/20'     },
  teacher:  { label: 'Teacher',       color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  it_staff: { label: 'IT Staff',      color: 'text-violet-400',  bg: 'bg-violet-500/10 border-violet-500/20'  },
}

export function Sidebar({ activeTab, onTabChange, user, onClose, mobile }) {
  const role = ROLE_LABELS[user?.role] ?? ROLE_LABELS.it_staff

  return (
    <aside className="flex flex-col h-full bg-[#111827] border-r border-[#1E293B] w-64">
      {/* Header */}
      <div className="p-4 border-b border-[#1E293B] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <Monitor size={16} className="text-sky-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-100">Smart IT</p>
            <div className="flex items-center gap-1">
              <Wifi size={10} className="text-emerald-400" />
              <span className="text-[10px] text-emerald-400">Live</span>
            </div>
          </div>
        </div>
        {mobile && (
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200 p-1">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">
          เมนูหลัก
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => { onTabChange(item.id); if (mobile) onClose() }}
              className={`w-full text-left ${active ? 'sidebar-link-active' : 'sidebar-link'}`}
            >
              <Icon size={16} className="shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm leading-tight truncate">{item.label}</p>
                <p className={`text-[10px] leading-tight ${active ? 'text-sky-500/70' : 'text-gray-600'}`}>
                  {item.sub}
                </p>
              </div>
              {active && <ChevronRight size={14} className="text-sky-500 shrink-0" />}
            </button>
          )
        })}
      </nav>

      {/* User info */}
      <div className="p-3 border-t border-[#1E293B]">
        <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#1A2235]">
          <div className="w-8 h-8 rounded-full bg-[#243048] flex items-center justify-center text-sm font-bold text-gray-300 shrink-0">
            {user?.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-200 truncate">{user?.name}</p>
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${role.bg} ${role.color}`}>
              {role.label}
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
