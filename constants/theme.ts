export const colors = {
  bg: '#EAF4D8',
  bgDeep: '#D8E9BC',
  cream: '#FFF8E9',
  card: 'rgba(255,255,255,0.82)',
  cardSolid: '#FFFDF5',
  bark: '#6B4A2F',
  barkSoft: '#8A6440',
  honey: '#F5B93B',
  honeyDeep: '#E09A1F',
  honeyPale: '#FDE7AE',
  leaf: '#7FB069',
  leafDeep: '#4F7A3C',
  sky: '#BFE3F2',
  berry: '#E08A7B',
  ink: '#4A3521',
  inkSoft: '#7A6248',
  line: 'rgba(107,74,47,0.18)',
  white: '#FFFFFF',
  danger: '#C4574A',
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 26,
  pill: 999,
};

export const shadow = {
  shadowColor: '#5B7B3A',
  shadowOpacity: 0.18,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
  elevation: 4,
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};

export const type = {
  display: { fontSize: 30, fontWeight: '800' as const, color: colors.ink },
  title: { fontSize: 22, fontWeight: '800' as const, color: colors.ink },
  heading: { fontSize: 17, fontWeight: '700' as const, color: colors.ink },
  body: { fontSize: 15, fontWeight: '500' as const, color: colors.ink },
  small: { fontSize: 13, fontWeight: '600' as const, color: colors.inkSoft },
};
