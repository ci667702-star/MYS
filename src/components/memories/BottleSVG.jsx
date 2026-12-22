/**
 * 기본 유리병 그림. 병 색과 종이 색만 바꿔서 보낸 사람마다 다르게 보이게 합니다.
 * 직접 그린 병 그림을 쓰려면 memories.js 에서 편지에 bottleImage 를 적으세요.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string} [props.glass='#a9d9e6'] 유리 색
 * @param {string} [props.paper='#fdf9fb'] 안에 든 종이 색
 * @param {string} props.uid 병마다 다른 표시 (같은 화면의 병끼리 색이 섞이지 않게)
 */
export default function BottleSVG({ glass = '#a9d9e6', paper = '#fdf9fb', uid }) {
  return (
    <svg className="bottle-svg" viewBox="0 0 120 220" aria-hidden>
      <defs>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={glass} stopOpacity="0.85" />
          <stop offset="0.35" stopColor={glass} stopOpacity="0.35" />
          <stop offset="0.7" stopColor={glass} stopOpacity="0.5" />
          <stop offset="1" stopColor={glass} stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor={glass} stopOpacity="0.55" />
          <stop offset="1" stopColor={glass} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="140" rx="60" ry="80" fill={`url(#glow-${uid})`} />
      {/* 코르크 마개 */}
      <rect x="45" y="8" width="30" height="24" rx="5" fill="#b8915f" />
      <rect x="45" y="8" width="30" height="6" rx="3" fill="#d6b07c" />
      {/* 병 */}
      <path
        d="M47 30 h26 v28 c0 8 30 18 30 52 v78 a20 20 0 0 1 -20 20 h-46 a20 20 0 0 1 -20 -20 v-78 c0 -34 30 -44 30 -52z"
        fill={`url(#glass-${uid})`}
        stroke="rgba(255,255,255,.55)"
        strokeWidth="1.5"
      />
      {/* 안에 든 말린 편지 */}
      <g transform="rotate(-12 60 140)">
        <rect x="42" y="100" width="36" height="78" rx="6" fill={paper} opacity="0.92" />
        <rect x="42" y="100" width="36" height="78" rx="6" fill="none" stroke="rgba(0,0,0,.12)" />
        <path d="M42 120 h36 M42 160 h36" stroke="#a07a9c" strokeWidth="3" opacity=".7" />
      </g>
      {/* 하이라이트 */}
      <path d="M30 100 c-4 24 -4 60 0 92" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" fill="none" />
      <path d="M90 120 c2 18 2 40 0 54" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".3" fill="none" />
      {/* 물 높이 */}
      <path d="M18 168 q20 -6 42 0 t42 0 v20 a20 20 0 0 1 -20 20 h-46 a20 20 0 0 1 -20 -20z" fill={glass} opacity=".25" />
    </svg>
  );
}
