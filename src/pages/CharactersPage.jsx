import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';

const ease = [0.2, 0.7, 0.2, 1];

/** 캐릭터 소개 — characters.js 에 등록된 순서대로 탭이 생깁니다. */
export default function CharactersPage() {
  const ids = Object.keys(characters);
  const [activeId, setActiveId] = useState(ids[0]);
  const [expression, setExpression] = useState(null);
  const c = characters[activeId] || {};
  const p = c.profile || {};
  const expressions = Object.keys(c.standing || {});

  const select = (id) => {
    setActiveId(id);
    setExpression(null);
  };

  return (
    <main className="characters-page" style={{ '--accent': c.color }}>
      <div className="page-bg">
        <OceanBackground id={site.characters.background} />
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeId}
          className="char-profile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <motion.p
            className="char-profile__bg-name"
            aria-hidden
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.6, ease }}
          >
            {c.nameEn || c.name}
          </motion.p>

          <motion.div
            className="char-profile__visual"
            style={{ '--scale': Math.min(c.scale ?? 1, 1) }}
            initial={{ opacity: 0, x: -60, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease }}
          >
            <div className="char-profile__halo" aria-hidden />
            <CharacterStanding
              id={activeId}
              expression={expression || undefined}
              image={!expression ? p.image : undefined}
            />
          </motion.div>

          <div className="char-profile__info">
            <motion.p className="char-profile__en" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              {c.nameEn}
            </motion.p>
            <motion.h1 className="char-profile__name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9, ease }}>
              {c.fullName || c.name}
            </motion.h1>
            {p.catchphrase && (
              <motion.blockquote className="char-profile__quote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
                “{p.catchphrase}”
              </motion.blockquote>
            )}
            {p.description && (
              <motion.p className="char-profile__desc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
                {p.description}
              </motion.p>
            )}

            {p.fields?.length > 0 && (
              <dl className="char-profile__fields">
                {p.fields.map((f, i) => (
                  <motion.div key={f.label} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.07, duration: 0.6 }}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </motion.div>
                ))}
              </dl>
            )}

            {p.traits?.length > 0 && (
              <motion.ul className="char-profile__traits" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
                {p.traits.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </motion.ul>
            )}

            {p.relation?.length > 0 && (
              <motion.div className="char-profile__relations" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                {p.relation.map((r) => (
                  <p key={r.target} style={{ '--c': characters[r.target]?.color }}>
                    <span>→ {characters[r.target]?.name ?? r.target}</span>
                    {r.text}
                  </p>
                ))}
              </motion.div>
            )}

            {expressions.length > 1 && (
              <motion.div className="char-profile__expressions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
                <span className="char-profile__label">{site.characters.expressionLabel}</span>
                {expressions.map((e) => (
                  <button
                    type="button"
                    key={e}
                    className={(expression || c.defaultExpression) === e ? 'is-active' : ''}
                    onClick={() => setExpression(e)}
                  >
                    {e}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.section>
      </AnimatePresence>

      <nav className="char-select" aria-label={site.characters.title}>
        {ids.map((id, i) => (
          <button
            type="button"
            key={id}
            className={`char-select__item ${id === activeId ? 'is-active' : ''}`}
            style={{ '--c': characters[id].color }}
            onClick={() => select(id)}
          >
            <span className="char-select__no">{String(i + 1).padStart(2, '0')}</span>
            <span className="char-select__name">{characters[id].name}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
