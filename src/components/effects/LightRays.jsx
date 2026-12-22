/**
 * 위에서 비스듬히 내려오는 빛줄기. backgrounds.js 의 effects 에 rays: true 를 적은 배경에만 나옵니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 * @param {object} props
 * @param {number} [props.count=6] 빛줄기 개수
 */
export default function LightRays({ count = 6 }) {
  return (
    <div className="light-rays" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="light-rays__ray"
          style={{
            '--x': `${8 + i * (84 / Math.max(1, count - 1))}%`,
            '--w': `${60 + ((i * 37) % 90)}px`,
            '--delay': `${-i * 1.7}s`,
            '--dur': `${9 + (i % 3) * 3}s`,
          }}
        />
      ))}
    </div>
  );
}
