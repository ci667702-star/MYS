import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';
import Portrait from '../components/character/Portrait.jsx';
import Panel from '../components/common/Panel.jsx';
import DevNote from '../components/common/DevNote.jsx';

/** 인물 화면. src/data/characters.js 에 적힌 순서대로 목록이 생깁니다. 키보드 ↑↓ 로도 고를 수 있습니다. */
export default function CharactersPage() {
  const ids = Object.keys(characters);
  const [activeId, setActiveId] = useState(ids[0]);
  const [expression, setExpression] = useState(null);
  const c = characters[activeId] || {};
  const p = c.profile || {};
  const expressions = Object.keys(c.standing || {});
  const exp = expression || c.defaultExpression;
  const fields = (p.fields || []).filter((f) => f.value);
  const empty = !p.quote && !p.description && !fields.length && !p.tags?.length && !p.relation?.length;

  const select = (id) => {
    setActiveId(id);
    setExpression(null);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey) return;
      const i = ids.indexOf(activeId);
      if (e.key === 'ArrowDown') select(ids[(i + 1) % ids.length]);
      else if (e.key === 'ArrowUp') select(ids[(i - 1 + ids.length) % ids.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="screen chars-screen">
      <aside className="chars-screen__side">
        <Panel title={site.characters.title} pad>
          <ol className="pick-list">
            {ids.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  className={`pick-list__item ${id === activeId ? 'is-current' : ''}`}
                  onClick={() => select(id)}
                >
                  <span className="pick-list__cursor" aria-hidden>▶</span>
                  <span>{characters[id].name}</span>
                </button>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title={c.name} className="chars-screen__face">
          <Portrait id={activeId} expression={exp} />
        </Panel>
      </aside>

      <Panel title={c.name} extra={expressions.length > 1 ? exp : undefined} className="chars-screen__scene">
        <SceneBackground id={site.characters.background} />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            className="chars-screen__standing"
            style={{ '--scale': Math.min(c.scale ?? 1, 1.1) }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CharacterStanding id={activeId} expression={expression || undefined} image={!expression ? p.image : undefined} />
          </motion.div>
        </AnimatePresence>
        {expressions.length > 1 && (
          <div className="chars-screen__expressions" role="group" aria-label={site.characters.expressionLabel}>
            {expressions.map((e) => (
              <button type="button" key={e} className={`cmd cmd--small ${exp === e ? 'is-on' : ''}`} aria-pressed={exp === e} onClick={() => setExpression(e)}>
                {e}
              </button>
            ))}
          </div>
        )}
      </Panel>

      <Panel title={site.characters.profileTitle} scroll pad className="chars-screen__profile">
        <div key={activeId}>
          <h1 className="profile__name" style={{ color: c.color }}>
            {c.fullName || c.name}
          </h1>
          {c.subName && <p className="profile__sub">{c.subName}</p>}
          {p.quote && <p className="profile__quote">「{p.quote}」</p>}

          {fields.length > 0 && (
            <table className="profile__table">
              <tbody>
                {fields.map((f) => (
                  <tr key={f.label}>
                    <th>{f.label}</th>
                    <td>{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {p.description && <p className="profile__desc">{p.description}</p>}

          {p.tags?.length > 0 && (
            <section className="profile__block">
              <h2>{site.characters.traitsLabel}</h2>
              <ul className="profile__tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {p.relation?.length > 0 && (
            <section className="profile__block">
              <h2>{site.characters.relationLabel}</h2>
              <dl className="profile__relation">
                {p.relation.map((r) => (
                  <div key={r.target}>
                    <dt style={{ color: characters[r.target]?.color }}>{characters[r.target]?.name ?? r.target}</dt>
                    <dd>{r.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {empty && <DevNote>characters.js › {activeId} › profile 을 채우면 여기에 소개가 나옵니다.</DevNote>}
        </div>
      </Panel>
    </div>
  );
}
