import { useEffect } from 'react';

/**
 * 키보드 ↑↓ 로 목록에서 고른 칸을 옮깁니다. 맨 아래에서 ↓ 를 누르면 맨 위로 돌아갑니다.
 * 편지 화면의 보낸 사람 목록, 엔딩 목록, 관계 화면의 일화 고르기에서 씁니다.
 * (이 파일은 보통 고칠 필요가 없습니다)
 *
 * @param {Array<string | number>} list 목록에 있는 칸들의 이름표
 * @param {string | number} current 지금 고른 칸
 * @param {(item: string | number) => void} select 칸을 고르는 방법
 * @param {object} [options]
 * @param {boolean} [options.enabled=true] false 면 키를 받지 않습니다 (편지 창이 열려 있을 때 등)
 */
export function useArrowKeys(list, current, select, { enabled = true } = {}) {
  useEffect(() => {
    if (!enabled || list.length === 0) return undefined;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return;
      const i = Math.max(0, list.indexOf(current));
      if (e.key === 'ArrowDown') select(list[(i + 1) % list.length]);
      else if (e.key === 'ArrowUp') select(list[(i - 1 + list.length) % list.length]);
      else return;
      e.preventDefault(); // 화면이 위아래로 굴러가지 않게
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
}
