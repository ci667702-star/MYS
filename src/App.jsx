import { useEffect } from 'react';
import { TransitionProvider, useTransition } from './hooks/useTransition.js';
import { pages } from './pages/index.js';
import { site } from './data/site.js';
import GameWindow from './components/common/GameWindow.jsx';
import MenuBar from './components/common/MenuBar.jsx';
import PageCurtain from './components/common/PageCurtain.jsx';

/** 현재 주소에 맞는 페이지를 그립니다. 없는 주소면 타이틀로. */
function CurrentPage() {
  const { route, navigate } = useTransition();
  const Page = (pages[route.page] || pages.title).component;

  // Alt + 단축키 글자로 메뉴 이동 (site.js 의 menu[].key)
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
          <CurrentPage />
          <PageCurtain />
        </div>
      </GameWindow>
    </TransitionProvider>
  );
}
