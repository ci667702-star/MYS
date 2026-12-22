import { resolveAsset } from './assets.js';
import { settings } from '../data/settings.js';

/**
 * ==================================================================
 *  간단한 사운드 관리자
 * ==================================================================
 *  - 배경음(BGM)은 한 번에 하나만 재생되고, 바뀔 때 부드럽게 페이드됩니다.
 *  - 효과음(SFX)은 겹쳐서 재생됩니다.
 *  - 파일이 없거나 브라우저가 자동 재생을 막으면 조용히 무시합니다.
 * ==================================================================
 */

const MUTE_KEY = `${settings.storageKey}:muted`;
let muted = localStorage.getItem(MUTE_KEY) === '1';
let bgm = null;
let bgmPath = null;
const listeners = new Set();

function fade(audio, to, ms, done) {
  const from = audio.volume;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / ms);
    audio.volume = from + (to - from) * t;
    if (t < 1) requestAnimationFrame(tick);
    else done?.();
  };
  requestAnimationFrame(tick);
}

/**
 * 배경음을 바꿉니다. 같은 경로면 아무 일도 하지 않습니다.
 * @param {string | null | undefined} path 사운드 경로. null 이면 정지, undefined 면 유지
 */
export function playBgm(path) {
  if (path === undefined || path === bgmPath) return;
  bgmPath = path;
  const old = bgm;
  if (old) fade(old, 0, 800, () => old.pause());
  bgm = null;
  const url = resolveAsset(path);
  if (!url) return;
  const audio = new Audio(url);
  audio.loop = true;
  audio.volume = 0;
  audio.muted = muted;
  bgm = audio;
  audio.play().then(() => fade(audio, 0.6, 1200)).catch(() => {});
}

/**
 * 효과음을 한 번 재생합니다.
 * @param {string | null | undefined} path 사운드 경로
 * @param {number} [volume=0.8] 볼륨 (0~1)
 */
export function playSfx(path, volume = 0.8) {
  if (muted) return;
  const url = resolveAsset(path);
  if (!url) return;
  const audio = new Audio(url);
  audio.volume = volume;
  audio.play().catch(() => {});
}

/** @returns {boolean} 음소거 여부 */
export const isMuted = () => muted;

/**
 * 음소거를 켜고 끕니다. 설정은 브라우저에 저장됩니다.
 * @param {boolean} value
 */
export function setMuted(value) {
  muted = value;
  localStorage.setItem(MUTE_KEY, value ? '1' : '0');
  if (bgm) bgm.muted = value;
  listeners.forEach((fn) => fn(value));
}

/**
 * 음소거 상태 변화를 구독합니다.
 * @param {(muted: boolean) => void} fn
 * @returns {() => void} 구독 해제 함수
 */
export function subscribeMuted(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
