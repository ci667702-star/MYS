import { useEffect, useState } from 'react';
import { settings } from '../data/settings.js';

/**
 * 화면 움직임을 줄여야 하는지 알려 줍니다.
 * settings.js 의 reducedMotion 이 'auto' 면, 컴퓨터·휴대폰의 "동작 줄이기" 설정을 따릅니다.
 *
 * @returns {boolean} true 면 움직임을 줄입니다
 */
export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() =>
    settings.reducedMotion === 'auto' ? window.matchMedia?.(query).matches ?? false : Boolean(settings.reducedMotion),
  );

  useEffect(() => {
    if (settings.reducedMotion !== 'auto' || !window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
