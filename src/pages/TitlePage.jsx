import { useEffect, useState } from 'react';
import { site } from '../data/site.js';
import { backgrounds } from '../data/backgrounds.js';
import { useTransition } from '../hooks/useTransition.js';
import { playBgm } from '../utils/audio.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/** 타이틀 화면. 문구는 site.js 의 title, 메뉴는 site.js 의 menu */
export default function TitlePage() {
  const { navigate } = useTransition();
  const t = site.title;
  const items = [{ page: 'story', label: t.startLabel }, ...site.menu.filter((m) => m.page !== 'story')];
  const [cursor, setCursor] = useState(0);

  // 타이틀 배경에 bgm 이 있으면 재생 (브라우저 정책상 첫 클릭 전에는 안 날 수 있음)
  useEffect(() => playBgm(backgrounds[t.background]?.bgm ?? undefined), [t.background]);

  // ↑↓ + Enter 로 메뉴 고르기
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey) return;
      if (e.key === 'ArrowDown') setCursor((c) => (c + 1) % items.length);
      else if (e.key === 'ArrowUp') setCursor((c) => (c - 1 + items.length) % items.length);
      else if (e.key === 'Enter') navigate(items[cursor].page);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cursor, items, navigate]);

  const heading = <h1 className="title-screen__name">{t.main}</h1>;

  return (
    <div className="screen title-screen">
      <Panel className="title-screen__scene">
        <SceneBackground id={t.background} />
        <div className="title-screen__logo">
          {t.logo ? <SafeImage src={t.logo} alt={t.main} fallback={heading} /> : heading}
          {t.sub && <p className="title-screen__sub">{t.sub}</p>}
        </div>
      </Panel>

      <Panel title={t.menuTitle} className="title-screen__menu" pad>
        <ol className="pick-list">
          {items.map((m, i) => (
            <li key={m.page}>
              <button
                type="button"
                className={`pick-list__item ${i === cursor ? 'is-current' : ''}`}
                onMouseEnter={() => setCursor(i)}
                onClick={() => navigate(m.page)}
              >
                <span className="pick-list__cursor" aria-hidden>▶</span>
                <span>{m.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </Panel>

      {site.credits && <p className="title-screen__credits">{site.credits}</p>}
    </div>
  );
}
