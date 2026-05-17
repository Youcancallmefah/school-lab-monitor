export function StatusBadge({ status }) {
  const map = {
    online:     { cls: 'badge-online',   dot: 'bg-emerald-400', label: 'Online'   },
    offline:    { cls: 'badge-offline',  dot: 'bg-red-400',     label: 'Offline'  },
    running:    { cls: 'badge-online',   dot: 'bg-emerald-400', label: 'Running'  },
    stopped:    { cls: 'badge-offline',  dot: 'bg-red-400',     label: 'Stopped'  },
    active:     { cls: 'badge-online',   dot: 'bg-emerald-400', label: 'Active'   },
    inactive:   { cls: 'badge-offline',  dot: 'bg-red-400',     label: 'Inactive' },
    confirmed:  { cls: 'badge-online',   dot: 'bg-emerald-400', label: 'ยืนยันแล้ว' },
    pending:    { cls: 'badge-warning',  dot: 'bg-amber-400',   label: 'รอดำเนินการ' },
    resolved:   { cls: 'badge-info',     dot: 'bg-sky-400',     label: 'แก้ไขแล้ว' },
    unresolved: { cls: 'badge-warning',  dot: 'bg-amber-400',   label: 'ยังไม่แก้'  },
    critical:   { cls: 'badge-critical', dot: 'bg-red-400',     label: 'Critical' },
    warning:    { cls: 'badge-warning',  dot: 'bg-amber-400',   label: 'Warning'  },
    info:       { cls: 'badge-info',     dot: 'bg-sky-400',     label: 'Info'     },
  }
  const cfg = map[status] ?? { cls: 'badge-info', dot: 'bg-gray-400', label: status }
  return (
    <span className={cfg.cls}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} pulse-dot`} />
      {cfg.label}
    </span>
  )
}

export function SeverityIcon({ severity }) {
  const map = {
    critical: 'text-red-400',
    warning:  'text-amber-400',
    info:     'text-sky-400',
  }
  return <span className={`font-bold text-xs ${map[severity] ?? 'text-gray-400'}`}>●</span>
}
