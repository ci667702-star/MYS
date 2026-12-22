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
 * 테마 id 또는 색 객체를 CSS 변수 묶음으로 바꿉니다.
 * 기본 테마 위에 덮어쓰므로, 테마에 없는 색은 기본 테마 값을 씁니다.
 * 결과는 React 의 style 에 그대로 넣으면 그 안쪽 창들의 색이 바뀝니다.
 *
 * @param {string | object | null | undefined} theme 테마 id 또는 { bar: '#...' } 같은 객체
 * @returns {Record<string, string> | undefined} CSS 변수 객체. theme 가 비었으면 undefined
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

/** 사이트 기본 테마의 CSS 변수 */
export const baseThemeStyle = () => themeStyle(defaultTheme);
