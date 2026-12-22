/** 물속에서 일렁이는 빛 무늬. backgrounds.js 의 effects 에 caustics: true 를 적은 배경에만 나옵니다. (고칠 필요 없음) */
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
