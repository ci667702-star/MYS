import { useState } from 'react';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import { getUnlockedEndings, resetEndings } from '../utils/storage.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SafeImage from '../components/common/SafeImage.jsx';

/** 엔딩 목록 — 도달한 엔딩만 제목이 보이고 다시 볼 수 있습니다. */
export default function EndingsPage() {
  const { navigate } = useTransition();
  const [unlocked, setUnlocked] = useState(getUnlockedEndings);

  return (
    <main className="endings-page page-scroll">
      <div className="page-bg">
        <OceanBackground id={site.endings.background} />
      </div>
      <div className="page-content">
        <SectionTitle title={site.endings.title} sub={site.endings.sub} />
        <ol className="endings-list">
          {Object.entries(endings).map(([id, ending], i) => {
            const open = unlocked.includes(id);
            return (
              <Reveal as="li" key={id} delay={i * 0.12} className={`endings-list__item endings-list__item--${ending.theme || 'tide'} ${open ? 'is-open' : 'is-locked'}`}>
                <button type="button" disabled={!open} onClick={() => navigate('ending', id)}>
                  <span className="endings-list__thumb">
                    {open && <SafeImage src={ending.illustration} alt="" />}
                  </span>
                  <span className="endings-list__code">{ending.code}</span>
                  <span className="endings-list__title">{open ? ending.title : site.endings.locked}</span>
                  {open && <span className="endings-list__replay">{site.endings.replay} →</span>}
                </button>
              </Reveal>
            );
          })}
        </ol>
        {unlocked.length > 0 && (
          <div className="endings-page__reset">
            <button
              type="button"
              className="ui-text-button"
              onClick={() => {
                if (window.confirm(site.endings.resetConfirm)) {
                  resetEndings();
                  setUnlocked([]);
                }
              }}
            >
              {site.endings.resetLabel}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
