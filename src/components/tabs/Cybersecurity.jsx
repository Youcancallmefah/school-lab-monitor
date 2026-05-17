import { useState } from 'react'
import { Shield, AlertTriangle, Radio, Globe, Clock, ShieldCheck, ShieldX } from 'lucide-react'
import { StatCard } from '../shared/StatCard'
import { StatusBadge } from '../shared/StatusBadge'
import { securityAlerts, rogueDevices, blockedSites, securityTimeline } from '../../data/mockData'

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none
        ${checked ? 'bg-sky-500' : 'bg-[#374151]'}`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-200
          ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  )
}

const SEVERITY_MAP = {
  critical: { border: 'border-red-500/30',   bg: 'bg-red-500/5',    icon: 'text-red-400',   dot: 'bg-red-500'    },
  warning:  { border: 'border-amber-500/30', bg: 'bg-amber-500/5',  icon: 'text-amber-400', dot: 'bg-amber-500'  },
  info:     { border: 'border-sky-500/20',   bg: 'bg-sky-500/5',    icon: 'text-sky-400',   dot: 'bg-sky-500'    },
}

export function Cybersecurity() {
  const [webFilter, setWebFilter] = useState(true)
  const [sites, setSites] = useState(blockedSites)

  const critical = securityAlerts.filter((a) => a.severity === 'critical').length
  const warning  = securityAlerts.filter((a) => a.severity === 'warning').length
  const unresolved = securityAlerts.filter((a) => a.status === 'unresolved').length

  const toggleSite = (id) => {
    setSites((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)))
  }

  return (
    <div className="space-y-5">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={ShieldX}     label="Critical Alerts"   value={critical}   sub="ต้องแก้ไขด่วน"   accent="red"     />
        <StatCard icon={AlertTriangle} label="Warnings"         value={warning}    sub="ต้องตรวจสอบ"     accent="amber"   />
        <StatCard icon={Radio}        label="Rogue Devices"     value={rogueDevices.length} sub="อุปกรณ์ไม่รู้จัก" accent="red"  />
        <StatCard icon={ShieldCheck}  label="ยังไม่แก้ไข"       value={unresolved} sub="รออยู่"           accent="violet"  />
      </div>

      {/* Alert Table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E293B]">
          <h2 className="text-sm font-semibold text-gray-300">Security Alerts</h2>
          <span className="text-xs text-gray-500">{securityAlerts.length} รายการวันนี้</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#111827]">
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ความรุนแรง</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ประเภท</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden sm:table-cell">อุปกรณ์ / ผู้ใช้</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">รายละเอียด</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">สถานะ</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden md:table-cell">เวลา</th>
              </tr>
            </thead>
            <tbody>
              {securityAlerts.map((a) => (
                <tr key={a.id} className="table-row">
                  <td className="px-4 py-2.5"><StatusBadge status={a.severity} /></td>
                  <td className="px-4 py-2.5 text-xs text-gray-200 font-medium">{a.type}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-gray-400 hidden sm:table-cell max-w-[160px] truncate">{a.device}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden lg:table-cell max-w-xs truncate">{a.message}</td>
                  <td className="px-4 py-2.5"><StatusBadge status={a.status} /></td>
                  <td className="px-4 py-2.5 text-xs text-gray-500 font-mono hidden md:table-cell">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Rogue Devices */}
        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1E293B]">
            <div className="w-2 h-2 rounded-full bg-red-500 pulse-dot" />
            <h2 className="text-sm font-semibold text-gray-300">Rogue Device Detection</h2>
          </div>
          <div className="p-4 space-y-3">
            {rogueDevices.length === 0 ? (
              <p className="text-sm text-emerald-400 flex items-center gap-2">
                <Shield size={14} /> ไม่พบอุปกรณ์ที่ไม่รู้จัก
              </p>
            ) : (
              rogueDevices.map((d) => (
                <div key={d.id} className="bg-red-500/5 border border-red-500/20 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-mono font-semibold text-red-300">{d.mac}</p>
                    <StatusBadge status="critical" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-[10px] text-gray-400">
                    <div><span className="text-gray-600">AP:</span> {d.ap}</div>
                    <div><span className="text-gray-600">Signal:</span> {d.signal} dBm</div>
                    <div><span className="text-gray-600">พบ:</span> {d.firstSeen}</div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="btn-danger text-[11px] py-1 px-3">Block Device</button>
                    <button className="btn-secondary text-[11px] py-1 px-3">Investigate</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Web Filtering */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E293B]">
            <div className="flex items-center gap-2">
              <Globe size={15} className="text-sky-400" />
              <h2 className="text-sm font-semibold text-gray-300">Web Filtering Policy</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{webFilter ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}</span>
              <ToggleSwitch checked={webFilter} onChange={setWebFilter} />
            </div>
          </div>
          <div className="p-4 space-y-2">
            {sites.map((s) => (
              <div key={s.id} className="flex items-center justify-between py-2 border-b border-[#1E293B] last:border-0">
                <div>
                  <p className="text-xs font-mono text-gray-200">{s.domain}</p>
                  <p className="text-[10px] text-gray-500">{s.category}</p>
                </div>
                <ToggleSwitch
                  checked={s.enabled && webFilter}
                  onChange={() => webFilter && toggleSite(s.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security Log Timeline */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={15} className="text-sky-400" />
          <h2 className="text-sm font-semibold text-gray-300">Security Log Timeline</h2>
        </div>
        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#243048]" />
          <div className="space-y-3">
            {securityTimeline.map((event, i) => {
              const m = SEVERITY_MAP[event.severity]
              return (
                <div key={i} className="flex items-start gap-3 pl-5 relative">
                  <div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#0B0F1A] ${m.dot}`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono ${m.icon}`}>{event.time}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${m.bg} ${m.icon} border ${m.border}`}>
                        {event.severity}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 mt-0.5">{event.event}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
