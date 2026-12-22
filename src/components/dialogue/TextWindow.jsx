import { useEffect, useState } from 'react';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import { getSpeakerName } from '../../hooks/useStoryEngine.js';
import Panel from '../common/Panel.jsx';

/**
 * 아래쪽 대사 창. 평소에는 【이름】 + 타이핑된 대사를,
 * 선택지가 나오면 번호가 붙은 선택지 목록을 보여 줍니다.
 *
 * 선택지 조작: 마우스 / ↑↓ + Enter / 숫자 키 1~9 (Space 는 실수 방지를 위해 무시)
 *
 * @param {object} props
 * @param {object | undefined} props.line 현재 대사
 * @param {string} props.shown 지금까지 찍힌 글자
 * @param {boolean} props.done 타이핑이 끝났는지
 * @param {Array<object>} props.choices 보이는 선택지 (없으면 빈 배열)
 * @param {(choice: object) => void} props.onChoose
 * @param {'inline' | 'bar' | 'none'} [props.namePlate='inline'] 이름 표시 방식 (site.js 의 layout.namePlate)
 */
export default function TextWindow({ line, shown, done, choices, onChoose, namePlate = 'inline' }) {
  const choosing = choices.length > 0;
  const [cursor, setCursor] = useState(0);

  useEffect(() => setCursor(0), [choices]);

  useEffect(() => {
    if (!choosing) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowDown') setCursor((c) => (c + 1) % choices.length);
      else if (e.key === 'ArrowUp') setCursor((c) => (c - 1 + choices.length) % choices.length);
      else if (e.key === 'Enter') {
        e.preventDefault();
        onChoose(choices[cursor]);
      } else if (e.key === ' ') {
        e.preventDefault(); // Space 연타로 실수로 고르지 않도록 무시
      } else if (/^[1-9]$/.test(e.key) && choices[Number(e.key) - 1]) onChoose(choices[Number(e.key) - 1]);
      else return;
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [choosing, choices, cursor, onChoose]);

  const name = choosing ? site.story.choiceTitle : getSpeakerName(line, site.ui.narrator, site.ui.unknownSpeaker);
  const color = !choosing && line?.speaker && !line?.name ? characters[line.speaker]?.color : undefined;
  const narration = !choosing && !line?.speaker && !line?.name;

  return (
    <Panel
      title={namePlate === 'bar' ? name : undefined}
      className={`vn-text ${narration ? 'is-narration' : ''}`}
      style={color ? { '--speaker': color } : undefined}
    >
      <div className="vn-text__inner">
        {namePlate === 'inline' && name && <p className="vn-text__name">【{name}】</p>}
        {choosing ? (
          <ol className="pick-list vn-text__choices" onClick={(e) => e.stopPropagation()}>
            {choices.map((choice, i) => (
              <li key={`${choice.text}-${i}`}>
                <button
                  type="button"
                  className={`pick-list__item ${i === cursor ? 'is-current' : ''}`}
                  onMouseEnter={() => setCursor(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onChoose(choice)}
                >
                  <span className="pick-list__cursor" aria-hidden>▶</span>
                  <span className="pick-list__num">{i + 1}.</span>
                  <span>{choice.text}</span>
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="vn-text__body" aria-live="polite">
            {shown}
            {!done && <span className="vn-text__caret" aria-hidden />}
          </p>
        )}
        {!choosing && done && line && <span className="vn-text__next" aria-label={site.ui.clickToContinue}>▼</span>}
      </div>
    </Panel>
  );
}
