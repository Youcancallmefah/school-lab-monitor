// ============================================================
// AC / Building Control Data
// ============================================================
// pos: { x, y, w, h } — all in % of floor plan container
// Top row: y=1, h=41  |  Corridor: y=43, h=8  |  Bottom row: y=52, h=47

export const acFloors = [
  // ── ชั้น 1 ──────────────────────────────────────────────
  {
    id: 1,
    name: 'ชั้น 1',
    rooms: [
      // Top row
      { id: 'f1-r101',    name: 'ห้อง 101',              type: 'classroom', pos: { x: 0,  y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f1-r101-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }, { id: 'ac-f1-r101-2', label: 'AC-2', defaultOn: true,  defaultTemp: 25 }] },
      { id: 'f1-r102',    name: 'ห้อง 102',              type: 'classroom', pos: { x: 18, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f1-r102-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f1-r103',    name: 'ห้อง 103',              type: 'classroom', pos: { x: 36, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f1-r103-1', label: 'AC-1', defaultOn: true,  defaultTemp: 24 }] },
      { id: 'f1-r104',    name: 'ห้อง 104',              type: 'classroom', pos: { x: 54, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f1-r104-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f1-lab1',    name: 'ห้องแล็บคอมพิวเตอร์ 1', type: 'lab',       pos: { x: 72, y: 1,  w: 28, h: 41 }, acs: [{ id: 'ac-f1-lab1-1', label: 'AC-1', defaultOn: true,  defaultTemp: 23 }, { id: 'ac-f1-lab1-2', label: 'AC-2', defaultOn: true, defaultTemp: 23 }] },
      // Corridor
      { id: 'f1-corr',    name: 'ทางเดินกลาง',           type: 'corridor',  pos: { x: 0,  y: 43, w: 100, h: 8 }, acs: [] },
      // Bottom row
      { id: 'f1-office',  name: 'ห้องครูผู้สอน',         type: 'office',    pos: { x: 0,  y: 52, w: 23, h: 47 }, acs: [{ id: 'ac-f1-office-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }] },
      { id: 'f1-meeting', name: 'ห้องประชุม',             type: 'meeting',   pos: { x: 24, y: 52, w: 23, h: 47 }, acs: [{ id: 'ac-f1-meeting-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }, { id: 'ac-f1-meeting-2', label: 'AC-2', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f1-toilet',  name: 'ห้องน้ำ',               type: 'toilet',    pos: { x: 48, y: 52, w: 13, h: 47 }, acs: [] },
      { id: 'f1-stairs',  name: 'บันได',                  type: 'stairs',    pos: { x: 62, y: 52, w: 13, h: 47 }, acs: [] },
      { id: 'f1-store',   name: 'ห้องเก็บของ',            type: 'storage',   pos: { x: 76, y: 52, w: 24, h: 47 }, acs: [] },
    ],
  },

  // ── ชั้น 2 ──────────────────────────────────────────────
  {
    id: 2,
    name: 'ชั้น 2',
    rooms: [
      // Top row
      { id: 'f2-r201',    name: 'ห้อง 201',   type: 'classroom', pos: { x: 0,  y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f2-r201-1', label: 'AC-1', defaultOn: true,  defaultTemp: 26 }] },
      { id: 'f2-r202',    name: 'ห้อง 202',   type: 'classroom', pos: { x: 18, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f2-r202-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f2-r203',    name: 'ห้อง 203',   type: 'classroom', pos: { x: 36, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f2-r203-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }] },
      { id: 'f2-library', name: 'ห้องสมุด',   type: 'library',   pos: { x: 54, y: 1,  w: 46, h: 41 }, acs: [{ id: 'ac-f2-lib-1',  label: 'AC-1', defaultOn: true,  defaultTemp: 24 }, { id: 'ac-f2-lib-2', label: 'AC-2', defaultOn: true, defaultTemp: 24 }] },
      // Corridor
      { id: 'f2-corr',    name: 'ทางเดินกลาง', type: 'corridor', pos: { x: 0,  y: 43, w: 100, h: 8 }, acs: [] },
      // Bottom row
      { id: 'f2-teacher', name: 'ห้องพักครู',  type: 'office',   pos: { x: 0,  y: 52, w: 28, h: 47 }, acs: [{ id: 'ac-f2-teacher-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }, { id: 'ac-f2-teacher-2', label: 'AC-2', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f2-music',   name: 'ห้องดนตรี',   type: 'special',  pos: { x: 29, y: 52, w: 23, h: 47 }, acs: [{ id: 'ac-f2-music-1',   label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f2-toilet',  name: 'ห้องน้ำ',     type: 'toilet',   pos: { x: 53, y: 52, w: 13, h: 47 }, acs: [] },
      { id: 'f2-art',     name: 'ห้องศิลปะ',   type: 'special',  pos: { x: 67, y: 52, w: 33, h: 47 }, acs: [{ id: 'ac-f2-art-1',     label: 'AC-1', defaultOn: true,  defaultTemp: 26 }] },
    ],
  },

  // ── ชั้น 3 ──────────────────────────────────────────────
  {
    id: 3,
    name: 'ชั้น 3',
    rooms: [
      // Top row
      { id: 'f3-r301',    name: 'ห้อง 301',              type: 'classroom', pos: { x: 0,  y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f3-r301-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f3-r302',    name: 'ห้อง 302',              type: 'classroom', pos: { x: 18, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f3-r302-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
      { id: 'f3-r303',    name: 'ห้อง 303',              type: 'classroom', pos: { x: 36, y: 1,  w: 17, h: 41 }, acs: [{ id: 'ac-f3-r303-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }] },
      { id: 'f3-lab2',    name: 'ห้องแล็บคอมพิวเตอร์ 2', type: 'lab',       pos: { x: 54, y: 1,  w: 46, h: 41 }, acs: [{ id: 'ac-f3-lab2-1', label: 'AC-1', defaultOn: false, defaultTemp: 23 }, { id: 'ac-f3-lab2-2', label: 'AC-2', defaultOn: false, defaultTemp: 23 }] },
      // Corridor
      { id: 'f3-corr',    name: 'ทางเดินกลาง',           type: 'corridor',  pos: { x: 0,  y: 43, w: 100, h: 8 }, acs: [] },
      // Bottom row
      { id: 'f3-prin',    name: 'ห้องผู้อำนวยการ',       type: 'office',    pos: { x: 0,  y: 52, w: 23, h: 47 }, acs: [{ id: 'ac-f3-prin-1', label: 'AC-1', defaultOn: true,  defaultTemp: 25 }] },
      { id: 'f3-admin',   name: 'ห้องธุรการ',             type: 'office',    pos: { x: 24, y: 52, w: 23, h: 47 }, acs: [{ id: 'ac-f3-admin-1', label: 'AC-1', defaultOn: true, defaultTemp: 25 }] },
      { id: 'f3-toilet',  name: 'ห้องน้ำ',               type: 'toilet',    pos: { x: 48, y: 52, w: 13, h: 47 }, acs: [] },
      { id: 'f3-stairs',  name: 'บันได',                  type: 'stairs',    pos: { x: 62, y: 52, w: 13, h: 47 }, acs: [] },
      { id: 'f3-nurse',   name: 'ห้องพยาบาล',             type: 'special',   pos: { x: 76, y: 52, w: 24, h: 47 }, acs: [{ id: 'ac-f3-nurse-1', label: 'AC-1', defaultOn: false, defaultTemp: 25 }] },
    ],
  },
]
