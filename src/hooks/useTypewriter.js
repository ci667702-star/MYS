import { useCallback, useEffect, useRef, useState } from 'react';
import { settings } from '../data/settings.js';

const PAUSE_CHARS = /[.,!?…。、~\n]/;

/**
 * 대사를 한 글자씩 찍어 주는 Hook.
 *
 * @param {string} text 표시할 전체 문장
 * @param {object} [options]
 * @param {number} [options.charsPerSecond] 1초에 찍을 글자 수 (기본: settings.typing)
 * @param {boolean} [options.instant] true 면 타이핑 없이 바로 전체 표시
 * @param {() => void} [options.onChar] 글자가 찍힐 때마다 호출 (효과음 등)
 * @param {unknown} [options.resetKey] 같은 문장이 연속될 때도 다시 타이핑하고 싶으면 바뀌는 값을 넘김
 * @returns {{ shown: string, done: boolean, complete: () => void }}
 *   shown: 지금까지 찍힌 글자 / done: 다 찍혔는지 / complete(): 즉시 전체 표시
 */
export function useTypewriter(text = '', options = {}) {
  const cps = options.charsPerSecond ?? settings.typing.charsPerSecond;
  const instant = options.instant || !cps;
  const chars = Array.from(text); // 한글/이모지도 글자 단위로 안전하게 자르기
  const id = `${options.resetKey ?? ''}|${text}`;
  // 진행도를 문장 id 와 함께 저장해, 문장이 바뀐 첫 프레임에 이전 진행도가 섞이지 않게 함
  const [progress, setProgress] = useState({ id, count: 0 });
  const onCharRef = useRef(options.onChar);
  onCharRef.current = options.onChar;

  useEffect(() => {
    if (instant) return undefined;
    let i = 0;
    let timer;
    const step = () => {
      i += 1;
      // complete() 로 이미 전부 표시했다면 타이머를 멈춤
      let finished = false;
      setProgress((p) => {
        if (p.id === id && p.count === Infinity) {
          finished = true;
          return p;
        }
        return { id, count: i };
      });
      if (finished) return;
      onCharRef.current?.();
      if (i >= chars.length) return;
      const delay = 1000 / cps + (PAUSE_CHARS.test(chars[i - 1]) ? settings.typing.punctuationPause : 0);
      timer = setTimeout(step, delay);
    };
    timer = setTimeout(step, 1000 / cps);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, cps, instant]);

  const complete = useCallback(() => setProgress({ id, count: Infinity }), [id]);

  const count = instant ? chars.length : progress.id === id ? Math.min(progress.count, chars.length) : 0;
  return { shown: chars.slice(0, count).join(''), done: count >= chars.length, complete };
}
