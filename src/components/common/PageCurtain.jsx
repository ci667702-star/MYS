import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';
import { settings } from '../../data/settings.js';

/*
 * 다른 화면으로 갈 때, 바닷물이 아래에서 밀려와 화면을 덮었다가 다시 빠져나가는 픽셀 파도.
 * 물이 화면을 다 덮은 순간에 화면이 바뀝니다.
 * 물 앞쪽에는 하얀 물거품 테두리가 있고, 그 뒤로 그물처럼 얽힌 거품, 더 뒤로는 줄무늬가 반짝이는 물이 이어집니다.
 * 시간은 settings.js 의 transition.pageCurtain 입니다.
 * settings.js 의 reducedMotion 을 true 로 적은 경우에만 파도 대신 조용히 덮였다 걷힙니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 색이나 크기를 바꾸고 싶으면 아래 숫자만 고치세요)
 */

const CELL = 8; // 픽셀 한 칸 크기 (화면 점). 클수록 더 굵은 픽셀
const FOAM_BAND = 24; // 물거품 그물이 이어지는 깊이 (칸)

// 색 (참고 그림의 바다색)
const COLORS = {
  wet: '#c9cbe8', // 물 바로 앞의 젖은 자리
  foam: '#f2fbfa', // 하얀 물거품
  foamShade: '#a7b5e3', // 물거품 그림자
  shallow: '#b8b6de', // 얕은 물 (거품 사이)
  shallow2: '#a9b9de',
  water: '#8fc6c9', // 바닷물
  waterDark: '#7db5c1',
  streak: '#b0dcd8', // 물 위 밝은 줄
  streak2: '#9db0dd', // 물 위 보랏빛 줄
};

// '#rrggbb' → 그림판에 바로 쓰는 숫자 (불투명)
const rgba = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (0xff << 24) | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16);
};
const C = Object.fromEntries(Object.entries(COLORS).map(([k, v]) => [k, rgba(v)]));

// 칸마다 정해진 0~1 사이 값 (매번 같은 자리에 같은 무늬가 나오도록)
const hash = (i, j) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** 한 장면을 그립니다. p: 0(물 없음) ~ 1(화면을 다 덮음), t: 흐른 시간(초) */
function paint(ctx, img, w, h, p, t) {
  const px = new Uint32Array(img.data.buffer);
  const start = h + 14; // p=0 일 때 물 앞쪽 위치 (화면 아래 밖)
  const end = -FOAM_BAND - 22; // p=1 일 때 (화면 위 밖, 거품까지 다 지나감)
  const base = start + (end - start) * p;

  // 밀려오는 동안 물이 앞뒤로 출렁임 (밀렸다 살짝 물러났다)
  const surge = Math.sin(t * 5.5) * 2.5 * Math.min(1, p * 4, (1 - p) * 4 + 0.2);

  for (let x = 0; x < w; x += 1) {
    // 물 앞쪽 선: 비스듬하고, 둥근 물결 자락들이 옆으로 흘러가며 부풀었다 가라앉음
    const front =
      base +
      surge +
      (x - w / 2) * 0.08 -
      Math.abs(Math.sin(x * 0.045 + t * 1.3)) * (6 + Math.sin(t * 2.1 + x * 0.02) * 2.5) -
      Math.sin(x * 0.11 - t * 2.4) * 2 -
      Math.sin(x * 0.27 + t * 3.1) * 0.8;
    // 하얀 테두리 두께: 2~4칸, 자리마다 조금씩 다름
    const edge = 2 + Math.round((Math.sin(x * 0.3 + t) + 1) * 0.6 + hash(x, 3) * 0.6);

    for (let y = 0; y < h; y += 1) {
      const d = y - front; // 물 앞쪽에서 얼마나 안쪽인지 (칸)
      let c = 0;
      if (d < -2) c = 0;
      else if (d < 0) c = (x + y) % 2 === 0 && d > -1.5 ? C.wet : 0; // 젖은 자리: 체크무늬
      else if (d < edge) c = C.foam;
      else if (d < edge + 1) c = C.foamShade;
      else if (d < FOAM_BAND) {
        // 거품 그물: 두 겹의 물결 무늬가 겹치는 곳이 하얀 줄이 됨. 물과 함께 움직이도록 d 로 계산
        const fade = 1 - (d - edge) / (FOAM_BAND - edge); // 앞쪽일수록 1
        const n1 = Math.abs(Math.sin(x * 0.28 + d * 0.22 + 0.7) + Math.sin(d * 0.45 - x * 0.12));
        const n2 = Math.abs(Math.sin(x * 0.19 - d * 0.36 + 2.3) + Math.sin(d * 0.3 + x * 0.24 + 1.1));
        const line = Math.min(n1, n2);
        if (line < 0.12 + fade * 0.28) c = C.foam;
        else if (line < 0.24 + fade * 0.3) c = C.foamShade;
        else if (fade < 0.25) c = (x + y) % 2 === 0 ? C.water : C.shallow2; // 깊은 물로 넘어가는 체크무늬
        else c = hash(x >> 1, Math.floor(d) >> 1) > 0.8 ? C.shallow2 : C.shallow;
      } else {
        // 바닷물: 물결 따라 위아래로 출렁이는 줄. 줄마다 옆으로 흐르고, 반짝였다 사라짐
        const wy = y + Math.sin(x * 0.12 + t * 3.2) * 1.4 + Math.sin(x * 0.05 - t * 1.8) * 1.6;
        const row = Math.floor(wy);
        const dir = row % 2 ? 1 : -1;
        const len = 9;
        const seg = Math.floor((x + dir * t * (8 + (row % 3) * 3)) / len);
        const blink = Math.floor(t * 2.5 + hash(seg, row) * 4); // 줄마다 다른 때에 바뀜
        const r = hash(seg + blink * 31, row);
        if (r > 0.92) c = C.streak;
        else if (r > 0.87) c = C.streak2;
        else if (hash(Math.floor((x - t * 4) / 14), row >> 1) > 0.87) c = C.waterDark;
        else c = C.water;
      }
      px[y * w + x] = c;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export default function PageCurtain() {
  const { covering, curtainDuration } = useTransition();
  const plain = settings.reducedMotion === true;
  const half = curtainDuration / 2;

  if (plain) {
    // 움직임을 끈 경우: 그냥 덮었다 걷힙니다
    return (
      <AnimatePresence>
        {covering && (
          <motion.div
            className="page-wave page-wave__plain"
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
  return <WaveCanvas covering={covering} half={half} />;
}

function WaveCanvas({ covering, half }) {
  const canvas = useRef(null);
  const state = useRef({ p: 0, raf: 0, last: 0, t: 0 });
  const [visible, setVisible] = useState(false);
  // 그리는 중에 covering 값이 바뀌어도 최신 값을 읽도록
  const coveringRef = useRef(covering);
  coveringRef.current = covering;

  // 덮기 시작하면 보이게. 다 빠질 시간이 지났는데도 남아 있으면 (탭이 멈춰 그림이 늦을 때) 치웁니다
  useEffect(() => {
    if (covering) {
      setVisible(true);
      return undefined;
    }
    const id = setTimeout(() => {
      state.current.p = 0;
      setVisible(false);
    }, half + 200);
    return () => clearTimeout(id);
  }, [covering, half]);

  useEffect(() => {
    if (!visible) return undefined;
    const el = canvas.current;
    const w = Math.ceil(el.parentElement.offsetWidth / CELL);
    const h = Math.ceil(el.parentElement.offsetHeight / CELL);
    el.width = w;
    el.height = h;
    const ctx = el.getContext('2d');
    const img = ctx.createImageData(w, h);
    const s = state.current;
    s.last = performance.now();

    const tick = (now) => {
      const dt = now - s.last; // 그림이 늦게 그려져도 흐른 시간만큼 바로 따라잡음
      s.last = now;
      s.t += dt / 1000;
      const target = coveringRef.current ? 1 : 0;
      const step = dt / half;
      s.p = target > s.p ? Math.min(1, s.p + step) : Math.max(0, s.p - step);
      // 시작과 끝은 천천히, 중간은 빠르게
      const eased = s.p * s.p * (3 - 2 * s.p);
      paint(ctx, img, w, h, eased, s.t);
      if (target === 0 && s.p === 0) {
        setVisible(false);
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.raf);
  }, [visible, half]);

  if (!visible) return null;
  return (
    <div className="page-wave" aria-hidden>
      <canvas ref={canvas} className="page-wave__canvas" />
    </div>
  );
}
