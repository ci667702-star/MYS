import Reveal from './Reveal.jsx';

/**
 * 페이지/섹션 제목. 큰 영문 제목 + 작은 설명 조합.
 *
 * @param {object} props
 * @param {string} props.title 큰 제목
 * @param {string} [props.sub] 아래 설명
 * @param {string} [props.eyebrow] 위의 작은 라벨
 * @param {'left' | 'center'} [props.align='center']
 */
export default function SectionTitle({ title, sub, eyebrow, align = 'center' }) {
  return (
    <Reveal className={`section-title section-title--${align}`}>
      {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
      <h1 className="section-title__main">{title}</h1>
      {sub && <p className="section-title__sub">{sub}</p>}
    </Reveal>
  );
}
