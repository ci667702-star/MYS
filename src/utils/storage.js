import { settings } from '../data/settings.js';

const KEY = `${settings.storageKey}:endings`;

/**
 * 지금까지 도달한 엔딩 id 목록을 가져옵니다.
 * @returns {string[]}
 */
export function getUnlockedEndings() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/**
 * 엔딩을 달성 목록에 기록합니다.
 * @param {string} id 엔딩 id
 */
export function unlockEnding(id) {
  const list = getUnlockedEndings();
  if (!list.includes(id)) localStorage.setItem(KEY, JSON.stringify([...list, id]));
}

/** 엔딩 달성 기록을 모두 지웁니다. */
export function resetEndings() {
  localStorage.removeItem(KEY);
}
