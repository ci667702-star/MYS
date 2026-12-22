import { themes, defaultTheme } from '../data/theme.js';

const VAR = {
  desk: '--desk',
  deskDot: '--desk-dot',
  edge: '--edge',
  hi: '--hi',
  face: '--face',
  lo: '--lo',
  bar: '--bar',
  barText: '--bar-text',
  body: '--body',
  text: '--text',
  dim: '--dim',
  select: '--select',
  selectText: '--select-text',
  buttonText: '--button-text',
  font: '--font',
  displayFont: '--font-display',
};

/**
 * theme.js 의 테마(색 묶음)를 화면에 칠할 수 있는 모양으로 바꿉니다.
 * 테마에 적지 않은 색은 기본 테마의 색으로 채웁니다.
 *
 * @param {string | object | null | undefined} theme 테마 이름, 또는 { bar: '#...' } 처럼 직접 적은 색
 * @returns {Record<string, string> | undefined} 칠할 색들. 테마를 안 줬으면 없음
 */
export function themeStyle(theme) {
  if (!theme) return undefined;
  const picked = typeof theme === 'string' ? themes[theme] : theme;
  if (!picked) {
    if (import.meta.env.DEV) console.warn(`[theme] '${theme}' 테마가 theme.js 에 없습니다.`);
    return undefined;
  }
  const merged = { ...themes[defaultTheme], ...picked };
  const style = {};
  Object.entries(VAR).forEach(([key, name]) => {
    if (merged[key] != null) style[name] = merged[key];
  });
  return style;
}

/** 사이트 기본 테마(theme.js 의 defaultTheme)의 색 */
export const baseThemeStyle = () => themeStyle(defaultTheme);
