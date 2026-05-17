import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import {
  Users, HardDrive, Server, Cpu, Plus, Pencil, Trash2, Cloud,
} from 'lucide-react'
import { StatCard } from '../shared/StatCard'
import { StatusBadge } from '../shared/StatusBadge'
import { Modal } from '../shared/Modal'
import { labUsers, cloudStorage, vms, cpuRamHistory } from '../../data/mockData'

function UsageBar({ value, max = 100, color = 'sky' }) {
  const pct = Math.min((value / max) * 100, 100)
  const colorMap = {
    sky:     'bg-sky-500',
    indigo:  'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber:   'bg-amber-500',
    red:     'bg-red-500',
  }
  const pick = pct > 85 ? 'red' : pct > 65 ? 'amber' : color
  return (
    <div className="w-full bg-[#111827] rounded-full h-1.5 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${colorMap[pick]}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-mono font-semibold">{p.value}%</span>
        </p>
      ))}
    </div>
  )
}

export function CloudVirtualization() {
  const [users, setUsers] = useState(labUsers)
  const [search, setSearch] = useState('')
  const [deleteModal, setDeleteModal] = useState(null)
  const [addModal, setAddModal] = useState(false)

  const filtered = users.filter(
    (u) =>
      u.name.includes(search) ||
      u.username.includes(search) ||
      u.dept.includes(search)
  )

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
    setDeleteModal(null)
  }

  const active = users.filter((u) => u.status === 'active').length

  return (
    <div className="space-y-5">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Users}     label="ผู้ใช้ทั้งหมด"  value={users.length}         sub="บัญชีในระบบ" accent="sky"     />
        <StatCard icon={Users}     label="Active Users"    value={active}                sub="เปิดใช้งาน"  accent="emerald" />
        <StatCard icon={Server}    label="Virtual Machines" value={`${vms.filter(v => v.status === 'running').length}/${vms.length}`} sub="กำลังรัน" accent="indigo" />
        <StatCard icon={Cloud}     label="Cloud Storage"   value="93.7 TB"              sub="ใช้งานรวม"   accent="violet"  />
      </div>

      {/* CPU / RAM Chart */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu size={15} className="text-sky-400" />
            <h2 className="text-sm font-semibold text-gray-300">Server CPU & RAM Usage</h2>
          </div>
          <span className="text-xs text-gray-500 bg-[#111827] px-2 py-1 rounded">WIN-SERVER-01</span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={cpuRamHistory} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#38BDF8" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorRam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#818CF8" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#6B7280' }} />
            <YAxis tick={{ fontSize: 10, fill: '#6B7280' }} unit="%" domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="cpu" stroke="#38BDF8" strokeWidth={2} fill="url(#colorCpu)" name="CPU" />
            <Area type="monotone" dataKey="ram" stroke="#818CF8" strokeWidth={2} fill="url(#colorRam)" name="RAM" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* VM Status Cards */}
      <div>
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Virtual Machines / Servers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {vms.map((vm) => (
            <div key={vm.id} className={`card p-4 border ${vm.status === 'running' ? 'border-emerald-500/20' : 'border-[#243048]'}`}>
              <div className="flex items-center justify-between mb-2">
                <Server size={14} className={vm.status === 'running' ? 'text-emerald-400' : 'text-gray-500'} />
                <StatusBadge status={vm.status} />
              </div>
              <p className="text-sm font-semibold text-gray-200 mt-1">{vm.name}</p>
              <p className="text-[10px] text-gray-500 mb-3">{vm.os}</p>

              {vm.status === 'running' ? (
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>CPU</span><span className="text-gray-300">{vm.cpu}%</span>
                    </div>
                    <UsageBar value={vm.cpu} color="sky" />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>RAM</span><span className="text-gray-300">{vm.ram}%</span>
                    </div>
                    <UsageBar value={vm.ram} color="indigo" />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Disk</span><span className="text-gray-300">{vm.disk}%</span>
                    </div>
                    <UsageBar value={vm.disk} color="emerald" />
                  </div>
                  <p className="text-[10px] text-gray-600 pt-1">Uptime: {vm.uptime}</p>
                </div>
              ) : (
                <p className="text-xs text-gray-500">VM หยุดทำงาน</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Cloud Storage */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <HardDrive size={15} className="text-sky-400" />
          <h2 className="text-sm font-semibold text-gray-300">Cloud Storage Usage</h2>
        </div>
        <div className="space-y-4">
          {cloudStorage.map((s) => {
            const pct = ((s.used / s.total) * 100).toFixed(1)
            return (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm text-gray-200">{s.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{s.used} / {s.total} {s.unit}</span>
                    <span className="text-xs font-semibold" style={{ color: s.color }}>{pct}%</span>
                  </div>
                </div>
                <div className="w-full bg-[#111827] rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* User Management */}
      <div className="card overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 py-3 border-b border-[#1E293B]">
          <div className="flex items-center gap-2 flex-1">
            <Users size={15} className="text-sky-400" />
            <h2 className="text-sm font-semibold text-gray-300">จัดการบัญชีผู้ใช้</h2>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาผู้ใช้..."
              className="input-field text-xs py-1.5 w-44"
            />
            <button
              onClick={() => setAddModal(true)}
              className="btn-primary flex items-center gap-1 py-1.5"
            >
              <Plus size={13} /> เพิ่ม
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#111827]">
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ชื่อ</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden sm:table-cell">Username</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden md:table-cell">Role</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">แผนก</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">Login ล่าสุด</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden xl:table-cell">Storage</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">สถานะ</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="table-row">
                  <td className="px-4 py-2.5 text-xs text-gray-200">{u.name}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-gray-400 hidden sm:table-cell">{u.username}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden md:table-cell">{u.role}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden lg:table-cell">{u.dept}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden lg:table-cell">{u.lastLogin}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden xl:table-cell">{u.storage} GB</td>
                  <td className="px-4 py-2.5"><StatusBadge status={u.status} /></td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 text-gray-400 hover:text-sky-400 hover:bg-sky-500/10 rounded transition-colors">
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => setDeleteModal(u)}
                        className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-500 py-6">ไม่พบผู้ใช้</p>
        )}
      </div>

      {/* Delete Modal */}
      <Modal
        open={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="ลบบัญชีผู้ใช้"
        footer={
          <>
            <button onClick={() => setDeleteModal(null)} className="btn-secondary">ยกเลิก</button>
            <button onClick={() => handleDelete(deleteModal?.id)} className="btn-danger">ลบบัญชี</button>
          </>
        }
      >
        <p>คุณต้องการลบบัญชี <span className="font-semibold text-gray-100">{deleteModal?.name}</span> ใช่หรือไม่?</p>
        <p className="text-gray-500 text-xs mt-1">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
      </Modal>

      {/* Add User Modal */}
      <Modal
        open={addModal}
        onClose={() => setAddModal(false)}
        title="เพิ่มบัญชีผู้ใช้ใหม่"
        footer={
          <>
            <button onClick={() => setAddModal(false)} className="btn-secondary">ยกเลิก</button>
            <button onClick={() => setAddModal(false)} className="btn-primary">บันทึก</button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">ชื่อ-นามสกุล</label>
            <input type="text" className="input-field w-full" placeholder="เช่น ครูสมชาย ใจดี" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Username</label>
            <input type="text" className="input-field w-full" placeholder="somchai.j" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Role</label>
            <select className="input-field w-full">
              <option>Teacher</option>
              <option>IT Staff</option>
              <option>Admin</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">แผนก</label>
            <input type="text" className="input-field w-full" placeholder="คณิตศาสตร์" />
          </div>
        </div>
      </Modal>
    </div>
  )
}
