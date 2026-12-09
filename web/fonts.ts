export const FONTS = {
  medium: 'Selecta',
  regular: 'Selecta',
  serif: 'CaslonIonic',
  mono: 'IBM Plex Mono',
} as const;
export const FONT_STACKS = {
  sans: `'${FONTS.regular}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
  serif: `'${FONTS.serif}', Georgia, 'Times New Roman', serif`,
  mono: `'${FONTS.mono}', 'SF Mono', Menlo, Consolas, monospace`,
} as const;
