import { settings } from '../data/settings.js';

const KEY = `${settings.storageKey}:endings`;

/**
 * 플레이어가 지금까지 본 엔딩의 이름표 목록을 가져옵니다. (브라우저에 저장되어 있습니다)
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
 * 엔딩을 "봤음"으로 기록합니다.
 * @param {string} id 엔딩 이름표
 */
export function unlockEnding(id) {
  const list = getUnlockedEndings();
  if (!list.includes(id)) localStorage.setItem(KEY, JSON.stringify([...list, id]));
}

/** 본 엔딩 기록을 모두 지웁니다. (엔딩 목록의 "기록 지우기" 버튼) */
export function resetEndings() {
  localStorage.removeItem(KEY);
}
