import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { bottles, bottleAuthors } from '../data/memories.js';
import { site } from '../data/site.js';
import OceanBackground from '../components/effects/OceanBackground.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Bottle from '../components/memories/Bottle.jsx';
import LetterModal from '../components/memories/LetterModal.jsx';

/** 문자열로 0~1 사이의 고정된 난수를 만듭니다 (새로고침해도 병 위치가 같도록). */
function seeded(str, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

/**
 * 병 위치를 자동으로 계산합니다. position 이 적힌 병은 그 값을 그대로 씁니다.
 * @param {Array<object>} list 화면에 보일 병 목록
 * @returns {Array<{ x: number, y: number }>}
 */
function layoutBottles(list) {
  const cols = Math.min(4, Math.max(1, list.length));
  const rows = Math.ceil(list.length / cols);
  return list.map((b, i) => {
    if (b.position) return b.position;
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? list.length - row * cols : cols; // 마지막 줄은 개수가 적을 수 있음
    const col = i % cols;
    const shift = row % 2 ? 0.25 : -0.05; // 줄마다 살짝 엇갈리게
    const x = 10 + ((col + 0.5 + (inRow < cols ? 0 : shift)) / inRow) * 80 + (seeded(b.id, 1) - 0.5) * 7;
    const y = 20 + (rows > 1 ? (row / (rows - 1)) * 50 : 26) + (seeded(b.id, 2) - 0.5) * 10;
    return { x: Math.min(92, Math.max(8, x)), y };
  });
}

/** 유리병 페이지 — 병 내용은 data/memories.js */
export default function BottlesPage() {
  const [filter, setFilter] = useState('all');
  const [opened, setOpened] = useState(null);

  const visible = useMemo(() => (filter === 'all' ? bottles : bottles.filter((b) => b.author === filter)), [filter]);
  const positions = useMemo(() => layoutBottles(visible), [visible]);

  return (
    <main className="bottles-page">
      <div className="page-bg">
        <OceanBackground id={site.bottles.background} />
      </div>

      <div className="bottles-page__head">
        <SectionTitle title={site.bottles.title} sub={site.bottles.sub} />
        <motion.div className="author-filter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          {[['all', { label: site.bottles.allLabel }], ...Object.entries(bottleAuthors)].map(([id, a]) => (
            <button
              type="button"
              key={id}
              className={`author-filter__btn ${filter === id ? 'is-active' : ''}`}
              style={{ '--c': a.glass || 'var(--c-foam)' }}
              onClick={() => setFilter(id)}
            >
              <i aria-hidden />
              {a.label}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="bottle-field" key={filter}>
        {visible.map((b, i) => (
          <Bottle key={b.id} bottle={b} index={i} position={positions[i]} onOpen={setOpened} />
        ))}
      </div>

      <LetterModal bottle={opened} onClose={() => setOpened(null)} />
    </main>
  );
}
