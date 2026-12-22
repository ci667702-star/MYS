import { useMemo, useState } from 'react';
import { bottles, bottleAuthors } from '../data/memories.js';
import { site } from '../data/site.js';
import SceneBackground from '../components/effects/SceneBackground.jsx';
import Panel from '../components/common/Panel.jsx';
import Bottle from '../components/memories/Bottle.jsx';
import LetterModal from '../components/memories/LetterModal.jsx';
import { useArrowKeys } from '../hooks/useArrowKeys.js';

/** 편지 이름표로 0~1 사이 숫자를 만듭니다. 같은 이름표면 늘 같은 숫자라서, 새로고침해도 병이 같은 자리에 놓입니다. */
function seeded(str, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

/**
 * 병들을 화면에 고르게 흩어 놓을 자리를 정합니다.
 * memories.js 에서 position 을 직접 적은 병은 그 자리에 둡니다.
 * @param {Array<object>} list 지금 보일 병들
 * @returns {Array<{ x: number, y: number }>} 병마다의 자리 (왼쪽 위 0, 오른쪽 아래 100)
 */
function layoutBottles(list) {
  const cols = Math.min(4, Math.max(1, list.length));
  const rows = Math.ceil(list.length / cols);
  return list.map((b, i) => {
    if (b.position) return b.position;
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? list.length - row * cols : cols;
    const col = i % cols;
    const shift = row % 2 ? 0.25 : -0.05;
    const x = 10 + ((col + 0.5 + (inRow < cols ? 0 : shift)) / inRow) * 80 + (seeded(b.id, 1) - 0.5) * 7;
    const y = 34 + (rows > 1 ? (row / (rows - 1)) * 44 : 22) + (seeded(b.id, 2) - 0.5) * 8;
    return { x: Math.min(92, Math.max(8, x)), y };
  });
}

const fill = (tpl, n) => tpl.replace('{n}', n);

/** 편지 화면. 병과 편지 내용은 src/data/memories.js 에서 바꿉니다. */
export default function BottlesPage() {
  const [filter, setFilter] = useState('all');
  const [opened, setOpened] = useState(null);

  const visible = useMemo(() => (filter === 'all' ? bottles : bottles.filter((b) => b.author === filter)), [filter]);
  const positions = useMemo(() => layoutBottles(visible), [visible]);
  const filters = [['all', { label: site.bottles.allLabel }], ...Object.entries(bottleAuthors)];

  // ↑↓ 키로 보낸 사람 고르기 (편지 창이 열려 있을 때는 안 함)
  useArrowKeys(filters.map(([id]) => id), filter, setFilter, { enabled: !opened });

  return (
    <div className="screen bottles-screen">
      <Panel title={site.bottles.filterTitle} className="bottles-screen__side" pad>
        <ol className="pick-list">
          {filters.map(([id, a]) => {
            const count = id === 'all' ? bottles.length : bottles.filter((b) => b.author === id).length;
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`pick-list__item ${filter === id ? 'is-current' : ''}`}
                  onClick={() => setFilter(id)}
                >
                  <span className="pick-list__cursor" aria-hidden>▶</span>
                  <span className="pick-list__grow">{a.label}</span>
                  <span className="pick-list__count">{count}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="bottles-screen__hint">{visible.length ? site.bottles.hint : site.bottles.empty}</p>
      </Panel>

      <Panel title={site.bottles.title} extra={fill(site.bottles.countLabel, visible.length)} className="bottles-screen__scene">
        <SceneBackground id={site.bottles.background} />
        <div className="bottle-field" key={filter}>
          {visible.map((b, i) => (
            <Bottle key={b.id} bottle={b} index={i} position={positions[i]} onOpen={setOpened} />
          ))}
        </div>
      </Panel>

      <LetterModal bottle={opened} onClose={() => setOpened(null)} />
    </div>
  );
}
