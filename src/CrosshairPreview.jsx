import { getCrosshairColor } from './crosshairConfig.jsx';

// CS2 o'lchov birliklari ekran pikseliga taxminiy nisbatda ko'paytiriladi
// shunda slider qiymatlari sezilarli farq beradi.
const SCALE = 7;

export default function CrosshairPreview({ config }) {
  const color = getCrosshairColor(config);
  const length = Math.max(config.size * SCALE, 2);
  const thickness = Math.max(config.thickness * SCALE * 0.9, 1);
  const gap = config.gap * SCALE * 0.6;
  const outline = config.outline;
  const alpha = config.alpha / 255;
  const isStatic = config.style <= 1;

  const armStyle = {
    position: 'absolute',
    background: color,
    opacity: alpha,
    boxShadow: outline > 0 ? `0 0 0 ${outline}px rgba(0,0,0,0.85)` : 'none',
  };

  const horizontalHalf = {
    ...armStyle,
    width: length,
    height: thickness,
    top: '50%',
    transform: 'translateY(-50%)',
  };

  const verticalHalf = {
    ...armStyle,
    width: thickness,
    height: length,
    left: '50%',
    transform: 'translateX(-50%)',
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Top */}
      <div style={{ ...verticalHalf, bottom: `calc(50% + ${gap}px)`, height: length }} />
      {/* Bottom */}
      <div style={{ ...verticalHalf, top: `calc(50% + ${gap}px)`, height: length }} />
      {/* Left */}
      {isStatic || config.style !== 5 ? (
        <div style={{ ...horizontalHalf, right: `calc(50% + ${gap}px)`, width: length }} />
      ) : null}
      {/* Right */}
      {isStatic || config.style !== 5 ? (
        <div style={{ ...horizontalHalf, left: `calc(50% + ${gap}px)`, width: length }} />
      ) : null}

      {config.dot && (
        <div
          style={{
            position: 'absolute',
            width: Math.max(thickness, 3),
            height: Math.max(thickness, 3),
            borderRadius: '50%',
            background: color,
            opacity: alpha,
            boxShadow: config.dotOutline ? '0 0 0 1px rgba(0,0,0,0.85)' : 'none',
          }}
        />
      )}
    </div>
  );
}
