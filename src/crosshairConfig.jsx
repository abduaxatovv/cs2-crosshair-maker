// CS2 crosshair konfiguratsiyasi: standart qiymatlar, konsol buyruqlari
// generatori va share-code (oddiy base64) kodlash/dekodlash.

export const DEFAULT_CONFIG = {
  color: 1, // 1=qizil,2=sariq,3=yashil,4=ko'k-yashil,5=ko'k,0=custom RGB
  customR: 57,
  customG: 255,
  customB: 106,
  size: 2.5,
  thickness: 0.5,
  gap: -2,
  outline: 1,
  alpha: 200,
  dot: false,
  dotOutline: true,
  style: 4, // 0..5, classic static -> dynamic
  deadzone: false,
  recoil: false,
};

export const COLOR_PRESETS = [
  { id: 1, label: 'Qizil', hex: '#ff4655' },
  { id: 2, label: "Sariq", hex: '#ffd23f' },
  { id: 3, label: 'Yashil', hex: '#39ff6a' },
  { id: 4, label: "Ko'k-yashil", hex: '#39e0ff' },
  { id: 5, label: "Ko'k", hex: '#3974ff' },
  { id: 0, label: 'Custom', hex: null },
];

export function getCrosshairColor(config) {
  if (config.color === 0) {
    return `rgb(${config.customR}, ${config.customG}, ${config.customB})`;
  }
  const preset = COLOR_PRESETS.find((p) => p.id === config.color);
  return preset ? preset.hex : '#39ff6a';
}

// Har bir sozlama uchun mos CS2 konsol buyrug'ini qaytaradi —
// UI'da har bir slider ostida ko'rsatiladi.
export function fieldCommand(key, config) {
  switch (key) {
    case 'color':
      return `cl_crosshaircolor "${config.color}"`;
    case 'customR':
      return `cl_crosshaircolor_r "${config.customR}"`;
    case 'customG':
      return `cl_crosshaircolor_g "${config.customG}"`;
    case 'customB':
      return `cl_crosshaircolor_b "${config.customB}"`;
    case 'size':
      return `cl_crosshairsize "${config.size}"`;
    case 'thickness':
      return `cl_crosshairthickness "${config.thickness}"`;
    case 'gap':
      return `cl_crosshairgap "${config.gap}"`;
    case 'outline':
      return `cl_crosshair_outlinethickness "${config.outline}"`;
    case 'alpha':
      return `cl_crosshairalpha "${config.alpha}"`;
    case 'dot':
      return `cl_crosshairdot "${config.dot ? 1 : 0}"`;
    case 'style':
      return `cl_crosshairstyle "${config.style}"`;
    default:
      return '';
  }
}

// To'liq konsol konfiguratsiya bloki — "copy config" tugmasi uchun.
export function buildFullConfig(config) {
  const lines = [
    `cl_crosshaircolor "${config.color}"`,
    config.color === 0 ? `cl_crosshaircolor_r "${config.customR}"` : null,
    config.color === 0 ? `cl_crosshaircolor_g "${config.customG}"` : null,
    config.color === 0 ? `cl_crosshaircolor_b "${config.customB}"` : null,
    `cl_crosshairstyle "${config.style}"`,
    `cl_crosshairsize "${config.size}"`,
    `cl_crosshairthickness "${config.thickness}"`,
    `cl_crosshairgap "${config.gap}"`,
    `cl_crosshair_outlinethickness "${config.outline}"`,
    `cl_crosshairalpha "${config.alpha}"`,
    `cl_crosshairdot "${config.dot ? 1 : 0}"`,
    `cl_fixedcrosshairgap "${config.gap}"`,
  ].filter(Boolean);
  return lines.join('\n');
}

// Oddiy, o'zaro almashish uchun qisqa kod (URL-friendly base64).
export function encodeShareCode(config) {
  const json = JSON.stringify(config);
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeShareCode(code) {
  try {
    const json = decodeURIComponent(escape(atob(code)));
    return { ...DEFAULT_CONFIG, ...JSON.parse(json) };
  } catch {
    return null;
  }
}

export const PRESET_LOADOUTS = [
  {
    name: 'Classic',
    config: { ...DEFAULT_CONFIG, style: 4, size: 2.5, gap: -2, thickness: 0.5, color: 3 },
  },
  {
    name: 'Dot ustasi',
    config: { ...DEFAULT_CONFIG, style: 5, size: 1, gap: -5, thickness: 0.3, dot: true, color: 1 },
  },
  {
    name: 'Static X',
    config: { ...DEFAULT_CONFIG, style: 1, size: 3.5, gap: 1, thickness: 1, color: 0, customR: 255, customG: 255, customB: 255 },
  },
  {
    name: 'Minimal',
    config: { ...DEFAULT_CONFIG, style: 4, size: 1.2, gap: -3, thickness: 0.4, outline: 0, color: 5 },
  },
];
