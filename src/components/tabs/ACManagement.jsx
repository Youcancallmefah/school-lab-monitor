import { useState } from 'react'
import { Snowflake, Wind, Zap, Thermometer, PowerOff, Power } from 'lucide-react'
import { acFloors } from '../../data/acData'

// ── Room type visual config ──────────────────────────────────
const ROOM_CFG = {
  classroom: { bg: '#141E30', border: '#1E3048', nameColor: '#4A7AB5', label: 'ห้องเรียน'   },
  lab:       { bg: '#0C1E2E', border: '#0F3850', nameColor: '#0E86A8', label: 'ห้องแล็บ'    },
  office:    { bg: '#161228', border: '#22184A', nameColor: '#6A5AB0', label: 'ห้องครู'      },
  meeting:   { bg: '#181528', border: '#241A48', nameColor: '#7060A8', label: 'ห้องประชุม'  },
  library:   { bg: '#0C1E28', border: '#103540', nameColor: '#0E8888', label: 'ห้องสมุด'    },
  special:   { bg: '#181528', border: '#281A48', nameColor: '#8060A8', label: 'ห้องพิเศษ'   },
  corridor:  { bg: '#0A1018', border: '#0F1828', nameColor: '#304050', label: ''             },
  toilet:    { bg: '#0A1018', border: '#0F1828', nameColor: '#304050', label: ''             },
  stairs:    { bg: '#0A1018', border: '#0F1828', nameColor: '#304050', label: ''             },
  storage:   { bg: '#0A1018', border: '#0F1828', nameColor: '#304050', label: ''             },
}

// ── Initialize AC states from data ──────────────────────────
function initStates(floors) {
  const s = {}
  floors.forEach((f) =>
    f.rooms.forEach((r) =>
      r.acs.forEach((ac) => {
        s[ac.id] = { on: ac.defaultOn, temp: ac.defaultTemp }
      })
    )
  )
  return s
}

// ── AC Unit Button ───────────────────────────────────────────
function AcUnit({ ac, state, onToggle, onTempChange, compact }) {
  const isOn = state?.on

  return (
    <div className="flex flex-col items-center gap-0.5">
      <button
        onClick={() => onToggle(ac.id)}
        title={`${ac.label} — คลิกเพื่อ${isOn ? 'ปิด' : 'เปิด'}`}
        className={`relative flex flex-col items-center justify-center rounded-lg transition-all duration-200 border
          ${compact ? 'w-8 h-8' : 'w-10 h-10'}
          ${isOn
            ? 'bg-sky-500/20 border-sky-400/40 shadow-[0_0_8px_rgba(56,189,248,0.25)]'
            : 'bg-[#0B0F1A] border-[#243048] opacity-60'
          }`}
      >
        <Snowflake
          size={compact ? 12 : 14}
          className={`transition-colors duration-200 ${isOn ? 'text-sky-400' : 'text-gray-600'}`}
        />
        {isOn && (
          <span className="text-[8px] font-mono font-bold text-sky-300 leading-none mt-0.5">
            {state.temp}°
          </span>
        )}
        {/* Online indicator dot */}
        <span
          className={`absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full
            ${isOn ? 'bg-emerald-400 pulse-dot' : 'bg-gray-600'}`}
        />
      </button>
      {!compact && (
        <p className="text-[8px] text-gray-600 leading-none">{ac.label}</p>
      )}
    </div>
  )
}

// ── Room Box (absolute positioned) ───────────────────────────
function RoomBox({ room, acStates, onToggle }) {
  const cfg = ROOM_CFG[room.type] ?? ROOM_CFG.classroom
  const isCorridorLike = ['corridor', 'toilet', 'stairs', 'storage'].includes(room.type)
  const onCount = room.acs.filter((ac) => acStates[ac.id]?.on).length

  return (
    <div
      className="absolute overflow-hidden rounded"
      style={{
        left:   `${room.pos.x}%`,
        top:    `${room.pos.y}%`,
        width:  `${room.pos.w}%`,
        height: `${room.pos.h}%`,
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
      }}
    >
      {room.type === 'corridor' ? (
        /* Corridor — just a strip label */
        <div className="h-full flex items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="h-px w-8 bg-[#1E2A3A]" />
            <span className="text-[9px] tracking-widest uppercase" style={{ color: cfg.nameColor }}>
              {room.name}
            </span>
            <div className="h-px w-8 bg-[#1E2A3A]" />
          </div>
        </div>
      ) : isCorridorLike ? (
        /* Toilet / Stairs / Storage — minimal */
        <div className="h-full flex flex-col items-center justify-center p-1 gap-1">
          <div className="w-4 h-4 rounded border border-[#1E2A3A] flex items-center justify-center">
            {room.type === 'stairs'  && <span className="text-[6px] text-gray-700">▲</span>}
            {room.type === 'toilet'  && <span className="text-[6px] text-gray-700">♦</span>}
            {room.type === 'storage' && <span className="text-[6px] text-gray-700">■</span>}
          </div>
          <p className="text-[8px] text-center leading-tight" style={{ color: cfg.nameColor }}>
            {room.name}
          </p>
        </div>
      ) : (
        /* Normal room */
        <div className="h-full flex flex-col p-1">
          {/* Room name */}
          <div className="flex items-center justify-between mb-1 shrink-0">
            <p className="text-[9px] font-semibold leading-tight truncate" style={{ color: cfg.nameColor }}>
              {room.name}
            </p>
            {room.acs.length > 0 && (
              <span className={`text-[7px] px-1 rounded leading-tight font-medium
                ${onCount > 0 ? 'text-emerald-400 bg-emerald-500/10' : 'text-gray-600 bg-[#111827]'}`}>
                {onCount}/{room.acs.length}
              </span>
            )}
          </div>

          {/* AC Units */}
          {room.acs.length > 0 ? (
            <div className="flex-1 flex items-center justify-center gap-1 flex-wrap content-center">
              {room.acs.map((ac) => (
                <AcUnit
                  key={ac.id}
                  ac={ac}
                  state={acStates[ac.id]}
                  onToggle={onToggle}
                  compact={room.acs.length > 2}
                />
              ))}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <Wind size={12} className="text-gray-800" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Main Component ───────────────────────────────────────────
export function ACManagement() {
  const [acStates, setAcStates] = useState(() => initStates(acFloors))
  const [activeFloor, setActiveFloor] = useState(1)

  const toggle = (acId) => {
    setAcStates((prev) => ({
      ...prev,
      [acId]: { ...prev[acId], on: !prev[acId].on },
    }))
  }

  const setAllOnFloor = (floorId, on) => {
    const floor = acFloors.find((f) => f.id === floorId)
    if (!floor) return
    const updates = {}
    floor.rooms.forEach((r) =>
      r.acs.forEach((ac) => {
        updates[ac.id] = { ...acStates[ac.id], on }
      })
    )
    setAcStates((prev) => ({ ...prev, ...updates }))
  }

  // ── Global stats ─────────────────────────────────────────
  const allAcs = acFloors.flatMap((f) => f.rooms.flatMap((r) => r.acs))
  const onCount  = allAcs.filter((ac) => acStates[ac.id]?.on).length
  const offCount = allAcs.length - onCount
  const estKw    = (onCount * 1.15).toFixed(1)

  // ── Current floor ─────────────────────────────────────────
  const floor = acFloors.find((f) => f.id === activeFloor)
  const floorAcs    = floor?.rooms.flatMap((r) => r.acs) ?? []
  const floorOnCount = floorAcs.filter((ac) => acStates[ac.id]?.on).length

  return (
    <div className="space-y-5">
      {/* ── Global Summary ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: Snowflake, label: 'แอร์ทั้งหมด',   value: allAcs.length,            sub: 'ทุกชั้น',     color: 'text-sky-400',     bg: 'bg-sky-500/10',     border: 'border-sky-500/20'     },
          { icon: Power,     label: 'เปิดอยู่',        value: onCount,                  sub: 'ตัวที่ทำงาน', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
          { icon: PowerOff,  label: 'ปิดอยู่',         value: offCount,                 sub: 'ตัวที่หยุด',  color: 'text-gray-400',    bg: 'bg-gray-500/10',    border: 'border-gray-500/20'    },
          { icon: Zap,       label: 'กำลังไฟ (est.)',  value: `${estKw} kW`,            sub: 'ทั้งอาคาร',   color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20'   },
        ].map((s) => (
          <div key={s.label} className={`card p-4 flex items-center gap-3 border ${s.border}`}>
            <div className={`p-2.5 rounded-lg ${s.bg} shrink-0`}>
              <s.icon size={18} className={s.color} />
            </div>
            <div>
              <p className="text-xs text-gray-400">{s.label}</p>
              <p className="text-2xl font-bold text-gray-100 leading-tight">{s.value}</p>
              <p className="text-[10px] text-gray-500">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Floor Selector + Controls ── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Floor tabs */}
        <div className="flex gap-1 p-1 bg-[#111827] rounded-lg border border-[#1E293B]">
          {acFloors.map((f) => {
            const fAcs  = f.rooms.flatMap((r) => r.acs)
            const fOn   = fAcs.filter((ac) => acStates[ac.id]?.on).length
            const isActive = activeFloor === f.id
            return (
              <button
                key={f.id}
                onClick={() => setActiveFloor(f.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150
                  ${isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#1A2235]'
                  }`}
              >
                {f.name}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold
                  ${fOn > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700 text-gray-500'}`}>
                  {fOn}/{fAcs.length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Quick controls for current floor */}
        <div className="flex gap-2 sm:ml-auto">
          <button
            onClick={() => setAllOnFloor(activeFloor, true)}
            className="btn-secondary flex items-center gap-1.5 py-1.5 text-xs"
          >
            <Power size={13} className="text-emerald-400" /> เปิดทั้งชั้น
          </button>
          <button
            onClick={() => setAllOnFloor(activeFloor, false)}
            className="btn-secondary flex items-center gap-1.5 py-1.5 text-xs"
          >
            <PowerOff size={13} className="text-red-400" /> ปิดทั้งชั้น
          </button>
        </div>
      </div>

      {/* ── Floor Plan ── */}
      <div className="card p-3">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-5 rounded-full bg-sky-500" />
            <div>
              <p className="text-sm font-bold text-gray-100">
                ผังแอร์ — {floor?.name}
              </p>
              <p className="text-xs text-gray-500">
                เปิดอยู่ {floorOnCount} จาก {floorAcs.length} ตัว
                {floorAcs.length > 0 && (
                  <span className="ml-2 text-amber-400">
                    ≈ {(floorOnCount * 1.15).toFixed(1)} kW
                  </span>
                )}
              </p>
            </div>
          </div>
          {/* Legend */}
          <div className="hidden sm:flex items-center gap-4 text-[10px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded border border-sky-400/40 bg-sky-500/20 flex items-center justify-center">
                <Snowflake size={7} className="text-sky-400" />
              </span>
              เปิด
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded border border-[#243048] bg-[#0B0F1A] flex items-center justify-center">
                <Snowflake size={7} className="text-gray-700" />
              </span>
              ปิด
            </span>
            <span className="flex items-center gap-1.5">
              <Wind size={10} className="text-gray-700" />
              ไม่มีแอร์
            </span>
          </div>
        </div>

        {/* Floor plan container — responsive height */}
        <div
          className="relative w-full rounded-lg overflow-hidden"
          style={{
            background: '#080D14',
            border: '1px solid #1A2A3A',
            minHeight: 260,
            height: 'clamp(260px, 32vw, 380px)',
          }}
        >
          {/* Grid overlay (blueprint feel) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, #1A2A3A 1px, transparent 1px),
                linear-gradient(to bottom, #1A2A3A 1px, transparent 1px)
              `,
              backgroundSize: '10% 12.5%',
            }}
          />

          {/* North label */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] text-gray-700 tracking-widest uppercase z-10">
            ด้านหน้าอาคาร
          </div>

          {/* Rooms */}
          {floor?.rooms.map((room) => (
            <RoomBox
              key={room.id}
              room={room}
              acStates={acStates}
              onToggle={toggle}
            />
          ))}
        </div>

        <p className="text-[10px] text-gray-600 mt-2 text-center">
          คลิกไอคอน ❄ เพื่อเปิด / ปิด แอร์แต่ละตัว
        </p>
      </div>

      {/* ── AC Detail Table ── */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E293B]">
          <div className="flex items-center gap-2">
            <Thermometer size={14} className="text-sky-400" />
            <p className="text-sm font-semibold text-gray-300">
              รายการแอร์ — {floor?.name}
            </p>
          </div>
          <span className="text-xs text-gray-500">
            {floorOnCount} ตัวที่เปิดอยู่ / {floorAcs.length} ตัว
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#111827]">
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ห้อง</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden sm:table-cell">ประเภท</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">แอร์</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">สถานะ</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden md:table-cell">อุณหภูมิตั้ง</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ควบคุม</th>
              </tr>
            </thead>
            <tbody>
              {floor?.rooms
                .filter((r) => r.acs.length > 0)
                .flatMap((room) =>
                  room.acs.map((ac, i) => {
                    const state = acStates[ac.id]
                    const cfg = ROOM_CFG[room.type] ?? ROOM_CFG.classroom
                    return (
                      <tr key={ac.id} className="table-row">
                        <td className="px-4 py-2.5 text-xs text-gray-200">
                          {i === 0 ? room.name : ''}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-gray-500 hidden sm:table-cell">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-medium"
                            style={{ color: cfg.nameColor, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                            {cfg.label || room.type}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-xs font-mono text-gray-400">{ac.label}</td>
                        <td className="px-4 py-2.5">
                          {state?.on ? (
                            <span className="badge-online">
                              <Snowflake size={9} /> เปิด
                            </span>
                          ) : (
                            <span className="badge-offline">
                              <PowerOff size={9} /> ปิด
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 hidden md:table-cell">
                          {state?.on ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  setAcStates((prev) => ({
                                    ...prev,
                                    [ac.id]: { ...prev[ac.id], temp: Math.max(18, prev[ac.id].temp - 1) },
                                  }))
                                }
                                className="w-5 h-5 rounded bg-[#243048] hover:bg-[#2d3a58] text-gray-300 flex items-center justify-center text-xs transition-colors"
                              >
                                −
                              </button>
                              <span className="font-mono text-sky-300 text-xs w-8 text-center">
                                {state.temp}°C
                              </span>
                              <button
                                onClick={() =>
                                  setAcStates((prev) => ({
                                    ...prev,
                                    [ac.id]: { ...prev[ac.id], temp: Math.min(30, prev[ac.id].temp + 1) },
                                  }))
                                }
                                className="w-5 h-5 rounded bg-[#243048] hover:bg-[#2d3a58] text-gray-300 flex items-center justify-center text-xs transition-colors"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-600">—</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          <button
                            onClick={() => toggle(ac.id)}
                            className={`px-3 py-1 rounded text-[11px] font-medium transition-colors border
                              ${state?.on
                                ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                              }`}
                          >
                            {state?.on ? 'ปิด' : 'เปิด'}
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
