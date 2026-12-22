/**
 * 화면 아래에서 일렁이는 파도. backgrounds.js 의 effects 에 waves: true 를 적은 배경에만 나옵니다.
 * 여러 겹의 파도가 서로 다른 속도로 흐릅니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {number} [props.layers=3] 파도 겹 수
 * @param {'surface' | 'dusk' | 'deep' | 'abyss'} [props.tone='surface'] 파도 색감
 */
export default function Waves({ layers = 3, tone = 'surface' }) {
  return (
    <div className={`waves waves--${tone}`} aria-hidden>
      {Array.from({ length: layers }, (_, i) => (
        <svg key={i} className={`waves__layer waves__layer--${i}`} viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path d="M0 100 C240 40 480 160 720 100 C960 40 1200 160 1440 100 C1680 40 1920 160 2160 100 C2400 40 2640 160 2880 100 L2880 200 L0 200Z" />
        </svg>
      ))}
      <div className="waves__foam" />
    </div>
  );
}
