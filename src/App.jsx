import { useState, useMemo } from 'react';
import CrosshairPreview from './CrosshairPreview.jsx';
import { SettingSlider, ToggleRow, SectionLabel } from './Controls.jsx';
import {
  DEFAULT_CONFIG,
  COLOR_PRESETS,
  PRESET_LOADOUTS,
  fieldCommand,
  buildFullConfig,
  getCrosshairColor,
} from './crosshairConfig.jsx';

const STYLE_NAMES = {
  0: 'Classic statik',
  1: 'Classic dinamik',
  2: 'Classic, markazsiz',
  3: 'Classic, markazsiz statik',
  4: 'Default statik',
  5: 'Default dinamik',
};

export default function App() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [copied, setCopied] = useState(false);
  const [bgMode, setBgMode] = useState('tactical');

  const update = (key) => (value) => setConfig((c) => ({ ...c, [key]: value }));

  const fullConfig = useMemo(() => buildFullConfig(config), [config]);

  const handleCopy = () => {
    navigator.clipboard.writeText(fullConfig).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const bgStyles = {
    tactical: 'repeating-linear-gradient(135deg, #14180f 0 2px, #0a0e0a 2px 24px)',
    dust: 'linear-gradient(180deg, #2b2418 0%, #4a3f28 60%, #2b2418 100%)',
    mirage: 'linear-gradient(180deg, #1d2a30 0%, #3a5560 60%, #1d2a30 100%)',
    void: '#0a0e0a',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '32px 24px 60px',
        maxWidth: 1240,
        margin: '0 auto',
      }}
    >
      <Header />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.3fr) minmax(320px, 0.9fr)',
          gap: 28,
          marginTop: 28,
        }}
        className="layout-grid"
      >
        {/* PREVIEW */}
        <div>
          <div
            style={{
              border: '1px solid var(--panel-border)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              position: 'relative',
              background: bgStyles[bgMode],
              aspectRatio: '16 / 10',
              minHeight: 380,
            }}
          >
            <CornerLabel text="PRACTICE_RANGE.bsp" corner="tl" />
            <CornerLabel text={`FPS: 240  PING: 9`} corner="tr" />
            <CrosshairPreview config={config} />
            <CornerLabel text={`STYLE_${config.style}`} corner="bl" />
            <CornerLabel text="HP:100  ARMOR:100" corner="br" />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            {Object.keys(bgStyles).map((key) => (
              <button
                key={key}
                onClick={() => setBgMode(key)}
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '7px 14px',
                  background: bgMode === key ? 'var(--accent)' : 'var(--panel)',
                  color: bgMode === key ? 'var(--bg)' : 'var(--text-dim)',
                  border: `1px solid ${bgMode === key ? 'var(--accent)' : 'var(--panel-border)'}`,
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                }}
              >
                {key === 'void' ? 'bo\u02bbsh fon' : key}
              </button>
            ))}
          </div>

          {/* PRESETS */}
          <SectionLabel index="01">Tezkor presetlar</SectionLabel>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {PRESET_LOADOUTS.map((p) => (
              <button
                key={p.name}
                onClick={() => setConfig(p.config)}
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 12,
                  padding: '10px 16px',
                  background: 'var(--panel)',
                  border: '1px solid var(--panel-border)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    background: getCrosshairColor(p.config),
                    display: 'inline-block',
                  }}
                />
                {p.name}
              </button>
            ))}
          </div>

          {/* CONFIG OUTPUT */}
          <SectionLabel index="02">Konsol konfiguratsiyasi</SectionLabel>
          <div
            style={{
              background: 'var(--bg-raised)',
              border: '1px solid var(--panel-border)',
              borderRadius: 'var(--radius)',
              padding: '16px 18px',
            }}
          >
            <pre
              style={{
                margin: 0,
                fontSize: 12.5,
                lineHeight: 1.7,
                color: 'var(--accent)',
                whiteSpace: 'pre-wrap',
                overflowX: 'auto',
              }}
            >
              {fullConfig}
            </pre>
            <button
              onClick={handleCopy}
              style={{
                marginTop: 14,
                fontFamily: 'var(--mono)',
                fontSize: 12,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '10px 20px',
                background: copied ? 'var(--accent)' : 'transparent',
                color: copied ? 'var(--bg)' : 'var(--accent)',
                border: '1px solid var(--accent)',
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
                width: '100%',
                transition: 'all 0.15s ease',
              }}
            >
              {copied ? 'Nusxalandi ✓' : 'Konfigni nusxalash'}
            </button>
            <p style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 10, marginBottom: 0 }}>
              Konsolga joylashtiring (~ tugmasi) yoki autoexec.cfg fayliga saqlang.
            </p>
          </div>
        </div>

        {/* SETTINGS PANEL */}
        <div
          style={{
            background: 'var(--panel)',
            border: '1px solid var(--panel-border)',
            borderRadius: 'var(--radius)',
            padding: '22px 22px 28px',
            alignSelf: 'start',
          }}
        >
          <SectionLabel index="A">Rang</SectionLabel>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {COLOR_PRESETS.map((c) => (
              <button
                key={c.id}
                onClick={() => update('color')(c.id)}
                title={c.label}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  border:
                    config.color === c.id
                      ? '2px solid var(--text)'
                      : '2px solid var(--panel-border)',
                  background: c.hex || 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
          {config.color === 0 && (
            <div style={{ marginBottom: 8 }}>
              <SettingSlider
                label="Qizil (R)"
                command={fieldCommand('customR', config)}
                value={config.customR}
                min={0}
                max={255}
                step={1}
                onChange={update('customR')}
              />
              <SettingSlider
                label="Yashil (G)"
                command={fieldCommand('customG', config)}
                value={config.customG}
                min={0}
                max={255}
                step={1}
                onChange={update('customG')}
              />
              <SettingSlider
                label="Ko'k (B)"
                command={fieldCommand('customB', config)}
                value={config.customB}
                min={0}
                max={255}
                step={1}
                onChange={update('customB')}
              />
            </div>
          )}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 6 }}>
              Stil — {STYLE_NAMES[config.style]}
            </div>
            <input
              type="range"
              min={0}
              max={5}
              step={1}
              value={config.style}
              onChange={(e) => update('style')(parseInt(e.target.value, 10))}
            />
            <div style={{ fontSize: 11, color: 'var(--text-faint)', fontStyle: 'italic', marginTop: 4 }}>
              {fieldCommand('style', config)}
            </div>
          </div>

          <SectionLabel index="B">O'lcham</SectionLabel>
          <SettingSlider
            label="Hajm (size)"
            command={fieldCommand('size', config)}
            value={config.size}
            min={0}
            max={10}
            step={0.1}
            onChange={update('size')}
          />
          <SettingSlider
            label="Qalinlik (thickness)"
            command={fieldCommand('thickness', config)}
            value={config.thickness}
            min={0}
            max={3}
            step={0.1}
            onChange={update('thickness')}
          />
          <SettingSlider
            label="Oraliq (gap)"
            command={fieldCommand('gap', config)}
            value={config.gap}
            min={-10}
            max={10}
            step={0.5}
            onChange={update('gap')}
          />

          <SectionLabel index="C">Ko'rinish</SectionLabel>
          <SettingSlider
            label="Outline qalinligi"
            command={fieldCommand('outline', config)}
            value={config.outline}
            min={0}
            max={3}
            step={1}
            onChange={update('outline')}
          />
          <SettingSlider
            label="Shaffoflik (alpha)"
            command={fieldCommand('alpha', config)}
            value={config.alpha}
            min={0}
            max={255}
            step={1}
            onChange={update('alpha')}
          />
          <ToggleRow
            label="Markazda nuqta"
            command={fieldCommand('dot', config)}
            checked={config.dot}
            onChange={update('dot')}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .layout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Header() {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        gap: 12,
        borderBottom: '1px solid var(--line)',
        paddingBottom: 18,
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 6,
          }}
        >
          <MiniMark />
          <span
            style={{
              fontSize: 11,
              letterSpacing: '0.18em',
              color: 'var(--text-faint)',
              textTransform: 'uppercase',
            }}
          >
            cl_crosshair / config tool
          </span>
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(26px, 4vw, 38px)',
            fontWeight: 800,
            letterSpacing: '-0.01em',
          }}
        >
          CS2 Crosshair Maker
        </h1>
      </div>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-dim)', maxWidth: 320 }}>
        Xochni sozlang, real vaqtda ko'ring, konsol konfiguratsiyasini nusxalab o'yinga joylashtiring.
      </p>
    </header>
  );
}

function MiniMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <rect x="8" y="0" width="2" height="6" fill="var(--accent)" />
      <rect x="8" y="12" width="2" height="6" fill="var(--accent)" />
      <rect x="0" y="8" width="6" height="2" fill="var(--accent)" />
      <rect x="12" y="8" width="6" height="2" fill="var(--accent)" />
    </svg>
  );
}

function CornerLabel({ text, corner }) {
  const pos = {
    tl: { top: 10, left: 12 },
    tr: { top: 10, right: 12, textAlign: 'right' },
    bl: { bottom: 10, left: 12 },
    br: { bottom: 10, right: 12, textAlign: 'right' },
  }[corner];

  return (
    <span
      style={{
        position: 'absolute',
        ...pos,
        fontSize: 11,
        color: 'rgba(232, 236, 230, 0.45)',
        letterSpacing: '0.06em',
        pointerEvents: 'none',
      }}
    >
      {text}
    </span>
  );
}
