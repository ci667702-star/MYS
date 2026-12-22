import { useState } from 'react';
import { endings } from '../data/endings.js';
import { site } from '../data/site.js';
import { paperTheme } from '../data/theme.js';
import { useTransition } from '../hooks/useTransition.js';
import { getUnlockedEndings, resetEndings } from '../utils/storage.js';
import { themeStyle } from '../utils/theme.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';
import { useArrowKeys } from '../hooks/useArrowKeys.js';

/** 엔딩 목록 화면. 플레이어가 본 엔딩만 제목이 보이고 다시 볼 수 있습니다. 순서는 src/data/endings.js 에 적힌 순서입니다. */
export default function EndingsPage() {
  const { navigate } = useTransition();
  const [unlocked, setUnlocked] = useState(getUnlockedEndings);
  const ids = Object.keys(endings).filter((id) => !endings[id].hidden || unlocked.includes(id));
  const [selected, setSelected] = useState(ids[0]);
  const ending = endings[selected];
  const open = unlocked.includes(selected);
  const seen = unlocked.filter((id) => endings[id]).length;

  // ↑↓ 키로 엔딩 고르기
  useArrowKeys(ids, selected, setSelected);

  return (
    <div className="screen endings-screen">
      <Panel title={site.endings.title} extra={`${seen}/${Object.keys(endings).length}`} className="endings-screen__list" pad>
        {site.endings.sub && <p className="endings-screen__sub">{site.endings.sub}</p>}
        <ol className="pick-list">
          {ids.map((id) => {
            const e = endings[id];
            const isOpen = unlocked.includes(id);
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`pick-list__item ${id === selected ? 'is-current' : ''} ${isOpen ? '' : 'is-locked'}`}
                  onClick={() => setSelected(id)}
                  onDoubleClick={() => isOpen && navigate('ending', id)}
                >
                  <span className="pick-list__cursor" aria-hidden>▶</span>
                  {e.code && <span className="endings-screen__code">{e.code}</span>}
                  <span>{isOpen ? e.title : site.endings.locked}</span>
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

      <Panel
        title={open ? ending.title : site.endings.locked}
        extra={ending?.code}
        className="endings-screen__preview"
        style={open ? themeStyle(ending.theme) : undefined}
      >
        {open ? (
          <>
            <SceneBackground id={ending.background} />
            <SafeImage src={ending.illustration} className="endings-screen__illust" alt="" />
            <div className="endings-screen__caption">
              <Panel theme={paperTheme} pad>
                {ending.subtitle && <p className="endings-screen__subtitle">{ending.subtitle}</p>}
                <button type="button" className="cmd" onClick={() => navigate('ending', selected)}>
                  {site.endings.replay}
                </button>
              </Panel>
            </div>
          </>
        ) : (
          <p className="endings-screen__locked">{site.endings.lockedHint}</p>
        )}
      </Panel>
    </div>
  );
}
