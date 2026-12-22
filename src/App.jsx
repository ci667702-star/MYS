import { useEffect } from 'react';
import { TransitionProvider, useTransition } from './hooks/useTransition.js';
import { pages } from './pages/index.js';
import { site } from './data/site.js';
import TopNav from './components/common/TopNav.jsx';
import PageCurtain from './components/common/PageCurtain.jsx';

/** 현재 주소에 맞는 페이지를 그립니다. 없는 주소면 타이틀로. */
function CurrentPage() {
  const { route } = useTransition();
  const entry = pages[route.page] || pages.title;
  const Page = entry.component;
  return (
    <>
      {entry.nav === 'default' && <TopNav />}
      <Page key={`${route.page}/${route.param ?? ''}`} param={route.param} />
    </>
  );
}

export default function App() {
  useEffect(() => {
    document.title = site.documentTitle;
  }, []);

  return (
    <TransitionProvider>
      <CurrentPage />
      <PageCurtain />
    </TransitionProvider>
  );
}
