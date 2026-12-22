import { AnimatePresence, motion } from 'framer-motion';
import { useTransition } from '../../hooks/useTransition.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/*
 * 다른 화면으로 갈 때 아래에서 차올라 화면을 덮었다가, 다시 아래로 빠져나가는 픽셀 파도.
 * 파도가 화면을 다 덮은 순간에 화면이 바뀝니다.
 * 색은 테마 색(물거품 hi, 물 bar, 깊은 물 edge), 시간은 settings.js 의 transition.pageCurtain 입니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 */

const TILE = 160; // 물결 한 번의 가로 길이 (화면 점)
const PX = 8; // 픽셀 한 칸 크기. 클수록 더 각진 파도
const CREST = 72; // 파도 머리(출렁이는 윗부분)의 높이
const STEPS = 18; // 파도가 올라오는 동안 끊어 움직이는 횟수. 클수록 부드러움

/** 물결 윗선을 픽셀 계단 모양으로 그린 SVG 경로 (가로로 이어 붙일 수 있게) */
function crestPath(width, amp, base, phase) {
  let d = `M0 ${CREST}`;
  for (let x = 0; x <= width; x += PX) {
    const wave = Math.sin(((x / TILE) * 2 + phase) * Math.PI) * 0.5 + Math.sin(((x / TILE) * 4 + phase) * Math.PI) * 0.18;
    const y = Math.round((base - wave * amp) / PX) * PX;
    d += ` V${y} H${x + PX}`;
  }
  return `${d} V${CREST} Z`;
}

// 앞 물결과 뒤 물결 (뒤는 살짝 높고 어긋나서 겹쳐 보임)
const WIDTH = 1280 + TILE * 2;
const BACK = crestPath(WIDTH, 18, 30, 0.5);
const FRONT = crestPath(WIDTH, 16, 42, 0);
const FOAM = crestPath(WIDTH, 16, 42 - PX, 0);

/** 계단처럼 끊어서 움직이게 하는 속도 곡선 (픽셀 게임 느낌) */
const stepped = (t) => {
  const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  return Math.round(eased * STEPS) / STEPS;
};

export default function PageCurtain() {
  const { covering, curtainDuration } = useTransition();
  const reduced = useReducedMotion();
  const d = curtainDuration / 2000;

  return (
    <div className="page-wave" aria-hidden>
      <AnimatePresence>
        {covering &&
          (reduced ? (
            // "동작 줄이기"를 켠 사람에게는 출렁임 없이 그냥 덮었다 걷힙니다
            <motion.div
              className="page-wave__plain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: d }}
            />
          ) : (
            <motion.div
              className="page-wave__sea"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '100%' }}
              transition={{ duration: d, ease: stepped }}
            >
              <svg className="page-wave__crest" width={WIDTH} height={CREST} viewBox={`0 0 ${WIDTH} ${CREST}`} shapeRendering="crispEdges">
                <g className="page-wave__back">
                  <path d={BACK} />
                </g>
                <g className="page-wave__front">
                  <path className="page-wave__foam" d={FOAM} />
                  <path d={FRONT} />
                </g>
              </svg>
              <div className="page-wave__body" />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
