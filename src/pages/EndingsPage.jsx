import { useState } from 'react';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { useTransition } from '../hooks/useTransition.js';
import { getUnlockedEndings, resetEndings } from '../utils/storage.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/** 엔딩 목록 — 도달한 엔딩만 제목이 보이고 다시 볼 수 있습니다. */
export default function EndingsPage() {
  const { navigate } = useTransition();
  const [unlocked, setUnlocked] = useState(getUnlockedEndings);
  const ids = Object.keys(endings);
  const [selected, setSelected] = useState(ids[0]);
  const ending = endings[selected];
  const open = unlocked.includes(selected);
  const variant = open && ending?.theme === 'abyss' ? 'abyss' : 'sea';

  return (
    <div className="screen endings-screen">
      <Panel title={site.endings.title} extra={`${unlocked.filter((id) => endings[id]).length} / ${ids.length}`} className="endings-screen__list" pad>
        <p className="endings-screen__sub">{site.endings.sub}</p>
        <ol className="pick-list">
          {ids.map((id) => {
            const e = endings[id];
            const isOpen = unlocked.includes(id);
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`pick-list__item ${id === selected ? 'is-current' : ''}`}
                  onClick={() => setSelected(id)}
                  onDoubleClick={() => isOpen && navigate('ending', id)}
                >
                  <span className="pick-list__cursor">▶</span>
                  <span className="endings-screen__code">{e.code}</span>
                  <span>{isOpen ? e.title : '？？？'}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {unlocked.length > 0 && (
          <button
            type="button"
            className="cmd cmd--small endings-screen__reset"
            onClick={() => {
              if (window.confirm(site.endings.resetConfirm)) {
                resetEndings();
                setUnlocked([]);
              }
            }}
          >
            {site.endings.resetLabel}
          </button>
        )}
      </Panel>

      <Panel title={open ? `${ending.code} — ${ending.title}` : `${ending?.code ?? ''} — ？？？`} variant={variant} className="endings-screen__preview">
        {open ? (
          <>
            <OceanBackground id={ending.background} />
            <SafeImage src={ending.illustration} className="endings-screen__illust" alt="" />
            <div className="endings-screen__caption">
              <Panel variant={variant === 'abyss' ? 'abyss' : 'paper'} pad>
                {ending.subtitle && <p className="endings-screen__subtitle">{ending.subtitle}</p>}
                <button type="button" className={`cmd ${variant === 'abyss' ? '' : 'cmd--paper'}`} onClick={() => navigate('ending', selected)}>
                  ▶ {site.endings.replay}
                </button>
              </Panel>
            </div>
          </>
        ) : (
          <div className="endings-screen__locked">{site.endings.locked}</div>
        )}
      </Panel>
    </div>
  );
}
