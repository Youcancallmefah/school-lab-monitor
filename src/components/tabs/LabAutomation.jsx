import { useState } from 'react'
import {
  PowerOff, Calendar, Clock, BookOpen, Plus, ChevronLeft, ChevronRight,
  CheckCircle2, Circle, Zap,
} from 'lucide-react'
import { StatCard } from '../shared/StatCard'
import { StatusBadge } from '../shared/StatusBadge'
import { Modal } from '../shared/Modal'
import { bookings, scheduledTasks, calendarBookedDates } from '../../data/mockData'

// ── Mini Calendar ────────────────────────────────────────────
function MiniCalendar({ bookedDates }) {
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState(4) // 0-indexed: 4 = May

  const MONTHS_TH = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.']
  const DAYS_TH   = ['อา','จ','อ','พ','พฤ','ศ','ส']

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1) }
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1) }

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const today = '2026-05-17'

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prev} className="text-gray-400 hover:text-gray-200 p-1 rounded hover:bg-[#243048] transition-colors">
          <ChevronLeft size={16} />
        </button>
        <p className="text-sm font-semibold text-gray-200">
          {MONTHS_TH[month]} {year + 543}
        </p>
        <button onClick={next} className="text-gray-400 hover:text-gray-200 p-1 rounded hover:bg-[#243048] transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {DAYS_TH.map((d) => (
          <div key={d} className="text-center text-[10px] font-medium text-gray-500 py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((d, i) => {
          if (!d) return <div key={`e-${i}`} />
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
          const isToday = dateStr === today
          const isBooked = bookedDates.includes(dateStr)
          return (
            <div
              key={d}
              className={`aspect-square flex items-center justify-center rounded-lg text-xs cursor-default transition-colors
                ${isToday  ? 'bg-sky-500 text-white font-bold'                              : ''}
                ${!isToday && isBooked ? 'bg-indigo-500/20 text-indigo-300 font-medium'    : ''}
                ${!isToday && !isBooked ? 'text-gray-400 hover:bg-[#243048] hover:text-gray-200' : ''}`}
            >
              {d}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#1E293B]">
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
          <div className="w-2.5 h-2.5 rounded bg-sky-500" /> วันนี้
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
          <div className="w-2.5 h-2.5 rounded bg-indigo-500/40" /> มีการจอง
        </div>
      </div>
    </div>
  )
}

export function LabAutomation() {
  const [shutdownModal, setShutdownModal] = useState(false)
  const [shutdownDone, setShutdownDone] = useState(false)
  const [bookingModal, setBookingModal] = useState(false)

  const handleShutdown = () => {
    setShutdownDone(true)
    setShutdownModal(false)
    setTimeout(() => setShutdownDone(false), 4000)
  }

  const confirmed = bookings.filter((b) => b.status === 'confirmed').length
  const pending   = bookings.filter((b) => b.status === 'pending').length
  const activeTasks = scheduledTasks.filter((t) => t.status === 'active').length

  return (
    <div className="space-y-5">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={BookOpen}  label="การจองทั้งหมด"    value={bookings.length} sub="สัปดาห์นี้"   accent="sky"    />
        <StatCard icon={CheckCircle2} label="ยืนยันแล้ว"    value={confirmed}       sub="Confirmed"    accent="emerald" />
        <StatCard icon={Circle}    label="รอดำเนินการ"       value={pending}         sub="Pending"      accent="amber"   />
        <StatCard icon={Zap}       label="Scheduled Tasks"  value={activeTasks}     sub="กำลังทำงาน"   accent="indigo"  />
      </div>

      {/* Shutdown + Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Remote Shutdown */}
        <div className="card p-5 flex flex-col items-center text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300
            ${shutdownDone ? 'bg-emerald-500/20 border-2 border-emerald-500/40' : 'bg-red-500/10 border-2 border-red-500/20'}`}>
            {shutdownDone
              ? <CheckCircle2 size={30} className="text-emerald-400" />
              : <PowerOff size={30} className="text-red-400" />
            }
          </div>

          {shutdownDone ? (
            <>
              <p className="text-sm font-bold text-emerald-400">คำสั่ง Shutdown ส่งแล้ว</p>
              <p className="text-xs text-gray-400 mt-1">อุปกรณ์ทั้งหมดกำลังปิดเครื่อง</p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-gray-100 mb-1">Remote Shutdown</p>
              <p className="text-xs text-gray-400 mb-4">ปิดเครื่องคอมพิวเตอร์ทุกเครื่องในห้องแล็บพร้อมกัน</p>
              <button
                onClick={() => setShutdownModal(true)}
                className="btn-danger flex items-center gap-2 px-6 py-2.5"
              >
                <PowerOff size={15} /> Shutdown All Devices
              </button>
              <p className="text-[10px] text-gray-600 mt-3">ใช้เฉพาะเมื่อเลิกใช้งานห้องแล็บแล้วเท่านั้น</p>
            </>
          )}
        </div>

        {/* Calendar */}
        <div className="lg:col-span-2">
          <MiniCalendar bookedDates={calendarBookedDates} />
        </div>
      </div>

      {/* Booking Table */}
      <div className="card overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 py-3 border-b border-[#1E293B]">
          <div className="flex items-center gap-2 flex-1">
            <Calendar size={15} className="text-sky-400" />
            <h2 className="text-sm font-semibold text-gray-300">ตารางการจองห้องแล็บ</h2>
          </div>
          <button
            onClick={() => setBookingModal(true)}
            className="btn-primary flex items-center gap-1 py-1.5"
          >
            <Plus size={13} /> จองห้องแล็บ
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#111827]">
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ห้อง</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">ครูผู้สอน</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden md:table-cell">รายวิชา</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">วันที่</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden lg:table-cell">คาบ</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5 hidden xl:table-cell">นักเรียน</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-2.5">สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="table-row">
                  <td className="px-4 py-2.5 text-xs font-medium text-sky-400">{b.room}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-200">{b.teacher}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden md:table-cell">{b.subject}</td>
                  <td className="px-4 py-2.5 text-xs font-mono text-gray-300">{b.date}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden lg:table-cell">{b.period}</td>
                  <td className="px-4 py-2.5 text-xs text-gray-400 hidden xl:table-cell">{b.students} คน</td>
                  <td className="px-4 py-2.5"><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Tasks */}
      <div>
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Scheduled Tasks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {scheduledTasks.map((task) => (
            <div key={task.id} className={`card p-4 border ${task.status === 'active' ? 'border-sky-500/20' : 'border-[#243048]'}`}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-sm font-medium text-gray-200 leading-tight">{task.name}</p>
                <StatusBadge status={task.status} />
              </div>
              <div className="space-y-1 text-[10px]">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Clock size={10} className="text-gray-500 shrink-0" />
                  <span>{task.schedule}</span>
                </div>
                {task.lastRun && (
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <span className="text-gray-600">Last run:</span> {task.lastRun}
                  </div>
                )}
                {task.nextRun && (
                  <div className="flex items-center gap-1.5 text-sky-400/70">
                    <span className="text-gray-600">Next run:</span> {task.nextRun}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shutdown Confirmation Modal */}
      <Modal
        open={shutdownModal}
        onClose={() => setShutdownModal(false)}
        title="ยืนยันการ Shutdown"
        footer={
          <>
            <button onClick={() => setShutdownModal(false)} className="btn-secondary">ยกเลิก</button>
            <button onClick={handleShutdown} className="btn-danger flex items-center gap-2">
              <PowerOff size={14} /> ยืนยัน Shutdown
            </button>
          </>
        }
      >
        <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3 mb-3">
          <p className="font-semibold text-red-300 text-sm mb-1">คำเตือน</p>
          <p>การดำเนินการนี้จะ Shutdown คอมพิวเตอร์ <span className="font-bold text-gray-100">ทุกเครื่อง</span> ในห้องแล็บทันที</p>
        </div>
        <p className="text-gray-400 text-xs">กรุณาตรวจสอบให้แน่ใจว่านักเรียนบันทึกงานทั้งหมดแล้วก่อนดำเนินการ</p>
      </Modal>

      {/* Add Booking Modal */}
      <Modal
        open={bookingModal}
        onClose={() => setBookingModal(false)}
        title="จองห้องแล็บ"
        footer={
          <>
            <button onClick={() => setBookingModal(false)} className="btn-secondary">ยกเลิก</button>
            <button onClick={() => setBookingModal(false)} className="btn-primary">ยืนยันการจอง</button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">ห้องแล็บ</label>
            <select className="input-field w-full">
              <option>ห้องแล็บ 1</option>
              <option>ห้องแล็บ 2</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">วันที่</label>
            <input type="date" className="input-field w-full" defaultValue="2026-05-18" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">คาบเรียน</label>
            <select className="input-field w-full">
              <option>คาบ 1-2 (08:00-09:50)</option>
              <option>คาบ 3-4 (10:00-11:50)</option>
              <option>คาบ 5-6 (13:00-14:50)</option>
              <option>คาบ 7-8 (15:00-16:50)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">รายวิชา</label>
            <input type="text" className="input-field w-full" placeholder="เช่น คณิตศาสตร์ ม.4" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">จำนวนนักเรียน</label>
            <input type="number" className="input-field w-full" placeholder="35" min="1" max="40" />
          </div>
        </div>
      </Modal>
    </div>
  )
}
