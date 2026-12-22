import { useState } from 'react';
import { relationship } from '../data/relationship.js';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import { settings } from '../data/settings.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import Portrait from '../components/character/Portrait.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import FloatWindow from '../components/common/FloatWindow.jsx';
import DevNote from '../components/common/DevNote.jsx';
import DesktopPets from '../components/relationship/DesktopPets.jsx';
import { useArrowKeys } from '../hooks/useArrowKeys.js';

const LAYOUT_KEY = `${settings.storageKey}:relationship-windows`;

/** '{from}의 시선' 같은 문구의 {from} 자리에 실제 이름을 넣습니다. */
function fill(template, values) {
  return String(template || '').replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '');
}

/** 브라우저에 기억해 둔 창 자리를 꺼냅니다. 없으면 빈 묶음 */
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(LAYOUT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

/**
 * 관계 화면. 바탕화면처럼 생겼고, 두 사람이 펫처럼 돌아다니며
 * 소개·생각·일화는 끌어서 옮길 수 있는 창에 나옵니다.
 * 내용과 창의 처음 자리는 src/data/relationship.js 에서 바꿉니다.
 */
export default function RelationshipPage() {
  const r = relationship;
  const movable = r.movableWindows !== false;
  const defs = r.windows || [];
  const [saved, setSaved] = useState(() => (movable ? loadSaved() : {}));
  const [order, setOrder] = useState(() => defs.map((w) => w.id));
  const [index, setIndex] = useState(0);

  const episodes = r.episodes || [];
  const ep = episodes[index];

  // ↑↓ 키로 일화 고르기
  useArrowKeys(episodes.map((_, i) => i), index, setIndex);
  const thoughts = (r.thoughts || []).filter((t) => t.text);
  const names = (r.pair || []).map((id) => characters[id]).filter(Boolean);
  const hasAbout = r.title || r.subtitle || r.intro || r.keywords?.length;

  const moveWindow = (id, pos) => {
    setSaved((s) => {
      const next = { ...s, [id]: pos };
      localStorage.setItem(LAYOUT_KEY, JSON.stringify(next));
      return next;
    });
  };
  const toFront = (id) => setOrder((o) => [...o.filter((x) => x !== id), id]);
  const resetLayout = () => {
    localStorage.removeItem(LAYOUT_KEY);
    setSaved({});
    setOrder(defs.map((w) => w.id));
  };

  // 창마다 제목과 내용. 내용이 비어 있으면 완성본에서는 창을 숨깁니다 (작업 중에는 채울 곳 안내가 보임)
  const contents = {
    about: {
      title: site.relationship.title,
      empty: !hasAbout,
      body: (
        <div className="rel-about">
          {names.length > 0 && (
            <p className="rel-about__names">
              {names.map((c, i) => (
                <span key={c.name} style={{ color: c.color }}>
                  {i > 0 && <i aria-hidden>×</i>}
                  {c.name}
                </span>
              ))}
            </p>
          )}
          {r.title && <h1 className="rel-about__title">{r.title}</h1>}
          {r.subtitle && <p className="rel-about__sub">{r.subtitle}</p>}
          {r.intro && <p className="rel-about__intro">{r.intro}</p>}
          {r.keywords?.length > 0 && (
            <ul className="profile__tags">
              {r.keywords.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          )}
          {!hasAbout && <DevNote>relationship.js 의 title, intro, keywords 를 채우면 여기에 나옵니다.</DevNote>}
        </div>
      ),
    },
    thoughts: {
      title: site.relationship.thoughtsTitle,
      empty: thoughts.length === 0,
      body: (
        <div className="rel-thoughts">
          {thoughts.map((t, i) => {
            const from = characters[t.from] || {};
            const to = characters[t.to] || {};
            return (
              <div className="thought" key={i}>
                <div className="thought__face">
                  <Portrait id={t.from} />
                </div>
                <div>
                  <p className="thought__who">{fill(site.relationship.thoughtTitle, { from: from.name, to: to.name })}</p>
                  <p className="thought__text">{t.text}</p>
                </div>
              </div>
            );
          })}
          {thoughts.length === 0 && <DevNote>relationship.js › thoughts 의 text 를 채우면 여기에 나옵니다.</DevNote>}
        </div>
      ),
    },
    episodes: {
      title: ep?.title ? `${site.relationship.episodesTitle} — ${ep.title}` : site.relationship.episodesTitle,
      empty: episodes.length === 0,
      body: (
        <div className="rel-episode">
          {episodes.length > 1 && (
            <ol className="rel-episode__tabs">
              {episodes.map((e, i) => (
                <li key={i}>
                  <button type="button" className={`cmd cmd--small ${i === index ? 'is-on' : ''}`} onClick={() => setIndex(i)}>
                    {e.title || i + 1}
                  </button>
                </li>
              ))}
            </ol>
          )}
          <div className="rel-episode__scroll" key={index}>
            {(ep?.illustration || r.heroImage) && <SafeImage src={ep?.illustration || r.heroImage} className="rel-episode__img" alt="" />}
            {ep?.text && <p className="episode__body">{ep.text}</p>}
            {ep?.dialogue?.map((d, j) => (
              <p key={j} className="episode__line">
                <b style={{ color: characters[d.speaker]?.color }}>【{characters[d.speaker]?.name ?? d.speaker}】</b>
                {d.text}
              </p>
            ))}
            {!ep?.text && !ep?.dialogue?.length && <DevNote>relationship.js › episodes 에 text 와 dialogue 를 적으세요.</DevNote>}
          </div>
        </div>
      ),
    },
  };

  return (
    <div className="screen rel-desk">
      <div className="rel-desk__bg">
        <SceneBackground id={site.relationship.background} />
      </div>

      <DesktopPets pets={r.pets} meet={r.meet} />

      <div className="rel-desk__windows">
        {defs.map((w) => {
          const c = contents[w.id];
          if (!c || (c.empty && !import.meta.env.DEV)) return null;
          const pos = saved[w.id] || {};
          return (
            <FloatWindow
              key={w.id}
              title={c.title}
              rect={{ x: pos.x ?? w.x, y: pos.y ?? w.y, w: w.w, h: w.h }}
              z={10 + order.indexOf(w.id)}
              movable={movable}
              onMove={(p) => moveWindow(w.id, p)}
              onFocus={() => toFront(w.id)}
              scroll
              pad
            >
              {c.body}
            </FloatWindow>
          );
        })}
      </div>

      {movable && Object.keys(saved).length > 0 && (
        <button type="button" className="cmd cmd--small rel-desk__reset" onClick={resetLayout}>
          {site.relationship.resetLayout}
        </button>
      )}
    </div>
  );
}
