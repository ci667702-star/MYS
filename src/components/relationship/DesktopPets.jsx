import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { characters } from '../../data/characters.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import CharacterPlaceholder from '../character/CharacterPlaceholder.jsx';

/*
 * 관계 화면에서 바탕화면 위를 돌아다니는 캐릭터들 (데스크톱 펫).
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data/relationship.js 의 pets, meet 에서 바꿉니다)
 *
 *  - 천천히 걷다가 멈추고, 다시 다른 곳으로 걸어갑니다.
 *  - 마우스로 집어서 옮길 수 있습니다.
 *  - 누르면 lines 중 하나를 말풍선으로 말합니다.
 *  - 두 캐릭터가 가까이 붙으면 마주 보고 meet 에 적은 대화를 주고받습니다.
 */

const BUBBLE_MS = 2600; // 말풍선 하나가 떠 있는 시간 (1000 = 1초)
const MEET_COOLDOWN_MS = 9000; // 한 번 대화한 뒤 다시 대화하기까지 기다리는 시간
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/**
 * @param {object} props
 * @param {Record<string, object>} props.pets 펫 설정 (relationship.js 의 pets)
 * @param {Array<Array<{ speaker: string, text: string }>>} [props.meet] 마주쳤을 때 대화 목록
 */
export default function DesktopPets({ pets, meet = [] }) {
  const areaRef = useRef(null);
  // 펫이 걷는 건 이 화면의 핵심이라, 컴퓨터의 "동작 줄이기"를 켠 사람에게도 걷게 합니다 (통통 튀는 움직임만 뺌).
  // settings.js 의 reducedMotion 을 true 로 하면 펫도 제자리에 서 있습니다.
  const reduced = settings.reducedMotion === true;
  const ids = Object.keys(pets || {});
  const sim = useRef({}); // 펫마다 지금 자리와 하고 있는 일 (화면을 다시 그리지 않고 바꾸는 값)
  const meetAt = useRef(0);
  const [, setFrame] = useState(0);
  const [bubbles, setBubbles] = useState({});

  const say = (id, text, ms = BUBBLE_MS) => {
    setBubbles((b) => ({ ...b, [id]: { text, key: Date.now() + Math.random() } }));
    const p = sim.current[id];
    if (p) p.bubbleUntil = performance.now() + ms;
  };

  // 처음 자리 정하기: start 에 적은 % 를 실제 화면 점으로
  useLayoutEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    ids.forEach((id, i) => {
      const def = pets[id];
      const start = def.start || { x: 35 + i * 25, y: 80 };
      sim.current[id] = {
        x: (start.x / 100) * W,
        y: (start.y / 100) * H,
        tx: null,
        ty: null,
        face: i === 0 ? 1 : -1,
        mode: 'idle',
        until: performance.now() + rand(600, 2000),
        bubbleUntil: 0,
      };
    });
    setFrame((f) => f + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 움직이기: 1초에 수십 번 자리를 조금씩 바꿉니다
  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const el = areaRef.current;
      const dt = Math.min(0.25, (now - last) / 1000); // 탭이 잠깐 가려졌다 돌아와도 한 번에 순간이동하지 않게
      last = now;
      if (el) {
        const W = el.offsetWidth;
        const H = el.offsetHeight;
        ids.forEach((id) => {
          const p = sim.current[id];
          const def = pets[id];
          if (!p || p.mode === 'drag' || p.mode === 'talk') return;
          if (p.mode === 'idle' && now > p.until && !reduced) {
            // 다음에 갈 곳을 아무 데나 고릅니다 (화면 아래쪽 절반 안에서)
            p.tx = rand(0.08, 0.92) * W;
            p.ty = rand(0.5, 0.94) * H;
            p.mode = 'walk';
          }
          if (p.mode === 'walk') {
            const dx = p.tx - p.x;
            const dy = p.ty - p.y;
            const dist = Math.hypot(dx, dy);
            const step = (def.speed ?? 40) * dt;
            if (dist <= step) {
              p.x = p.tx;
              p.y = p.ty;
              p.mode = 'idle';
              p.until = now + rand(1500, 4500);
            } else {
              p.x += (dx / dist) * step;
              p.y += (dy / dist) * step;
              if (Math.abs(dx) > 2) p.face = dx > 0 ? 1 : -1;
            }
          }
        });

        // 두 펫이 가까이 붙었는지
        if (ids.length >= 2 && meet.length && now > meetAt.current) {
          const [a, b] = ids;
          const pa = sim.current[a];
          const pb = sim.current[b];
          const near = (pets[a].size ?? 120) * 0.45 + (pets[b].size ?? 120) * 0.15;
          if (pa && pb && pa.mode !== 'drag' && pb.mode !== 'drag' && Math.hypot(pa.x - pb.x, pa.y - pb.y) < near) {
            startMeet(a, b);
          }
        }
      }
      setFrame((f) => (f + 1) % 1e6);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // 마주쳤을 때: 서로 바라보고 대화를 한 줄씩 주고받습니다
  const startMeet = (a, b) => {
    const talk = pick(meet) || [];
    const pa = sim.current[a];
    const pb = sim.current[b];
    meetAt.current = performance.now() + MEET_COOLDOWN_MS + talk.length * BUBBLE_MS;
    pa.mode = 'talk';
    pb.mode = 'talk';
    pa.face = pb.x >= pa.x ? 1 : -1;
    pb.face = -pa.face;
    // 겹쳐 서지 않도록 나란히 마주 서게 자리를 벌립니다
    const midX = (pa.x + pb.x) / 2;
    const midY = (pa.y + pb.y) / 2;
    const half = ((pets[a].size ?? 120) + (pets[b].size ?? 120)) * 0.2;
    pa.x = midX - half * pa.face;
    pb.x = midX + half * pa.face;
    pa.y = midY;
    pb.y = midY;
    talk.forEach((line, i) => {
      setTimeout(() => {
        if (sim.current[line.speaker]) say(line.speaker, line.text);
      }, i * BUBBLE_MS);
    });
    setTimeout(() => {
      [pa, pb].forEach((p) => {
        if (p.mode === 'talk') {
          p.mode = 'idle';
          p.until = performance.now() + rand(300, 1200);
        }
      });
    }, talk.length * BUBBLE_MS);
  };

  // 누르면 말하기, 끌면 옮기기
  const onPointerDown = (id) => (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const el = areaRef.current;
    const p = sim.current[id];
    const scale = el.getBoundingClientRect().width / el.offsetWidth || 1;
    const sx = e.clientX;
    const sy = e.clientY;
    const ox = p.x;
    const oy = p.y;
    let moved = false;
    const prevMode = p.mode;

    const move = (ev) => {
      const dx = (ev.clientX - sx) / scale;
      const dy = (ev.clientY - sy) / scale;
      if (!moved && Math.hypot(dx, dy) < 4) return;
      moved = true;
      p.mode = 'drag';
      p.x = Math.min(Math.max(ox + dx, 0), el.offsetWidth);
      p.y = Math.min(Math.max(oy + dy, 40), el.offsetHeight);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (moved) {
        p.mode = 'idle';
        p.until = performance.now() + rand(1200, 3000);
      } else {
        if (prevMode === 'walk') {
          p.mode = 'idle';
          p.until = performance.now() + BUBBLE_MS;
        }
        const lines = pets[id].lines || [];
        if (lines.length) say(id, pick(lines));
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const now = performance.now();
  // 아래쪽에 있는 펫이 앞에 보이도록 위아래 순서대로 그립니다
  const order = [...ids].sort((a, b) => (sim.current[a]?.y ?? 0) - (sim.current[b]?.y ?? 0));

  return (
    <div className="pets" ref={areaRef}>
      {order.map((id) => {
        const p = sim.current[id];
        if (!p) return null;
        const def = pets[id];
        const char = characters[id] || {};
        const size = def.size ?? 120;
        const bubble = bubbles[id] && p.bubbleUntil > now ? bubbles[id] : null;
        return (
          <div
            key={id}
            className={`pet pet--${p.mode}`}
            style={{ left: p.x, top: p.y, '--pet-h': `${size}px` }}
            onPointerDown={onPointerDown(id)}
            role="button"
            tabIndex={0}
            aria-label={char.name || id}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && def.lines?.length) {
                e.preventDefault();
                say(id, pick(def.lines));
              }
            }}
          >
            {bubble && (
              <p className="pet__bubble" key={bubble.key}>
                {bubble.text}
              </p>
            )}
            <div className="pet__body" style={{ scale: `${p.face * (def.flip ? -1 : 1)} 1` }}>
              <SafeImage
                src={def.image}
                alt=""
                className="pet__img"
                fallback={<CharacterPlaceholder color={char.color} />}
              />
            </div>
            <span className="pet__name">{char.name || id}</span>
          </div>
        );
      })}
    </div>
  );
}
