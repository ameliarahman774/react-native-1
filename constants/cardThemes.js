export const CARD_THEMES = [
  {
    id: 'indigo',
    name: 'Indigo Royale',
    color: '#2E2A6B',
    gradient: ['#3B3592', '#2E2A6B', '#24224F'],
  },
  {
    id: 'emerald',
    name: 'Emerald Forest',
    color: '#4E7A55',
    gradient: ['#6B9670', '#4E7A55', '#33553A'],
  },
  {
    id: 'sunset',
    name: 'Sunset Gold',
    color: '#C98A34',
    gradient: ['#D9A63E', '#C98A34', '#B4602E'],
  },
  {
    id: 'midnight',
    name: 'Midnight Black',
    color: '#0F1222',
    gradient: ['#1A1D33', '#0F1222', '#06070F'],
  },
  {
    id: 'ocean',
    name: 'Ocean Breeze',
    color: '#7489D6',
    gradient: ['#6366E0', '#7489D6', '#8FB0D6'],
  },
];

export const DEFAULT_CARD_THEME = CARD_THEMES[0];

export const CARD_ACCENTS = [
  { id: 'putih', name: 'Putih', fullName: 'Putih Cerah', color: '#FFFFFF' },
  { id: 'gold', name: 'Gold', fullName: 'Gold Mewah', color: '#E4CF5A' },
  { id: 'silver', name: 'Silver', fullName: 'Silver Elegan', color: '#C9D1DB' },
  { id: 'cyan', name: 'Cyan', fullName: 'Cyan Segar', color: '#B3E5FC' },
];

export const DEFAULT_CARD_ACCENT = CARD_ACCENTS[0];

export function resolveCardTheme(value) {
  if (!value) return DEFAULT_CARD_THEME;
  if (typeof value === 'object') return value;

  const byId = CARD_THEMES.find((theme) => theme.id === value);
  if (byId) return byId;

  if (typeof value === 'string' && value.startsWith('#')) {
    return {
      id: value,
      name: 'Custom',
      color: value,
      gradient: [value, value, value],
    };
  }

  return DEFAULT_CARD_THEME;
}
