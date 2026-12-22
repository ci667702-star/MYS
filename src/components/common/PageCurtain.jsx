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

const GAP = 60; // 하트 사이 간격 (화면 점). 작을수록 하트가 더 빽빽함
const PIXELS = [4, 5, 6, 7, 8, 9, 10]; // 하트 픽셀 한 칸 크기 후보. 하트마다 하나를 골라 크기가 제각각
const COVER = '#ff9cc2'; // 하트가 다 붙었을 때 틈을 메우는 색

// 하트 색 묶음: [테두리, 속, 그림자, 반짝임]. 하트마다 하나씩 골라 씁니다
const PALETTES = [
  ['#c8467e', '#ff8fb8', '#f0699d', '#fff2f7'], // 분홍
  ['#d0608f', '#ffc2d8', '#ff9cc2', '#ffffff'], // 연분홍
  ['#a32863', '#ff5c9a', '#e03f80', '#ffd6e6'], // 진분홍
  ['#9e1f3c', '#ff4d6d', '#d92f52', '#ffd0d8'], // 빨강
  ['#b8484a', '#ff8a80', '#ec6a63', '#fff0ea'], // 산호
  ['#c0705a', '#ffc2a8', '#ffa585', '#fff6f0'], // 복숭아
  ['#7d58a8', '#c9a8f0', '#a985dc', '#f6efff'], // 연보라
  ['#6a3d8f', '#b07ae0', '#9159c6', '#efe2ff'], // 보라
  ['#c98aa8', '#fff4f8', '#ffd9e7', '#ffffff'], // 하양
];

// 하트 모양 (# 이 하트). 테두리는 이 둘레에 자동으로 한 칸 붙습니다
const SHAPE = [
  '.##...##.',
  '####.####',
  '#########',
  '#########',
  '.#######.',
  '..#####..',
  '...###...',
  '....#....',
];

/** 픽셀 하트 그림을 하나 만듭니다 (테두리 포함 11×10 칸) */
function makeHeart([outline, fill, shade, shine]) {
  const W = SHAPE[0].length + 2;
  const H = SHAPE.length + 2;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const inside = (i, j) => SHAPE[j - 1]?.[i - 1] === '#';
  const dot = (i, j, col) => {
    g.fillStyle = col;
    g.fillRect(i, j, 1, 1);
  };
  for (let j = 0; j < H; j += 1) {
    for (let i = 0; i < W; i += 1) {
      if (inside(i, j)) {
        // 오른쪽·아래가 바깥이면 그림자
        dot(i, j, !inside(i + 1, j) || !inside(i, j + 1) ? shade : fill);
      } else if (inside(i - 1, j) || inside(i + 1, j) || inside(i, j - 1) || inside(i, j + 1)) {
        dot(i, j, outline);
      }
    }
  }
  // 왼쪽 위 볼록한 곳의 반짝임
  dot(2, 2, shine);
  dot(3, 2, shine);
  dot(2, 3, shine);
  return c;
}

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** 화면을 덮을 하트 자리들을 만듭니다 (줄마다 엇갈리고, 자리·크기·기울기는 제각각) */
function makeHearts(w, h, sprites) {
  const list = [];
  const add = (x, y, px) =>
    list.push({
      x,
      y,
      px,
      tilt: rand(-0.35, 0.35), // 붙어 있을 때 기울기
      sprite: pick(sprites),
      inAt: rand(0, 0.62), // 붙기 시작하는 때 (덮는 시간 중 비율)
      outAt: rand(0, 0.45), // 떨어지기 시작하는 때
      vx: rand(-180, 180), // 떨어질 때 옆으로 튀는 정도
      spin: rand(-0.6, 0.6),
    });
  for (let row = -1; row * GAP < h + GAP; row += 1) {
    const shift = row % 2 ? GAP / 2 : 0;
    for (let x = -GAP; x < w + GAP; x += GAP) {
      add(x + shift + rand(-18, 18), row * GAP + rand(-18, 18), pick(PIXELS));
    }
  }
  // 작은 하트를 사이사이에 더 뿌림
  for (let k = 0; k < (w * h) / 9000; k += 1) add(rand(0, w), rand(0, h), pick([3, 4, 5]));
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
          if (t.y + dy > h + 120) continue;
        }
        const sw = t.sprite.width * t.px * scale;
        const sh = t.sprite.height * t.px * scale;
        g.save();
        g.translate(t.x + dx, t.y + dy);
        g.rotate(t.tilt + rot);
        g.drawImage(t.sprite, -sw / 2, -sh / 2, sw, sh);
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
