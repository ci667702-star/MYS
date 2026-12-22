import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { site } from '../data/site.js';
import { backgrounds } from '../data/backgrounds.js';
import { useTransition } from '../hooks/useTransition.js';
import { playBgm } from '../utils/audio.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/** 인트로(타이틀) 화면 — 문구는 site.js 의 title 에서 수정 */
export default function TitlePage() {
  const { navigate } = useTransition();
  const t = site.title;
  const items = [{ page: 'story', desc: t.startLabel }, ...site.menu.filter((m) => m.page !== 'story')];
  const [cursor, setCursor] = useState(0);

  // 타이틀 배경에 bgm 이 있으면 재생 (브라우저 정책상 첫 클릭 전에는 안 날 수 있음)
  useEffect(() => playBgm(backgrounds[t.background]?.bgm ?? undefined), [t.background]);

  // ↑↓ + Enter 로 메뉴 고르기
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey) return;
      if (e.key === 'ArrowDown') setCursor((c) => (c + 1) % items.length);
      else if (e.key === 'ArrowUp') setCursor((c) => (c - 1 + items.length) % items.length);
      else if (e.key === 'Enter' || e.key === ' ') navigate(items[cursor].page);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cursor, items, navigate]);

  return (
    <div className="screen title-screen">
      <Panel title={t.eyebrow} extra={t.sub} className="title-screen__scene">
        <OceanBackground id={t.background} />
        <div className="title-screen__moon" aria-hidden />
        <div className="title-screen__logo">
          {t.logo ? (
            <SafeImage src={t.logo} alt={t.main} fallback={<h1>{t.main}</h1>} />
          ) : (
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              {t.main}
            </motion.h1>
          )}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
            {t.sub}
          </motion.p>
        </div>
        <p className="title-screen__hint">{t.continueHint}</p>
      </Panel>

      <motion.div
        className="title-screen__menu"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Panel title={t.menuTitle} pad>
          <ol className="pick-list title-screen__list">
            {items.map((m, i) => (
              <li key={m.page}>
                <button
                  type="button"
                  className={`pick-list__item ${i === cursor ? 'is-current' : ''}`}
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => navigate(m.page)}
                >
                  <span className="pick-list__cursor">▶</span>
                  <span>
                    {i + 1}. {m.desc}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Panel>
      </motion.div>

      <p className="title-screen__credits">{site.credits}</p>
    </div>
  );
}
