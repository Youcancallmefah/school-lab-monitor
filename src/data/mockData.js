// ============================================================
// MOCK DATA — Smart IT Lab Management System
// ============================================================

export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  IT_STAFF: 'it_staff',
}

export const mockUsers_auth = [
  { id: 1, username: 'admin', password: 'admin123', name: 'ผู้ดูแลระบบ', role: ROLES.ADMIN, avatar: 'A' },
  { id: 2, username: 'teacher', password: 'teacher123', name: 'ครูสมศรี ใจดี', role: ROLES.TEACHER, avatar: 'T' },
  { id: 3, username: 'itstaff', password: 'itstaff123', name: 'นายวิชิต เทคโน', role: ROLES.IT_STAFF, avatar: 'I' },
]

// ── Tab 1: Network Monitoring ────────────────────────────────

export const computers = [
  { id: 1,  name: 'PC-LAB1-01', ip: '192.168.10.101', mac: '00:1A:2B:3C:4D:01', status: 'online',  ping: 2,   lastSeen: '08:31' },
  { id: 2,  name: 'PC-LAB1-02', ip: '192.168.10.102', mac: '00:1A:2B:3C:4D:02', status: 'online',  ping: 3,   lastSeen: '08:31' },
  { id: 3,  name: 'PC-LAB1-03', ip: '192.168.10.103', mac: '00:1A:2B:3C:4D:03', status: 'online',  ping: 5,   lastSeen: '08:31' },
  { id: 4,  name: 'PC-LAB1-04', ip: '192.168.10.104', mac: '00:1A:2B:3C:4D:04', status: 'offline', ping: null, lastSeen: '07:15' },
  { id: 5,  name: 'PC-LAB1-05', ip: '192.168.10.105', mac: '00:1A:2B:3C:4D:05', status: 'online',  ping: 2,   lastSeen: '08:31' },
  { id: 6,  name: 'PC-LAB1-06', ip: '192.168.10.106', mac: '00:1A:2B:3C:4D:06', status: 'online',  ping: 4,   lastSeen: '08:31' },
  { id: 7,  name: 'PC-LAB1-07', ip: '192.168.10.107', mac: '00:1A:2B:3C:4D:07', status: 'online',  ping: 3,   lastSeen: '08:31' },
  { id: 8,  name: 'PC-LAB1-08', ip: '192.168.10.108', mac: '00:1A:2B:3C:4D:08', status: 'online',  ping: 6,   lastSeen: '08:31' },
  { id: 9,  name: 'PC-LAB1-09', ip: '192.168.10.109', mac: '00:1A:2B:3C:4D:09', status: 'offline', ping: null, lastSeen: '06:00' },
  { id: 10, name: 'PC-LAB1-10', ip: '192.168.10.110', mac: '00:1A:2B:3C:4D:0A', status: 'online',  ping: 2,   lastSeen: '08:31' },
  { id: 11, name: 'PC-LAB1-11', ip: '192.168.10.111', mac: '00:1A:2B:3C:4D:0B', status: 'online',  ping: 8,   lastSeen: '08:31' },
  { id: 12, name: 'PC-LAB1-12', ip: '192.168.10.112', mac: '00:1A:2B:3C:4D:0C', status: 'online',  ping: 3,   lastSeen: '08:31' },
  { id: 13, name: 'PC-LAB1-13', ip: '192.168.10.113', mac: '00:1A:2B:3C:4D:0D', status: 'online',  ping: 4,   lastSeen: '08:31' },
  { id: 14, name: 'PC-LAB1-14', ip: '192.168.10.114', mac: '00:1A:2B:3C:4D:0E', status: 'online',  ping: 2,   lastSeen: '08:31' },
  { id: 15, name: 'PC-LAB1-15', ip: '192.168.10.115', mac: '00:1A:2B:3C:4D:0F', status: 'online',  ping: 5,   lastSeen: '08:31' },
  { id: 16, name: 'PC-LAB2-01', ip: '192.168.10.151', mac: '00:1A:2B:3C:5D:01', status: 'online',  ping: 3,   lastSeen: '08:31' },
  { id: 17, name: 'PC-LAB2-02', ip: '192.168.10.152', mac: '00:1A:2B:3C:5D:02', status: 'online',  ping: 4,   lastSeen: '08:31' },
  { id: 18, name: 'PC-LAB2-03', ip: '192.168.10.153', mac: '00:1A:2B:3C:5D:03', status: 'offline', ping: null, lastSeen: '05:45' },
  { id: 19, name: 'PC-LAB2-04', ip: '192.168.10.154', mac: '00:1A:2B:3C:5D:04', status: 'online',  ping: 2,   lastSeen: '08:31' },
  { id: 20, name: 'PC-LAB2-05', ip: '192.168.10.155', mac: '00:1A:2B:3C:5D:05', status: 'online',  ping: 6,   lastSeen: '08:31' },
]

export const accessPoints = [
  { id: 1, name: 'AP-LAB1-01', ip: '192.168.10.1', mac: '00:AA:BB:CC:01:01', status: 'online',  clients: 15, signal: -42, uptime: '14d 6h' },
  { id: 2, name: 'AP-LAB1-02', ip: '192.168.10.2', mac: '00:AA:BB:CC:01:02', status: 'online',  clients: 8,  signal: -55, uptime: '14d 6h' },
  { id: 3, name: 'AP-OFFICE',  ip: '192.168.10.3', mac: '00:AA:BB:CC:01:03', status: 'offline', clients: 0,  signal: null, uptime: null },
]

export const networkTrafficData = [
  { time: '08:00', upload: 8,  download: 42 },
  { time: '08:30', upload: 12, download: 58 },
  { time: '09:00', upload: 22, download: 95 },
  { time: '09:30', upload: 18, download: 78 },
  { time: '10:00', upload: 35, download: 142 },
  { time: '10:30', upload: 28, download: 118 },
  { time: '11:00', upload: 45, download: 165 },
  { time: '11:30', upload: 52, download: 195 },
  { time: '12:00', upload: 15, download: 48 },
  { time: '12:30', upload: 10, download: 35 },
  { time: '13:00', upload: 38, download: 148 },
  { time: '13:30', upload: 42, download: 172 },
]

export const internetUsageData = [
  { name: 'YouTube', usage: 38 },
  { name: 'Google', usage: 22 },
  { name: 'MS Teams', usage: 18 },
  { name: 'GitHub', usage: 10 },
  { name: 'Others',  usage: 12 },
]

// ── Tab 2: Cybersecurity ─────────────────────────────────────

export const securityAlerts = [
  { id: 1, severity: 'critical', type: 'Rogue Device',       device: 'Unknown MAC: F4:12:3A:CC:01:99', message: 'พบอุปกรณ์ไม่รู้จักเชื่อมต่อ AP-LAB1-01',    time: '13:42', status: 'unresolved' },
  { id: 2, severity: 'warning',  type: 'High Bandwidth',     device: 'PC-LAB1-11',                      message: 'ใช้งาน Bandwidth เกิน 80% ต่อเนื่อง 10 นาที', time: '13:35', status: 'unresolved' },
  { id: 3, severity: 'warning',  type: 'Failed Login',       device: 'PC-LAB1-07',                      message: 'พยายาม Login ล้มเหลว 5 ครั้งใน 2 นาที',      time: '13:10', status: 'resolved'   },
  { id: 4, severity: 'info',     type: 'Policy Violation',   device: 'PC-LAB2-02',                      message: 'พยายามเข้าเว็บไซต์ที่ถูก Block (gaming)',     time: '12:58', status: 'resolved'   },
  { id: 5, severity: 'critical', type: 'Credential Expiry',  device: 'ครูวิภา ทองดี',                    message: 'รหัสผ่านจะหมดอายุใน 3 วัน',                  time: '08:00', status: 'unresolved' },
  { id: 6, severity: 'warning',  type: 'Offline Device',     device: 'PC-LAB1-04',                      message: 'อุปกรณ์ออฟไลน์กะทันหัน ไม่ได้ Shutdown ปกติ',  time: '07:15', status: 'unresolved' },
]

export const rogueDevices = [
  { id: 1, mac: 'F4:12:3A:CC:01:99', firstSeen: '13:42', ap: 'AP-LAB1-01', signal: -62, vendor: 'Unknown' },
  { id: 2, mac: 'B8:27:EB:44:22:11', firstSeen: '11:05', ap: 'AP-LAB1-02', signal: -71, vendor: 'Raspberry Pi' },
]

export const blockedSites = [
  { id: 1, domain: 'facebook.com',   category: 'Social Media', enabled: true  },
  { id: 2, domain: 'tiktok.com',     category: 'Social Media', enabled: true  },
  { id: 3, domain: '*.gambling.*',   category: 'Gambling',      enabled: true  },
  { id: 4, domain: 'youtube.com',    category: 'Video Stream',  enabled: false },
  { id: 5, domain: '*.torrent.*',    category: 'P2P',           enabled: true  },
  { id: 6, domain: 'discord.com',    category: 'Chat',          enabled: false },
]

export const securityTimeline = [
  { time: '13:42', event: 'Rogue device detected on AP-LAB1-01',          severity: 'critical' },
  { time: '13:35', event: 'High bandwidth alert: PC-LAB1-11 (145 Mbps)',  severity: 'warning'  },
  { time: '13:10', event: 'Failed login attempts blocked: PC-LAB1-07',    severity: 'warning'  },
  { time: '12:58', event: 'Web policy violation logged: PC-LAB2-02',      severity: 'info'     },
  { time: '12:00', event: 'Web filter policy sync completed',              severity: 'info'     },
  { time: '10:15', event: 'System health check passed — all services OK', severity: 'info'     },
  { time: '08:00', event: 'Credential expiry warning sent to ครูวิภา',     severity: 'warning'  },
  { time: '07:15', event: 'PC-LAB1-04 went offline unexpectedly',         severity: 'critical' },
]

// ── Tab 3: Cloud & Virtualization ───────────────────────────

export const labUsers = [
  { id: 1, name: 'ครูสมศรี ใจดี',   username: 'somsri.j',  role: 'Teacher', dept: 'คณิตศาสตร์',     email: 'somsri@school.ac.th',  status: 'active',   lastLogin: 'วันนี้ 08:15',   storage: 4.2  },
  { id: 2, name: 'ครูวิภา ทองดี',   username: 'wipa.t',    role: 'Teacher', dept: 'วิทยาศาสตร์',   email: 'wipa@school.ac.th',    status: 'active',   lastLogin: 'เมื่อวาน 14:30', storage: 7.8  },
  { id: 3, name: 'ครูอนันต์ รักดี', username: 'anan.r',    role: 'Teacher', dept: 'คอมพิวเตอร์',   email: 'anan@school.ac.th',    status: 'active',   lastLogin: 'วันนี้ 07:50',   storage: 12.5 },
  { id: 4, name: 'นายวิชิต เทคโน',  username: 'wichit.t',  role: 'IT Staff', dept: 'IT',             email: 'wichit@school.ac.th',  status: 'active',   lastLogin: 'วันนี้ 07:30',   storage: 2.1  },
  { id: 5, name: 'ผู้ดูแลระบบ',      username: 'admin',     role: 'Admin',   dept: 'IT',             email: 'admin@school.ac.th',   status: 'active',   lastLogin: 'วันนี้ 08:00',   storage: 1.0  },
  { id: 6, name: 'ครูมาลี สุขใจ',   username: 'malee.s',   role: 'Teacher', dept: 'ภาษาอังกฤษ',    email: 'malee@school.ac.th',   status: 'inactive', lastLogin: '3 วันที่แล้ว',   storage: 3.4  },
  { id: 7, name: 'ครูประเสริฐ นาม', username: 'prasert.n', role: 'Teacher', dept: 'สังคมศึกษา',    email: 'prasert@school.ac.th', status: 'active',   lastLogin: 'เมื่อวาน 09:00', storage: 5.6  },
]

export const cloudStorage = [
  { name: 'Google Drive (โรงเรียน)', used: 68.4, total: 100, unit: 'TB', color: '#38BDF8' },
  { name: 'OneDrive (Office 365)',    used: 22.1, total: 50,  unit: 'TB', color: '#818CF8' },
  { name: 'Local NAS Server',         used: 3.2,  total: 8,   unit: 'TB', color: '#34D399' },
]

export const vms = [
  { id: 1, name: 'WIN-SERVER-01', os: 'Windows Server 2022', cpu: 42, ram: 61, disk: 55, status: 'running',  uptime: '30d 14h', ip: '10.0.0.10' },
  { id: 2, name: 'UBUNTU-WEB-01', os: 'Ubuntu 22.04 LTS',    cpu: 18, ram: 34, disk: 28, status: 'running',  uptime: '45d 2h',  ip: '10.0.0.11' },
  { id: 3, name: 'WIN-DC-01',     os: 'Windows Server 2019', cpu: 8,  ram: 45, disk: 62, status: 'running',  uptime: '60d 8h',  ip: '10.0.0.5'  },
  { id: 4, name: 'BACKUP-VM-01',  os: 'Ubuntu 20.04 LTS',    cpu: 0,  ram: 0,  disk: 72, status: 'stopped',  uptime: null,      ip: '10.0.0.20' },
]

export const cpuRamHistory = [
  { time: '08:00', cpu: 12, ram: 48 },
  { time: '08:30', cpu: 18, ram: 51 },
  { time: '09:00', cpu: 35, ram: 55 },
  { time: '09:30', cpu: 42, ram: 58 },
  { time: '10:00', cpu: 58, ram: 62 },
  { time: '10:30', cpu: 48, ram: 60 },
  { time: '11:00', cpu: 65, ram: 65 },
  { time: '11:30', cpu: 72, ram: 68 },
  { time: '12:00', cpu: 25, ram: 52 },
  { time: '12:30', cpu: 20, ram: 50 },
  { time: '13:00', cpu: 45, ram: 59 },
  { time: '13:30', cpu: 42, ram: 61 },
]

// ── Tab 4: Lab Automation ────────────────────────────────────

export const bookings = [
  { id: 1, room: 'ห้องแล็บ 1', teacher: 'ครูสมศรี ใจดี',   subject: 'คณิตศาสตร์ ม.4',    date: '2026-05-18', period: 'คาบ 1-2 (08:00-09:50)',   students: 35, status: 'confirmed' },
  { id: 2, room: 'ห้องแล็บ 2', teacher: 'ครูอนันต์ รักดี', subject: 'การเขียนโปรแกรม',   date: '2026-05-18', period: 'คาบ 3-4 (10:00-11:50)',   students: 30, status: 'confirmed' },
  { id: 3, room: 'ห้องแล็บ 1', teacher: 'ครูวิภา ทองดี',   subject: 'วิทยาศาสตร์ ม.5',  date: '2026-05-19', period: 'คาบ 5-6 (13:00-14:50)',   students: 38, status: 'confirmed' },
  { id: 4, room: 'ห้องแล็บ 1', teacher: 'ครูมาลี สุขใจ',   subject: 'ภาษาอังกฤษออนไลน์', date: '2026-05-19', period: 'คาบ 7-8 (15:00-16:50)',   students: 32, status: 'pending'   },
  { id: 5, room: 'ห้องแล็บ 2', teacher: 'ครูประเสริฐ นาม', subject: 'ค้นคว้าอิสระ',      date: '2026-05-20', period: 'คาบ 1-2 (08:00-09:50)',   students: 28, status: 'confirmed' },
  { id: 6, room: 'ห้องแล็บ 1', teacher: 'ครูอนันต์ รักดี', subject: 'โครงงานคอมพิวเตอร์', date: '2026-05-21', period: 'คาบ 3-4 (10:00-11:50)', students: 25, status: 'confirmed' },
]

export const scheduledTasks = [
  { id: 1, name: 'Auto Shutdown ทุกคืน',   schedule: 'ทุกวัน 22:00',          status: 'active',   lastRun: 'เมื่อคืน 22:00', nextRun: 'คืนนี้ 22:00'   },
  { id: 2, name: 'Backup ข้อมูล NAS',       schedule: 'ทุกวันศุกร์ 18:00',     status: 'active',   lastRun: 'ศุกร์ 18:00',    nextRun: 'ศุกร์ 18:00'    },
  { id: 3, name: 'Windows Update Deploy',   schedule: 'ทุกอาทิตย์ 02:00',     status: 'active',   lastRun: 'อาทิตย์ 02:00',  nextRun: 'อาทิตย์ 02:00' },
  { id: 4, name: 'Antivirus Scan',          schedule: 'ทุกวันพุธ 20:00',       status: 'active',   lastRun: 'พุธ 20:00',      nextRun: 'พุธ 20:00'      },
  { id: 5, name: 'Network Audit Report',    schedule: 'วันแรกของเดือน 08:00', status: 'inactive', lastRun: '1 พ.ค. 08:00',   nextRun: '1 มิ.ย. 08:00'  },
]

// Calendar booking data (dates with bookings in May 2026)
export const calendarBookedDates = ['2026-05-18', '2026-05-19', '2026-05-20', '2026-05-21', '2026-05-22', '2026-05-26', '2026-05-27', '2026-05-28']
