import { useEffect } from 'react';
import { TransitionProvider, useTransition } from './hooks/useTransition.js';
import { pages } from './pages/index.js';
import { site } from './data/site.js';
import GameWindow from './components/common/GameWindow.jsx';
import MenuBar from './components/common/MenuBar.jsx';
import PageCurtain from './components/common/PageCurtain.jsx';
import SceneBackground from './components/effects/SceneBackground.jsx';

/*
 * 사이트 전체의 뼈대입니다. 맨 위 메뉴 줄과, 지금 열려 있는 화면을 그립니다.
 * 이 파일과 components, pages, hooks, utils, styles 폴더의 파일은 보통 고칠 필요가 없습니다.
 * 글자, 그림, 이야기, 색은 전부 src/data 폴더에서 바꿉니다.
 */

/** 주소창의 주소(#/characters 같은 것)를 보고 알맞은 화면을 보여 줍니다. 모르는 주소면 타이틀 화면을 보여 줍니다. */
function CurrentPage() {
  const { route, navigate } = useTransition();
  const Page = (pages[route.page] || pages.title).component;

  // Alt 를 누른 채 메뉴 글자(site.js 의 menu 에 적은 key)를 누르면 그 화면으로 갑니다
  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey) return;
      const item = site.menu.find((m) => m.key && m.key.toLowerCase() === e.key.toLowerCase());
      if (item) {
        e.preventDefault();
        navigate(item.page);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  return <Page key={`${route.page}/${route.param ?? ''}`} param={route.param} />;
}

export default function App() {
  useEffect(() => {
    document.title = site.documentTitle;
  }, []);

  return (
    <TransitionProvider>
      <GameWindow>
        <MenuBar />
        <div className="gw__content">
          {/* 모든 화면 뒤에 까는 장면 그림 (site.js 의 pageBackground). 창이 반투명이라 비쳐 보입니다 */}
          {site.pageBackground && (
            <div className="page-backdrop" aria-hidden>
              <SceneBackground id={site.pageBackground} />
            </div>
          )}
          <CurrentPage />
        </div>
        {/* 화면 전환 하트: 메뉴 줄까지 게임 창 전체를 덮습니다 */}
        <PageCurtain />
      </GameWindow>
    </TransitionProvider>
  );
}
