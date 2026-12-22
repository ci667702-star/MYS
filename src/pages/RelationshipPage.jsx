import { motion, useScroll, useTransform } from 'framer-motion';
import { relationship } from '../data/relationship.js';
import { characters } from '../data/characters.js';
import { site } from '../data/site.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import CharacterStanding from '../components/character/CharacterStanding.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import Reveal from '../components/common/Reveal.jsx';

/** 일러스트가 없을 때 쓰는 물결 액자 */
function IllustFrame({ src, label }) {
  return (
    <div className="illust-frame">
      <SafeImage src={src} alt="" className="illust-frame__img" fallback={<div className="illust-frame__empty">{label}</div>} />
    </div>
  );
}

/** 관계성 소개 — 내용은 data/relationship.js */
export default function RelationshipPage() {
  const r = relationship;
  const [leftId, rightId] = r.pair || [];
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], ['0%', '18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.2]);

  return (
    <main className="relation-page page-scroll">
      <div className="page-bg">
        <OceanBackground id={site.relationship.background} />
      </div>

      <section className="relation-hero">
        <motion.div className="relation-hero__visual" style={{ y: heroY, opacity: heroOpacity }}>
          {r.heroImage ? (
            <SafeImage src={r.heroImage} className="relation-hero__img" alt="" />
          ) : (
            <>
              <motion.div
                className="relation-hero__char relation-hero__char--left"
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              >
                <CharacterStanding id={leftId} />
              </motion.div>
              <motion.div
                className="relation-hero__char relation-hero__char--right"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
              >
                <CharacterStanding id={rightId} />
              </motion.div>
            </>
          )}
        </motion.div>
        <div className="relation-hero__text">
          <Reveal>
            <p className="relation-hero__names">
              <span style={{ color: characters[leftId]?.color }}>{characters[leftId]?.name}</span>
              <i aria-hidden>×</i>
              <span style={{ color: characters[rightId]?.color }}>{characters[rightId]?.name}</span>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="relation-hero__title">{r.title}</h1>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="relation-hero__sub">{r.subtitle}</p>
          </Reveal>
        </div>
        <span className="scroll-cue" aria-hidden />
      </section>

      <section className="relation-intro">
        <Reveal>
          <p className="relation-intro__text">{r.intro}</p>
        </Reveal>
        {r.keywords?.length > 0 && (
          <div className="relation-keywords" aria-label="keywords">
            <div className="relation-keywords__track">
              {[...r.keywords, ...r.keywords, ...r.keywords].map((k, i) => (
                <span key={i}>{k}</span>
              ))}
            </div>
          </div>
        )}
      </section>

      {r.thoughts?.length > 0 && (
        <section className="relation-thoughts">
          {r.thoughts.map((t, i) => {
            const from = characters[t.from] || {};
            const to = characters[t.to] || {};
            return (
              <Reveal key={i} delay={0.1} className={`thought thought--${i % 2 ? 'right' : 'left'}`}>
                <div className="thought__portrait" style={{ '--c': from.color }}>
                  <CharacterStanding id={t.from} />
                </div>
                <div className="thought__bubble" style={{ '--c': from.color }}>
                  <p className="thought__who">
                    {from.name} <span>→</span> {to.name}
                  </p>
                  <p className="thought__text">{t.text}</p>
                </div>
              </Reveal>
            );
          })}
        </section>
      )}

      <section className="relation-episodes">
        {(r.episodes || []).map((ep, i) => (
          <article key={i} className={`episode ${i % 2 ? 'episode--reverse' : ''}`}>
            <Reveal className="episode__visual" y={60}>
              <IllustFrame src={ep.illustration} label={ep.label} />
            </Reveal>
            <div className="episode__body">
              <Reveal>
                <p className="episode__label">{ep.label}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="episode__title">{ep.title}</h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="episode__text">{ep.text}</p>
              </Reveal>
              {ep.dialogue?.length > 0 && (
                <div className="episode__dialogue">
                  {ep.dialogue.map((d, j) => (
                    <Reveal key={j} delay={0.3 + j * 0.15} className="episode__line" style={{ '--c': characters[d.speaker]?.color }}>
                      <span>{characters[d.speaker]?.name ?? d.speaker}</span>
                      <p>{d.text}</p>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
