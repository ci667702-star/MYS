import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';
import { settings } from '../../data/settings.js';

/*
 * 다른 화면으로 갈 때, 픽셀 하트가 와다다 붙어서 화면을 덮었다가 우수수 떨어지며 새 화면이 드러나는 전환.
 * 하트가 화면을 다 덮은 순간에 화면이 바뀝니다.
 * 시간은 settings.js 의 transition.pageCurtain 입니다.
 * settings.js 의 reducedMotion 을 true 로 적은 경우에만 하트 대신 조용히 덮였다 걷힙니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 색이나 크기를 바꾸고 싶으면 아래 숫자만 고치세요)
 */

const GAP = 64; // 하트 사이 간격 (화면 점). 작을수록 하트가 더 빽빽함
const PIXEL = 8; // 하트 픽셀 한 칸 크기. 하트 크기 = 13칸 × PIXEL
const COVER = '#ff9cc2'; // 하트가 다 붙었을 때 틈을 메우는 색

// 하트 색 묶음: [테두리, 속, 그림자, 반짝임]. 하트마다 하나씩 골라 씁니다
const PALETTES = [
  ['#c8467e', '#ff8fb8', '#f0699d', '#fff2f7'],
  ['#c8467e', '#ffb3cf', '#ff8fb8', '#ffffff'],
  ['#a8386a', '#ff6fa3', '#e2528a', '#ffe3ee'],
];

/** 13×12 칸짜리 픽셀 하트 그림을 하나 만듭니다 */
function makeHeart([outline, fill, shade, shine]) {
  const W = 13;
  const H = 12;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  // 하트 모양 안쪽인지: (x²+y²-1)³ - x²y³ ≤ 0
  const inside = (i, j) => {
    if (i < 0 || j < 0 || i >= W || j >= H) return false;
    const x = ((i + 0.5) / W - 0.5) * 2.6;
    const y = (0.5 - (j + 0.5) / H) * 2.5 + 0.25;
    return (x * x + y * y - 1) ** 3 - x * x * y ** 3 <= 0;
  };
  for (let j = 0; j < H; j += 1) {
    for (let i = 0; i < W; i += 1) {
      if (!inside(i, j)) continue;
      const edge = !inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1);
      let col = fill;
      if (edge) col = outline;
      else if (!inside(i + 1, j + 1) || !inside(i + 2, j + 1)) col = shade; // 오른쪽 아래 그림자
      g.fillStyle = col;
      g.fillRect(i, j, 1, 1);
    }
  }
  // 왼쪽 위 반짝임
  g.fillStyle = shine;
  g.fillRect(3, 3, 2, 1);
  g.fillRect(2, 4, 1, 1);
  return c;
}

const rand = (a, b) => a + Math.random() * (b - a);

/** 화면을 덮을 하트 자리들을 만듭니다 (줄마다 반 칸씩 엇갈리게) */
function makeHearts(w, h, sprites) {
  const list = [];
  for (let row = -1; row * GAP < h + GAP; row += 1) {
    const shift = row % 2 ? GAP / 2 : 0;
    for (let x = -GAP; x < w + GAP; x += GAP) {
      list.push({
        x: x + shift + rand(-6, 6),
        y: row * GAP + rand(-6, 6),
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
        inAt: rand(0, 0.62), // 붙기 시작하는 때 (덮는 시간 중 비율)
        outAt: rand(0, 0.45), // 떨어지기 시작하는 때
        vx: rand(-160, 160), // 떨어질 때 옆으로 튀는 정도
        spin: rand(-0.5, 0.5),
      });
    }
  }
  // 붙는 순서대로 그려야 나중에 붙은 하트가 위에 옵니다
  return list.sort((a, b) => a.inAt - b.inAt);
}

// 톡 튀어나오는 크기 변화 (살짝 커졌다가 제자리)
const pop = (u) => {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;
};

export default function PageCurtain() {
  const { covering, curtainDuration } = useTransition();
  const half = curtainDuration / 2;

  if (settings.reducedMotion === true) {
    // 움직임을 끈 경우: 그냥 덮었다 걷힙니다
    return (
      <AnimatePresence>
        {covering && (
          <motion.div
            className="page-hearts page-hearts__plain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: half / 1000 }}
            aria-hidden
          />
        )}
      </AnimatePresence>
    );
  }
  return <HeartCanvas covering={covering} half={half} />;
}

function HeartCanvas({ covering, half }) {
  const canvas = useRef(null);
  const [visible, setVisible] = useState(false);
  const phase = useRef({ name: 'in', since: 0 });

  // 덮기 시작하면 보이게, 걷기 시작하면 떨어뜨리기. 다 떨어질 시간이 지나면 치웁니다
  useEffect(() => {
    phase.current = { name: covering ? 'in' : 'out', since: performance.now() };
    if (covering) {
      setVisible(true);
      return undefined;
    }
    const id = setTimeout(() => setVisible(false), half * 1.6);
    return () => clearTimeout(id);
  }, [covering, half]);

  useEffect(() => {
    if (!visible) return undefined;
    const el = canvas.current;
    const w = el.parentElement.offsetWidth;
    const h = el.parentElement.offsetHeight;
    el.width = w;
    el.height = h;
    const g = el.getContext('2d');
    g.imageSmoothingEnabled = false;
    const hearts = makeHearts(w, h, PALETTES.map(makeHeart));
    const size = 13 * PIXEL;
    let raf = 0;

    const tick = (now) => {
      const { name, since } = phase.current;
      const u = (now - since) / half; // 지금 단계가 얼마나 지났는지 (덮는 시간 = 1)
      g.clearRect(0, 0, w, h);

      // 하트가 다 붙은 뒤에는 틈을 메워서 뒤 화면이 안 보이게
      if (name === 'in' && u > 0.92) {
        g.fillStyle = COVER;
        g.fillRect(0, 0, w, h);
      }

      for (const t of hearts) {
        let scale = 1;
        let dx = 0;
        let dy = 0;
        let rot = 0;
        if (name === 'in') {
          scale = pop((u - t.inAt) / 0.3);
          if (scale === 0) continue;
        } else {
          const f = Math.max(0, u - t.outAt); // 떨어진 시간
          dy = (-0.5 * f + 7 * f * f) * h; // 살짝 튀어 올랐다가 뚝 떨어짐
          dx = t.vx * f;
          rot = t.spin * f * 3;
          if (t.y + dy > h + size) continue;
        }
        const s = size * scale;
        g.save();
        g.translate(t.x + dx, t.y + dy);
        if (rot) g.rotate(rot);
        g.drawImage(t.sprite, -s / 2, -s / 2, s, s);
        g.restore();
      }

      if (name === 'out' && u > 1.5) {
        setVisible(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, half]);

  if (!visible) return null;
  return (
    <div className="page-hearts" aria-hidden>
      <canvas ref={canvas} className="page-hearts__canvas" />
    </div>
  );
}
