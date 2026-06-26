export function SettingSlider({ label, command, value, min, max, step, unit = '', onChange }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 6,
        }}
      >
        <span style={{ fontSize: 12, color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
          {label}
        </span>
        <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
      <div
        style={{
          marginTop: 4,
          fontSize: 11,
          color: 'var(--text-faint)',
          fontStyle: 'italic',
        }}
      >
        {command}
      </div>
    </div>
  );
}

export function ToggleRow({ label, command, checked, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
        cursor: 'pointer',
      }}
      onClick={() => onChange(!checked)}
    >
      <div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
          {label}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-faint)', fontStyle: 'italic', marginTop: 2 }}>
          {command}
        </div>
      </div>
      <div
        style={{
          width: 38,
          height: 20,
          borderRadius: 10,
          background: checked ? 'var(--accent-dim)' : 'var(--line)',
          position: 'relative',
          transition: 'background 0.15s ease',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 20 : 2,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: checked ? 'var(--accent)' : 'var(--text-faint)',
            transition: 'left 0.15s ease',
          }}
        />
      </div>
    </div>
  );
}

export function SectionLabel({ index, children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
        marginTop: 28,
      }}
    >
      <span
        style={{
          fontSize: 11,
          color: 'var(--bg)',
          background: 'var(--accent)',
          padding: '2px 6px',
          fontWeight: 700,
          letterSpacing: '0.02em',
        }}
      >
        {index}
      </span>
      <span
        style={{
          fontSize: 12,
          color: 'var(--text-faint)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
    </div>
  );
}
