import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { settings } from '../data/settings.js';

/**
 * ==================================================================
 *  페이지 이동 + 화면 전환(물결 커튼) 관리
 * ==================================================================
 *  navigate('characters') 를 부르면
 *    1) 물결 커튼이 화면을 덮고
 *    2) 덮인 순간 페이지를 바꾸고
 *    3) 커튼이 걷힙니다.
 *  주소창의 #/characters 와도 동기화되어 새로고침해도 같은 페이지가 열립니다.
 * ==================================================================
 */

const TransitionContext = createContext(null);

/**
 * 주소의 해시(#/ending/end01)를 { page, param } 으로 바꿉니다.
 *
 * @param {string} hash window.location.hash
 * @returns {{ page: string, param: string | null }}
 */
export function parseHash(hash) {
  const [page, param] = hash.replace(/^#\/?/, '').split('/');
  return { page: page || 'title', param: param ? decodeURIComponent(param) : null };
}

function toHash({ page, param }) {
  if (page === 'title') return '#/';
  return `#/${page}${param ? `/${encodeURIComponent(param)}` : ''}`;
}

/**
 * 앱 최상단을 감싸는 Provider. App.jsx 에서 한 번만 사용합니다.
 *
 * @param {{ children: React.ReactNode }} props
 */
export function TransitionProvider({ children }) {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  const [covering, setCovering] = useState(false);
  const busy = useRef(false);
  const timers = useRef([]);

  const half = settings.transition.pageCurtain / 2;

  const runCurtain = useCallback(
    (swap) => {
      if (busy.current) return;
      busy.current = true;
      setCovering(true);
      timers.current.push(
        setTimeout(() => {
          swap();
          window.scrollTo(0, 0);
          timers.current.push(
            setTimeout(() => {
              setCovering(false);
              busy.current = false;
            }, 60),
          );
        }, half),
      );
    },
    [half],
  );

  /**
   * 다른 페이지로 이동합니다.
   * @param {string} page 페이지 이름 (src/pages/index.js 에 등록된 key)
   * @param {string | null} [param] 추가 정보 (예: 엔딩 id)
   */
  const navigate = useCallback(
    (page, param = null) => {
      const next = { page, param };
      runCurtain(() => {
        setRoute(next);
        const hash = toHash(next);
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      });
    },
    [runCurtain],
  );

  // 브라우저 뒤로 가기 / 앞으로 가기
  useEffect(() => {
    const onPop = () => runCurtain(() => setRoute(parseHash(window.location.hash)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [runCurtain]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return createElement(
    TransitionContext.Provider,
    { value: { route, navigate, covering, curtainDuration: settings.transition.pageCurtain } },
    children,
  );
}

/**
 * 현재 페이지 정보와 이동 함수를 가져옵니다.
 *
 * @returns {{
 *   route: { page: string, param: string | null },
 *   navigate: (page: string, param?: string | null) => void,
 *   covering: boolean,
 *   curtainDuration: number,
 * }}
 */
export function useTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('useTransition 은 <TransitionProvider> 안에서만 사용할 수 있습니다.');
  return ctx;
}
