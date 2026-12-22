import { useState } from 'react';
import { relationship } from '../data/relationship.js';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';
import Portrait from '../components/character/Portrait.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';
import DevNote from '../components/common/DevNote.jsx';

/** '{from}의 시선' 같은 문구의 {from} 자리에 실제 이름을 넣습니다. */
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

/** 관계 화면. 내용은 src/data/relationship.js 에서 바꿉니다. 비어 있는 항목은 자리째 숨깁니다. */
export default function RelationshipPage() {
  const r = relationship;
  const [leftId, rightId] = r.pair || [];
  const episodes = r.episodes || [];
  const thoughts = (r.thoughts || []).filter((t) => t.text).slice(0, 2);
  const [index, setIndex] = useState(0);
  const ep = episodes[index];
  const names = [leftId, rightId].map((id) => characters[id]).filter(Boolean);
  const hasAbout = r.title || r.subtitle || r.intro || r.keywords?.length;

  return (
    <div className={`screen rel-screen ${thoughts.length ? '' : 'rel-screen--no-thoughts'}`}>
      <aside className="rel-screen__side">
        <Panel title={site.relationship.title} scroll pad className="rel-screen__about">
          <p className="rel-about__names">
            {names.map((c, i) => (
              <span key={c.name} style={{ color: c.color }}>
                {i > 0 && <i aria-hidden>×</i>}
                {c.name}
              </span>
            ))}
          </p>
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
        </Panel>

        {episodes.length > 0 && (
          <Panel title={site.relationship.episodesTitle} pad className="rel-screen__index">
            <ol className="pick-list">
              {episodes.map((e, i) => (
                <li key={i}>
                  <button type="button" className={`pick-list__item ${i === index ? 'is-current' : ''}`} onClick={() => setIndex(i)}>
                    <span className="pick-list__cursor" aria-hidden>▶</span>
                    <span>{e.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </Panel>
        )}
      </aside>

      {thoughts.length > 0 && (
        <div className="rel-screen__thoughts">
          {thoughts.map((t, i) => {
            const from = characters[t.from] || {};
            const to = characters[t.to] || {};
            return (
              <Panel key={i} title={fill(site.relationship.thoughtTitle, { from: from.name, to: to.name })} className="thought">
                <div className="thought__inner">
                  <div className="thought__face">
                    <Portrait id={t.from} />
                  </div>
                  <p className="thought__text">{t.text}</p>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      <Panel title={ep?.title || r.title} className="rel-screen__episode">
        <div className="episode" key={index}>
          <div className="episode__visual">
            <SceneBackground id={site.relationship.background} />
            <SafeImage
              src={ep?.illustration || r.heroImage}
              className="episode__img"
              alt=""
              fallback={
                <div className="episode__pair">
                  <CharacterStanding id={leftId} />
                  <CharacterStanding id={rightId} />
                </div>
              }
            />
          </div>
          <div className="episode__text">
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
      </Panel>
    </div>
  );
}
