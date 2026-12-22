import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { settings } from '../data/settings.js';

/*
 * ==================================================================
 *  화면 옮기기
 * ==================================================================
 *  메뉴를 눌러 다른 화면으로 갈 때
 *    1) 막이 내려와 화면을 가리고
 *    2) 가려진 사이에 화면을 바꾼 뒤
 *    3) 막이 걷힙니다.
 *  주소창 끝(#/characters 같은 것)도 함께 바뀌어서, 새로고침해도 같은 화면이 열립니다.
 *  막이 움직이는 시간은 settings.js 의 transition.pageCurtain 에서 바꿉니다.
 * ==================================================================
 */

const TransitionContext = createContext(null);

/**
 * 주소창 끝(예: #/ending/ending_a)을 읽어서 "어느 화면, 어떤 내용"인지 알아냅니다.
 *
 * @param {string} hash 주소창의 # 뒷부분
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
 * 화면 옮기기 기능을 사이트 전체에 깔아 주는 부분입니다. App.jsx 에서 한 번만 씁니다.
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
   * 다른 화면으로 갑니다.
   * @param {string} page 화면 이름 (src/pages/index.js 에 있는 이름)
   * @param {string | null} [param] 덧붙일 정보 (예: 보여 줄 엔딩의 이름표)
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

  // 브라우저의 뒤로 가기·앞으로 가기 버튼을 눌렀을 때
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
 * 지금 열린 화면이 무엇인지, 그리고 다른 화면으로 가는 방법을 가져옵니다.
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
