import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import {
  Monitor, Wifi, WifiOff, AlertTriangle, Activity, Search, TrendingUp,
} from 'lucide-react'
import { StatCard } from '../shared/StatCard'
import { StatusBadge } from '../shared/StatusBadge'
import {
  computers, accessPoints, networkTrafficData, internetUsageData,
} from '../../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-mono font-semibold">{p.value} Mbps</span>
        </p>
      ))}
    </div>
  )
}

const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <p className="text-gray-300">{label}: <span className="font-mono font-semibold text-sky-400">{payload[0]?.value}%</span></p>
    </div>
  )
}

export function NetworkMonitoring() {
  const [search, setSearch] = useState('')

  const online = computers.filter((c) => c.status === 'online').length
  const offline = computers.filter((c) => c.status === 'offline').length
  const apOnline = accessPoints.filter((a) => a.status === 'online').length
  const filtered = computers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.ip.includes(search) ||
      c.mac.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Monitor}     label="อุปกรณ์ทั้งหมด"  value={computers.length}  sub="ในระบบ"     accent="sky"     />
        <StatCard icon={Activity}    label="Online"           value={online}             sub="เชื่อมต่ออยู่" accent="emerald" />
        <StatCard icon={WifiOff}     label="Offline"          value={offline}            sub="ไม่ตอบสนอง"  accent="red"     />
        <StatCard icon={Wifi}        label="Access Points"   value={`${apOnline}/3`}    sub="AP ออนไลน์"  accent="indigo"  />
      </div>

      {/* Alert cards */}
      {offline > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="card border-amber-500/30 p-3 flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg shrink-0">
              <AlertTriangle size={16} className="text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-amber-300">อุปกรณ์ออฟไลน์</p>
              <p className="text-xs text-gray-400 mt-0.5">
                พบ {offline} เครื่องที่ไม่ตอบสนอง — กรุณาตรวจสอบ
              </p>
            </div>
          </div>
          <div className="card border-red-500/30 p-3 flex items-start gap-3">
            <div className="p-2 bg-red-500/10 rounded-lg shrink-0">
              <TrendingUp size={16} className="text-red-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-300">High Bandwidth Usage</p>
              <p className="text-xs text-gray-400 mt-0.5">PC-LAB1-11 ใช้งาน 145 Mbps เกินขีดจำกัด</p>
            </div>
          </div>
        </div>
      )}

      {/* Access Points */}
      <div>
        <h2 className="text-sm font-semibold text-gray-300 mb-3">สถานะ Access Points</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {accessPoints.map((ap) => (
            <div key={ap.id} className={`card p-4 border ${ap.status === 'online' ? 'border-emerald-500/20' : 'border-red-500/20'}`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-200">{ap.name}</p>
                <StatusBadge status={ap.status} />
              </div>
              <p className="text-xs font-mono text-gray-500">{ap.ip}</p>
              {ap.status === 'online' ? (
                <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                  <div className="bg-[#111827] rounded-lg p-2">
                    <p className="text-lg font-bold text-sky-400">{ap.clients}</p>
                    <p className="text-[10px] text-gray-500">Clients</p>
                  </div>
                  <div className="bg-[#111827] rounded-lg p-2">
                    <p className="text-lg font-bold text-emerald-400">{ap.signal} dBm</p>
                    <p className="text-[10px] text-gray-500">Signal</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-red-400 mt-2">ไม่สามารถเชื่อมต่อได้</p>
              )}
              {ap.uptime && <p className="text-[10px] text-gray-600 mt-2">Uptime: {ap.uptime}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Network Traffic */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-300">Network Traffic</h2>
            <span className="text-xs text-gray-500 bg-[#111827] px-2 py-1 rounded">ย้อนหลัง 6 ชั่วโมง</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={networkTrafficData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 10, fill: '#6B7280' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="download" stroke="#38BDF8" strokeWidth={2} dot={false} name="Download" />
              <Line type="monotone" dataKey="upload"   stroke="#818CF8" strokeWidth={2} dot={false} name="Upload"   />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Internet Usage */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-300">Internet Usage by Category</h2>
            <span className="text-xs text-gray-500 bg-[#111827] px-2 py-1 rounded">วันนี้</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={internetUsageData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 10, fill: '#6B7280' }} unit="%" />
              <Tooltip content={<BarTooltip />} />
              <Bar dataKey="usage" fill="#38BDF8" radius={[4, 4, 0, 0]} name="Usage %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Device Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
          <h2 className="text-sm font-semibold text-gray-300 flex-1">สถานะคอมพิวเตอร์ในห้องแล็บ</h2>
          <div className="relative w-full sm:w-60">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหา Device / IP / MAC"
              className="input-field w-full pl-9 py-1.5 text-xs"
            />
          </div>
        </div>

        {/* Visual grid */}
        <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-4">
          {computers.map((c) => (
            <div
              key={c.id}
              title={`${c.name}\n${c.ip}\n${c.status}`}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center cursor-default transition-transform hover:scale-105 border text-center p-1
                ${c.status === 'online'
                  ? 'bg-emerald-500/10 border-emerald-500/20'
                  : 'bg-red-500/10 border-red-500/20'
                }`}
            >
              <Monitor size={14} className={c.status === 'online' ? 'text-emerald-400' : 'text-red-400'} />
              <p className="text-[9px] font-mono leading-tight mt-0.5 text-gray-400 truncate w-full px-1">
                {c.name.replace('PC-', '')}
              </p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1E293B] bg-[#111827]">
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">Device Name</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">IP Address</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden md:table-cell">MAC Address</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">Status</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden sm:table-cell">Ping</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="table-row">
                    <td className="px-4 py-2.5 font-mono text-xs text-gray-200">{c.name}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-gray-300">{c.ip}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-gray-500 hidden md:table-cell">{c.mac}</td>
                    <td className="px-4 py-2.5"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-2.5 text-xs text-gray-400 hidden sm:table-cell">
                      {c.ping ? <span className="font-mono text-emerald-400">{c.ping} ms</span> : <span className="text-red-400">—</span>}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-gray-500 hidden lg:table-cell">{c.lastSeen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-6">ไม่พบอุปกรณ์ที่ค้นหา</p>
          )}
        </div>
      </div>
    </div>
  )
}
