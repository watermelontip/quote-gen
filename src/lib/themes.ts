export interface QuoteTheme {
  id: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  fontFamily: string;
}

export const themes: QuoteTheme[] = [
  { id: 'minimal', name: '极简', bg: '#ffffff', text: '#1a1a1a', accent: '#333333', fontFamily: 'Georgia, serif' },
  { id: 'dark', name: '暗夜', bg: '#0f172a', text: '#f1f5f9', accent: '#818cf8', fontFamily: 'Georgia, serif' },
  { id: 'ocean', name: '海洋', bg: '#0c4a6e', text: '#e0f2fe', accent: '#38bdf8', fontFamily: 'Georgia, serif' },
  { id: 'forest', name: '森林', bg: '#14532d', text: '#dcfce7', accent: '#4ade80', fontFamily: 'Georgia, serif' },
  { id: 'sunset', name: '日落', bg: '#7c2d12', text: '#fef3c7', accent: '#fbbf24', fontFamily: 'Georgia, serif' },
  { id: 'lavender', name: '薰衣草', bg: '#581c87', text: '#f3e8ff', accent: '#c084fc', fontFamily: 'Georgia, serif' },
  { id: 'rose', name: '玫瑰', bg: '#881337', text: '#ffe4e6', accent: '#fb7185', fontFamily: 'Georgia, serif' },
  { id: 'mono', name: '单色', bg: '#18181b', text: '#fafafa', accent: '#a1a1aa', fontFamily: 'Menlo, monospace' },
];