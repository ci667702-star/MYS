import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { backgrounds } from '../data/backgrounds.js';
import { playBgm } from '../utils/audio.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import SoundToggle from '../components/common/SoundToggle.jsx';

const ease = [0.2, 0.7, 0.2, 1];

/** 인트로(타이틀) 화면 — 문구는 site.js 의 title 에서 수정 */
export default function TitlePage() {
  const { navigate } = useTransition();
  const t = site.title;
  const letters = Array.from(t.main);

  // 타이틀 배경에 bgm 이 지정돼 있으면 재생 (브라우저 정책상 첫 클릭 전에는 소리가 안 날 수 있음)
  useEffect(() => playBgm(backgrounds[t.background]?.bgm ?? undefined), [t.background]);

  return (
    <main className="title-page">
      <OceanBackground id={t.background} />
      <div className="title-page__moon" aria-hidden />

      <div className="title-page__center">
        <motion.p
          className="title-page__eyebrow"
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ duration: 2, ease }}
        >
          {t.eyebrow}
        </motion.p>

        {t.logo ? (
          <SafeImage src={t.logo} className="title-page__logo" alt={t.main} fallback={<h1 className="title-page__title">{t.main}</h1>} />
        ) : (
          <h1 className="title-page__title" aria-label={t.main}>
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.4 + i * 0.07, duration: 1.2, ease }}
                style={{ '--i': i }}
              >
                {ch === ' ' ? '\u00a0' : ch}
              </motion.span>
            ))}
          </h1>
        )}

        <motion.p
          className="title-page__sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1.6 }}
        >
          {t.sub}
        </motion.p>

        <motion.button
          type="button"
          className="title-page__start"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          onClick={() => navigate('story')}
        >
          <span className="title-page__start-ring" aria-hidden />
          {t.startLabel}
        </motion.button>
        <motion.span
          className="title-page__hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2.6, duration: 1 }}
        >
          {t.continueHint}
        </motion.span>
      </div>

      <motion.nav
        className="title-page__menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
      >
        {site.menu
          .filter((m) => m.page !== 'story')
          .map((m) => (
            <button type="button" key={m.page} onClick={() => navigate(m.page)}>
              <span>{m.label}</span>
              <small>{m.desc}</small>
            </button>
          ))}
      </motion.nav>

      <div className="title-page__corner">
        <SoundToggle />
      </div>
      <p className="title-page__credits">{site.credits}</p>
    </main>
  );
}
