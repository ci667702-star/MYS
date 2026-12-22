import { useCallback, useEffect, useRef, useState } from 'react';
import { settings } from '../data/settings.js';

const PAUSE_CHARS = /[.,!?…。、~\n]/;

/**
 * 대사를 한 글자씩 찍어 보여 줍니다. 속도는 settings.js 의 typing 에서 바꿉니다.
 *
 * @param {string} text 보여 줄 문장 전체
 * @param {object} [options]
 * @param {number} [options.charsPerSecond] 1초에 찍을 글자 수 (안 주면 settings.js 값)
 * @param {boolean} [options.instant] true 면 한 글자씩 찍지 않고 한 번에 보여 줌 (빨리감기용)
 * @param {() => void} [options.onChar] 글자가 하나 찍힐 때마다 할 일 (글자 소리 등)
 * @param {unknown} [options.resetKey] 똑같은 문장이 두 번 연달아 나와도 처음부터 다시 찍게 하는 표시
 * @returns {{ shown: string, done: boolean, complete: () => void }}
 *   shown: 지금까지 찍힌 글자 / done: 다 찍혔는지 / complete(): 남은 글자를 한 번에 보여 줌
 */
export function useTypewriter(text = '', options = {}) {
  const cps = options.charsPerSecond ?? settings.typing.charsPerSecond;
  const instant = options.instant || !cps;
  const chars = Array.from(text); // 한글이나 이모지도 한 글자씩 정확히 나눕니다
  const id = `${options.resetKey ?? ''}|${text}`;
  // 어느 문장을 몇 글자까지 찍었는지 함께 기억해서, 새 문장이 나올 때 앞 문장의 진행이 섞이지 않게 합니다
  const [progress, setProgress] = useState({ id, count: 0 });
  const onCharRef = useRef(options.onChar);
  onCharRef.current = options.onChar;

  useEffect(() => {
    if (instant) return undefined;
    let i = 0;
    let timer;
    const step = () => {
      i += 1;
      // 플레이어가 눌러서 이미 다 보여 줬다면 더 찍지 않고 멈춥니다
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
