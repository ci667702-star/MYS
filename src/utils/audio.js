import { resolveAsset } from './assets.js';
import { settings } from '../data/settings.js';

/*
 * ==================================================================
 *  소리 틀기
 * ==================================================================
 *  - 배경음은 한 번에 하나만 나오고, 바뀔 때 소리가 서서히 줄었다가 새 음악이 나옵니다.
 *  - 효과음은 여러 개가 겹쳐서 나올 수 있습니다.
 *  - 파일이 없거나 브라우저가 소리를 막으면, 오류 없이 그냥 소리만 안 납니다.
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
 * 배경음을 바꿉니다. 지금 나오는 음악과 같으면 그대로 둡니다.
 * @param {string | null | undefined} path 소리 파일 위치. null 이면 멈춤, 비어 있으면 지금 음악 유지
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
 * 효과음을 한 번 틉니다.
 * @param {string | null | undefined} path 소리 파일 위치
 * @param {number} [volume=0.8] 소리 크기 (0 무음 ~ 1 최대)
 */
export function playSfx(path, volume = 0.8) {
  if (muted) return;
  const url = resolveAsset(path);
  if (!url) return;
  const audio = new Audio(url);
  audio.volume = volume;
  audio.play().catch(() => {});
}

/** @returns {boolean} 지금 소리가 꺼져 있으면 true */
export const isMuted = () => muted;

/**
 * 소리를 끄거나 켭니다. 브라우저가 기억해서 다음에 와도 그대로입니다.
 * @param {boolean} value true 면 소리 끔
 */
export function setMuted(value) {
  muted = value;
  localStorage.setItem(MUTE_KEY, value ? '1' : '0');
  if (bgm) bgm.muted = value;
  listeners.forEach((fn) => fn(value));
}

/**
 * 소리를 켜고 끌 때마다 알려 달라고 등록합니다. (소리 버튼 글자를 바꾸는 데 씁니다)
 * @param {(muted: boolean) => void} fn 바뀔 때마다 할 일
 * @returns {() => void} 등록을 취소하는 방법
 */
export function subscribeMuted(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
