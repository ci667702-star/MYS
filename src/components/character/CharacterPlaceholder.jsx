/**
 * 스탠딩 이미지가 없을 때 보여 주는 실루엣.
 *
 * @param {object} props
 * @param {string} [props.name] 표시할 이름
 * @param {string} [props.color='#7fd8e6'] 실루엣 색
 * @param {string} [props.expression] 표정 이름 (작게 표시)
 */
export default function CharacterPlaceholder({ name = '', color = '#7fd8e6', expression }) {
  return (
    <div className="char-placeholder" style={{ '--c': color }}>
      <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMax meet" aria-hidden>
        <defs>
          <linearGradient id={`ph-${name}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.55" />
            <stop offset="1" stopColor={color} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <ellipse cx="150" cy="140" rx="62" ry="70" fill={`url(#ph-${name})`} />
        <path d="M60 600 C60 380 90 240 150 230 C210 240 240 380 240 600Z" fill={`url(#ph-${name})`} />
      </svg>
      <span className="char-placeholder__label">
        {name}
        {expression && <small>{expression}</small>}
      </span>
    </div>
  );
}
