// ============================================================
// ห้องแล็บคอมพิวเตอร์ — Layout Data
// 40 student PCs + 1 teacher PC
// Row A (หน้า) → Row E (หลัง)
// Left: col 1-4, Right: col 5-8
// ============================================================

export const LAB_NAME = 'ห้องแล็บคอมพิวเตอร์ 1'
export const LAB_CAPACITY = 40

// Which PC numbers are OFF (rest are ON)
const OFF_LIST = new Set([3, 7, 12, 16, 22, 27, 31, 34, 38])

export const teacherPC = {
  id: 'T',
  name: 'PC-T',
  label: 'ครูผู้สอน',
  ip: '192.168.10.1',
  mac: '00:1A:2B:3C:4D:00',
  defaultOn: true,
  os: 'Windows 11 Pro',
  spec: 'i7-12700 / 16GB / 512GB SSD',
}

// Generate 40 student PCs
export const studentPCs = Array.from({ length: 40 }, (_, i) => {
  const num  = i + 1
  const rowIndex = Math.floor(i / 8)         // 0-4
  const colInRow = i % 8                      // 0-7
  return {
    id:       `PC${String(num).padStart(2, '0')}`,
    name:     `PC-${String(num).padStart(2, '0')}`,
    row:      String.fromCharCode(65 + rowIndex), // A-E
    col:      colInRow + 1,                        // 1-8
    side:     colInRow < 4 ? 'left' : 'right',
    ip:       `192.168.10.${100 + num}`,
    mac:      `00:1A:2B:3C:4D:${String(num).padStart(2, '0')}`,
    os:       'Windows 11 Education',
    defaultOn: !OFF_LIST.has(num),
  }
})

// Row metadata
export const ROWS = [
  { label: 'A', desc: 'แถวหน้า 1' },
  { label: 'B', desc: 'แถวหน้า 2' },
  { label: 'C', desc: 'แถวกลาง'  },
  { label: 'D', desc: 'แถวหลัง 1' },
  { label: 'E', desc: 'แถวหลัง 2' },
]
