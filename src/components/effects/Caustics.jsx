/** 물 속에서 일렁이는 빛 무늬(코스틱). SVG 필터로 만든 노이즈가 천천히 흐릅니다. */
export default function Caustics() {
  return (
    <div className="caustics" aria-hidden>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="caustics-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.022 0.034" numOctaves="2" seed="3">
            <animate attributeName="baseFrequency" dur="24s" values="0.022 0.034;0.026 0.04;0.022 0.034" repeatCount="indefinite" />
          </feTurbulence>
          <feColorMatrix values="0 0 0 0 0.75  0 0 0 0 1  0 0 0 0 1  0 0 0 9 -4.2" />
        </filter>
      </svg>
      <div className="caustics__layer" />
    </div>
  );
}
