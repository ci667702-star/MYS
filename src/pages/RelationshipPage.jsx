import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { relationship } from '../data/relationship.js';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';
import Portrait from '../components/character/Portrait.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Panel from '../components/common/Panel.jsx';

/** '{from} → {to}' 같은 틀에 이름을 채웁니다. */
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

/** 관계성 소개 — 내용은 data/relationship.js */
export default function RelationshipPage() {
  const r = relationship;
  const [leftId, rightId] = r.pair || [];
  const episodes = r.episodes || [];
  const [index, setIndex] = useState(0);
  const ep = episodes[index];

  return (
    <div className="screen rel-screen">
      <aside className="rel-screen__side">
        <Panel title={site.relationship.aboutTitle} scroll pad className="rel-screen__about">
          <p className="rel-about__names">
            <span style={{ color: characters[leftId]?.color }}>{characters[leftId]?.name}</span>
            <i> × </i>
            <span style={{ color: characters[rightId]?.color }}>{characters[rightId]?.name}</span>
          </p>
          <h1 className="rel-about__title">{r.title}</h1>
          <p className="rel-about__sub">{r.subtitle}</p>
          <p className="rel-about__intro">{r.intro}</p>
          {r.keywords?.length > 0 && (
            <ul className="profile__traits">
              {r.keywords.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title={site.relationship.episodesTitle} extra={`${episodes.length}`} pad className="rel-screen__index">
          <ol className="pick-list">
            {episodes.map((e, i) => (
              <li key={i}>
                <button type="button" className={`pick-list__item ${i === index ? 'is-current' : ''}`} onClick={() => setIndex(i)}>
                  <span className="pick-list__cursor">▶</span>
                  <span>
                    {e.label} {e.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Panel>
      </aside>

      <div className="rel-screen__thoughts">
        {(r.thoughts || []).slice(0, 2).map((t, i) => {
          const from = characters[t.from] || {};
          const to = characters[t.to] || {};
          return (
            <Panel key={i} title={fill(site.relationship.thoughtTitle, { from: from.name, to: to.name })} className="thought">
              <div className="thought__inner" style={{ '--c': from.color }}>
                <div className="thought__face">
                  <Portrait id={t.from} />
                </div>
                <p className="thought__text">{t.text}</p>
              </div>
            </Panel>
          );
        })}
      </div>

      <Panel title={ep ? `${ep.label} — ${ep.title}` : r.title} className="rel-screen__episode">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="episode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="episode__visual">
              {ep?.illustration ? (
                <SafeImage src={ep.illustration} className="episode__img" alt="" />
              ) : (
                <>
                  <OceanBackground id={site.relationship.background} />
                  {!ep?.illustration && (r.heroImage ? (
                    <SafeImage src={r.heroImage} className="episode__img" alt="" />
                  ) : (
                    <div className="episode__pair">
                      <CharacterStanding id={leftId} />
                      <CharacterStanding id={rightId} />
                    </div>
                  ))}
                </>
              )}
            </div>
            <div className="episode__text">
              {ep && (
                <>
                  <p className="episode__body">{ep.text}</p>
                  {ep.dialogue?.map((d, j) => (
                    <p key={j} className="episode__line" style={{ '--c': characters[d.speaker]?.color }}>
                      <b>【{characters[d.speaker]?.name ?? d.speaker}】</b>
                      {d.text}
                    </p>
                  ))}
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </Panel>
    </div>
  );
}
