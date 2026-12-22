import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';
import Portrait from '../components/character/Portrait.jsx';
import Panel from '../components/common/Panel.jsx';

/** 캐릭터 소개 — characters.js 에 등록된 순서대로 목록이 생깁니다. ↑↓ 키로도 고를 수 있습니다. */
export default function CharactersPage() {
  const ids = Object.keys(characters);
  const [activeId, setActiveId] = useState(ids[0]);
  const [expression, setExpression] = useState(null);
  const c = characters[activeId] || {};
  const p = c.profile || {};
  const expressions = Object.keys(c.standing || {});
  const exp = expression || c.defaultExpression;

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
    <div className="screen chars-screen" style={{ '--accent': c.color }}>
      <aside className="chars-screen__side">
        <Panel title={site.characters.title} pad>
          <ol className="pick-list">
            {ids.map((id, i) => (
              <li key={id}>
                <button
                  type="button"
                  className={`pick-list__item ${id === activeId ? 'is-current' : ''}`}
                  onClick={() => select(id)}
                >
                  <span className="pick-list__cursor">▶</span>
                  <span>
                    {i + 1}. {characters[id].name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title={c.name} className="chars-screen__face">
          <Portrait id={activeId} expression={exp} />
        </Panel>
      </aside>

      <Panel title={c.nameEn || c.name} extra={exp} className="chars-screen__scene">
        <OceanBackground id={site.characters.background} />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            className="chars-screen__standing"
            style={{ '--scale': Math.min(c.scale ?? 1, 1.1) }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35 }}
          >
            <CharacterStanding id={activeId} expression={expression || undefined} image={!expression ? p.image : undefined} />
          </motion.div>
        </AnimatePresence>
        {expressions.length > 1 && (
          <div className="chars-screen__expressions">
            <span>{site.characters.expressionLabel}</span>
            {expressions.map((e) => (
              <button type="button" key={e} className={`cmd cmd--small ${exp === e ? 'is-on' : ''}`} onClick={() => setExpression(e)}>
                {e}
              </button>
            ))}
          </div>
        )}
      </Panel>

      <Panel title={site.characters.profileTitle} scroll pad className="chars-screen__profile">
        <motion.div key={activeId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <p className="profile__en">{c.nameEn}</p>
          <h1 className="profile__name">{c.fullName || c.name}</h1>
          {p.catchphrase && <p className="profile__quote">「{p.catchphrase}」</p>}

          {p.fields?.length > 0 && (
            <table className="profile__table">
              <tbody>
                {p.fields.map((f) => (
                  <tr key={f.label}>
                    <th>{f.label}</th>
                    <td>{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {p.description && <p className="profile__desc">{p.description}</p>}

          {p.traits?.length > 0 && (
            <>
              <p className="profile__label">■ {site.characters.traitsLabel}</p>
              <ul className="profile__traits">
                {p.traits.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          )}

          {p.relation?.length > 0 && (
            <>
              <p className="profile__label">■ {site.characters.relationLabel}</p>
              {p.relation.map((r) => (
                <p key={r.target} className="profile__relation" style={{ '--c': characters[r.target]?.color }}>
                  <b>→ {characters[r.target]?.name ?? r.target}</b> {r.text}
                </p>
              ))}
            </>
          )}
        </motion.div>
      </Panel>
    </div>
  );
}
