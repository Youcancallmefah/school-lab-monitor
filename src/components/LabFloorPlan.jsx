import { useState } from 'react'
import { Monitor, User, Power, PowerOff, Wifi, X, Cpu } from 'lucide-react'
import { teacherPC, studentPCs, ROWS, LAB_NAME } from '../data/labData'

// ── Init state ───────────────────────────────────────────────
function initStates() {
  const s = { [teacherPC.id]: { on: teacherPC.defaultOn } }
  studentPCs.forEach((pc) => { s[pc.id] = { on: pc.defaultOn } })
  return s
}

// ── Individual PC desk button ────────────────────────────────
function PCDesk({ pc, isOn, isSelected, onToggle, onSelect, size = 'md' }) {
  const S = {
    sm: { box: 'w-10 h-11', icon: 14, text: 'text-[7px]' },
    md: { box: 'w-12 h-14', icon: 16, text: 'text-[8px]' },
    lg: { box: 'w-14 h-16', icon: 18, text: 'text-[9px]' },
  }[size]

  return (
    <button
      onClick={() => { onToggle(pc.id); onSelect(pc) }}
      className={`
        relative flex flex-col items-center justify-center gap-0.5 rounded-lg border
        transition-all duration-150 select-none
        ${S.box}
        ${isOn
          ? 'bg-sky-500/15 border-sky-500/40 shadow-[0_0_10px_rgba(56,189,248,0.18)]'
          : 'bg-[#0D1520] border-[#1C2B3A]'
        }
        ${isSelected
          ? 'ring-2 ring-sky-400 ring-offset-1 ring-offset-[#080C14] z-10'
          : 'hover:scale-105 hover:z-10 hover:border-sky-500/30'
        }
      `}
    >
      {/* Status dot */}
      <span
        className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full transition-colors
          ${isOn ? 'bg-emerald-400 pulse-dot' : 'bg-gray-700'}`}
      />
      <Monitor
        size={S.icon}
        className={`transition-colors ${isOn ? 'text-sky-400' : 'text-gray-700'}`}
      />
      <span
        className={`font-mono font-bold leading-none ${S.text}
          ${isOn ? 'text-sky-300' : 'text-gray-700'}`}
      >
        {pc.name}
      </span>
    </button>
  )
}

// ── Teacher PC (special styling) ─────────────────────────────
function TeacherDesk({ pc, isOn, isSelected, onToggle, onSelect }) {
  return (
    <button
      onClick={() => { onToggle(pc.id); onSelect(pc) }}
      className={`
        relative flex items-center gap-2 px-4 py-2 rounded-lg border
        transition-all duration-150
        ${isOn
          ? 'bg-indigo-500/15 border-indigo-500/40 shadow-[0_0_12px_rgba(129,140,248,0.2)]'
          : 'bg-[#0D1520] border-[#1C2B3A]'
        }
        ${isSelected ? 'ring-2 ring-indigo-400 ring-offset-1 ring-offset-[#080C14]' : 'hover:border-indigo-500/30'}
      `}
    >
      <span
        className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full
          ${isOn ? 'bg-emerald-400 pulse-dot' : 'bg-gray-700'}`}
      />
      <User size={16} className={isOn ? 'text-indigo-400' : 'text-gray-700'} />
      <div className="text-left">
        <p className={`text-[9px] font-semibold leading-none ${isOn ? 'text-indigo-300' : 'text-gray-600'}`}>
          PC-T
        </p>
        <p className={`text-[8px] leading-none mt-0.5 ${isOn ? 'text-indigo-400/70' : 'text-gray-700'}`}>
          ครูผู้สอน
        </p>
      </div>
    </button>
  )
}

// ── Detail Panel (selected PC info) ─────────────────────────
function DetailPanel({ pc, isOn, onClose, onToggle }) {
  if (!pc) return null
  const isTeacher = pc.id === 'T'
  return (
    <div className="card p-4 border-sky-500/20 border fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {isTeacher
            ? <User size={16} className="text-indigo-400" />
            : <Monitor size={16} className="text-sky-400" />
          }
          <div>
            <p className="text-sm font-bold text-gray-100">{pc.name}</p>
            {isTeacher && <p className="text-xs text-gray-500">{pc.label}</p>}
          </div>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-300 p-1">
          <X size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="bg-[#111827] rounded-lg p-2">
          <p className="text-gray-500 text-[10px]">IP Address</p>
          <p className="text-gray-200 font-mono">{pc.ip}</p>
        </div>
        <div className="bg-[#111827] rounded-lg p-2">
          <p className="text-gray-500 text-[10px]">สถานะ</p>
          <p className={`font-semibold ${isOn ? 'text-emerald-400' : 'text-red-400'}`}>
            {isOn ? '● เปิด' : '○ ปิด'}
          </p>
        </div>
        <div className="bg-[#111827] rounded-lg p-2 col-span-2">
          <p className="text-gray-500 text-[10px]">MAC Address</p>
          <p className="text-gray-300 font-mono">{pc.mac}</p>
        </div>
        {pc.spec && (
          <div className="bg-[#111827] rounded-lg p-2 col-span-2">
            <p className="text-gray-500 text-[10px] flex items-center gap-1"><Cpu size={9} /> สเปก</p>
            <p className="text-gray-300">{pc.spec}</p>
          </div>
        )}
      </div>

      <button
        onClick={() => onToggle(pc.id)}
        className={`w-full flex items-center justify-center gap-2 py-1.5 rounded-lg border text-xs font-medium transition-colors
          ${isOn
            ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
          }`}
      >
        {isOn ? <><PowerOff size={12} /> ปิดเครื่อง</> : <><Power size={12} /> เปิดเครื่อง</>}
      </button>
    </div>
  )
}

// ── Main Component ───────────────────────────────────────────
export function LabFloorPlan() {
  const [states, setStates]       = useState(initStates)
  const [selectedPC, setSelected] = useState(null)
  const [viewMode, setViewMode]   = useState('plan') // 'plan' | 'list'

  const toggle = (id) => {
    setStates((prev) => ({ ...prev, [id]: { on: !prev[id].on } }))
  }

  const setAllStudents = (on) => {
    setStates((prev) => {
      const next = { ...prev }
      studentPCs.forEach((pc) => { next[pc.id] = { on } })
      return next
    })
  }

  // Stats
  const totalStudent = studentPCs.length
  const onCount      = studentPCs.filter((pc) => states[pc.id]?.on).length
  const offCount     = totalStudent - onCount
  const teacherOn    = states[teacherPC.id]?.on

  // Selected info
  const selectedData = selectedPC === 'T'
    ? teacherPC
    : studentPCs.find((p) => p.id === selectedPC)
  const selectedOn = selectedPC ? states[selectedPC]?.on : false

  return (
    <div className="max-w-5xl mx-auto space-y-4">

      {/* ── Stats Bar ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'เครื่องทั้งหมด', value: totalStudent,      color: 'text-sky-400',     dot: 'bg-sky-500/20 border-sky-500/20'     },
          { label: 'เปิดอยู่',        value: onCount,            color: 'text-emerald-400', dot: 'bg-emerald-500/20 border-emerald-500/20' },
          { label: 'ปิดอยู่',         value: offCount,           color: 'text-gray-400',    dot: 'bg-gray-500/10 border-gray-500/20'    },
          { label: 'อัตราการใช้',     value: `${Math.round((onCount/totalStudent)*100)}%`, color: 'text-amber-400', dot: 'bg-amber-500/20 border-amber-500/20' },
        ].map((s) => (
          <div key={s.label} className={`card p-3 border ${s.dot} text-center`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        {/* View toggle */}
        <div className="flex gap-1 p-1 bg-[#111827] rounded-lg border border-[#1E293B]">
          {[
            { v: 'plan', label: 'ผังห้องแล็บ'  },
            { v: 'list', label: 'รายการเครื่อง' },
          ].map(({ v, label }) => (
            <button
              key={v}
              onClick={() => setViewMode(v)}
              className={`px-4 py-1.5 rounded text-xs font-medium transition-all
                ${viewMode === v
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                  : 'text-gray-400 hover:text-gray-200'
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2 sm:ml-auto flex-wrap">
          <button
            onClick={() => setAllStudents(true)}
            className="btn-secondary flex items-center gap-1.5 py-1.5 text-xs"
          >
            <Power size={12} className="text-emerald-400" /> เปิดทั้งหมด
          </button>
          <button
            onClick={() => setAllStudents(false)}
            className="btn-secondary flex items-center gap-1.5 py-1.5 text-xs"
          >
            <PowerOff size={12} className="text-red-400" /> ปิดทั้งหมด
          </button>
        </div>
      </div>

      {/* ── FLOOR PLAN VIEW ── */}
      {viewMode === 'plan' && (
        <div className="flex flex-col lg:flex-row gap-4">

          {/* Room */}
          <div className="flex-1 min-w-0">
            {/* Scrollable wrapper for small screens */}
            <div className="overflow-x-auto">
              <div
                className="relative rounded-xl p-4 border border-[#1A2A3A] min-w-[520px]"
                style={{
                  background: '#070C14',
                  backgroundImage: `
                    linear-gradient(to right, #0F1A26 1px, transparent 1px),
                    linear-gradient(to bottom, #0F1A26 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              >
                {/* ── Whiteboard ── */}
                <div className="mb-4">
                  <div className="rounded-lg bg-[#111E2E] border border-[#1E3A5A] h-8 flex items-center justify-center">
                    <p className="text-[10px] text-gray-600 tracking-[0.2em] uppercase">
                      — กระดาน / หน้าจอโปรเจกเตอร์ —
                    </p>
                  </div>
                </div>

                {/* ── Teacher area ── */}
                <div className="flex justify-center mb-5">
                  <TeacherDesk
                    pc={teacherPC}
                    isOn={teacherOn}
                    isSelected={selectedPC === teacherPC.id}
                    onToggle={toggle}
                    onSelect={(pc) => setSelected(pc.id)}
                  />
                </div>

                {/* ── Divider ── */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-px bg-[#1A2A3A]" />
                  <span className="text-[9px] text-gray-700 tracking-widest uppercase">นักเรียน</span>
                  <div className="flex-1 h-px bg-[#1A2A3A]" />
                </div>

                {/* ── Student rows ── */}
                <div className="space-y-2">
                  {ROWS.map((row) => {
                    const rowPCs   = studentPCs.filter((p) => p.row === row.label)
                    const leftPCs  = rowPCs.filter((p) => p.side === 'left')
                    const rightPCs = rowPCs.filter((p) => p.side === 'right')
                    const rowOn    = rowPCs.filter((p) => states[p.id]?.on).length

                    return (
                      <div key={row.label} className="flex items-center gap-3">
                        {/* Row label */}
                        <div className="w-5 shrink-0 text-center">
                          <span className="text-[10px] font-bold text-gray-700">{row.label}</span>
                        </div>

                        {/* Left 4 PCs */}
                        <div className="flex gap-1.5">
                          {leftPCs.map((pc) => (
                            <PCDesk
                              key={pc.id}
                              pc={pc}
                              isOn={states[pc.id]?.on}
                              isSelected={selectedPC === pc.id}
                              onToggle={toggle}
                              onSelect={(p) => setSelected(p.id)}
                            />
                          ))}
                        </div>

                        {/* Aisle */}
                        <div className="w-6 shrink-0 flex flex-col items-center gap-0.5">
                          <div className="h-full w-px bg-[#1A2A3A]" style={{ minHeight: 56 }} />
                        </div>

                        {/* Right 4 PCs */}
                        <div className="flex gap-1.5">
                          {rightPCs.map((pc) => (
                            <PCDesk
                              key={pc.id}
                              pc={pc}
                              isOn={states[pc.id]?.on}
                              isSelected={selectedPC === pc.id}
                              onToggle={toggle}
                              onSelect={(p) => setSelected(p.id)}
                            />
                          ))}
                        </div>

                        {/* Row status */}
                        <div className="ml-1 shrink-0">
                          <span className={`text-[9px] font-mono ${rowOn === 8 ? 'text-emerald-500' : rowOn === 0 ? 'text-gray-700' : 'text-amber-500/70'}`}>
                            {rowOn}/8
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* ── Door ── */}
                <div className="mt-5 flex items-center gap-2">
                  <div
                    className="w-12 h-5 rounded-sm border border-[#243048] bg-[#0D1520] flex items-center justify-center"
                  >
                    <span className="text-[8px] text-gray-600">ประตู</span>
                  </div>
                  <div className="flex-1 h-px bg-[#1A2A3A]" />
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#0F1A26]">
                  <span className="flex items-center gap-1.5 text-[9px] text-gray-500">
                    <span className="w-2.5 h-2.5 rounded border border-sky-500/40 bg-sky-500/15" /> เปิด
                  </span>
                  <span className="flex items-center gap-1.5 text-[9px] text-gray-500">
                    <span className="w-2.5 h-2.5 rounded border border-[#1C2B3A] bg-[#0D1520]" /> ปิด
                  </span>
                  <span className="ml-auto text-[9px] text-gray-700">
                    คลิกเครื่องเพื่อดูรายละเอียด / เปิด-ปิด
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Detail panel */}
          <div className="lg:w-56 shrink-0">
            {selectedData ? (
              <DetailPanel
                pc={selectedData}
                isOn={selectedOn}
                onClose={() => setSelected(null)}
                onToggle={toggle}
              />
            ) : (
              <div className="card p-4 text-center text-xs text-gray-600 border-dashed border-[#1E293B]">
                <Monitor size={20} className="mx-auto mb-2 text-gray-700" />
                <p>คลิกเครื่องคอมพิวเตอร์</p>
                <p>เพื่อดูรายละเอียด</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── LIST VIEW ── */}
      {viewMode === 'list' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1E293B] bg-[#111827]">
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">เครื่อง</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">แถว</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden sm:table-cell">IP Address</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">MAC Address</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">สถานะ</th>
                  <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ควบคุม</th>
                </tr>
              </thead>
              <tbody>
                {/* Teacher */}
                <tr className="border-b border-[#1E293B] bg-indigo-500/5">
                  <td className="px-4 py-2 text-xs font-medium text-indigo-300">PC-T (ครู)</td>
                  <td className="px-4 py-2 text-xs text-gray-500">—</td>
                  <td className="px-4 py-2 text-xs font-mono text-gray-400 hidden sm:table-cell">{teacherPC.ip}</td>
                  <td className="px-4 py-2 text-xs font-mono text-gray-500 hidden lg:table-cell">{teacherPC.mac}</td>
                  <td className="px-4 py-2">
                    <span className={states[teacherPC.id]?.on ? 'badge-online' : 'badge-offline'}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {states[teacherPC.id]?.on ? 'เปิด' : 'ปิด'}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => toggle(teacherPC.id)}
                      className={`px-3 py-1 rounded text-[11px] font-medium border transition-colors
                        ${states[teacherPC.id]?.on
                          ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                          : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                        }`}
                    >
                      {states[teacherPC.id]?.on ? 'ปิด' : 'เปิด'}
                    </button>
                  </td>
                </tr>
                {/* Students */}
                {studentPCs.map((pc) => {
                  const isOn = states[pc.id]?.on
                  return (
                    <tr key={pc.id} className="table-row">
                      <td className="px-4 py-2 text-xs font-mono text-gray-200">{pc.name}</td>
                      <td className="px-4 py-2 text-xs text-gray-500">
                        แถว {pc.row} — {pc.side === 'left' ? 'ซ้าย' : 'ขวา'}
                      </td>
                      <td className="px-4 py-2 text-xs font-mono text-gray-400 hidden sm:table-cell">{pc.ip}</td>
                      <td className="px-4 py-2 text-xs font-mono text-gray-600 hidden lg:table-cell">{pc.mac}</td>
                      <td className="px-4 py-2">
                        <span className={isOn ? 'badge-online' : 'badge-offline'}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          {isOn ? 'เปิด' : 'ปิด'}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => toggle(pc.id)}
                          className={`px-3 py-1 rounded text-[11px] font-medium border transition-colors
                            ${isOn
                              ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                              : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                            }`}
                        >
                          {isOn ? 'ปิด' : 'เปิด'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
