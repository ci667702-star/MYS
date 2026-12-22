import { useEffect, useState } from 'react';
import { characters } from '../../data/characters.js';
import { site } from '../../data/site.js';
import { getSpeakerName } from '../../hooks/useStoryEngine.js';
import Panel from '../common/Panel.jsx';

/**
 * 아래쪽 대사 창. 평소에는 이름과 한 글자씩 찍히는 대사를,
 * 선택지가 나오면 번호가 붙은 선택지 목록을 보여 줍니다.
 *
 * 선택지 고르는 법: 마우스로 누르기 / ↑↓ 로 옮기고 Enter / 숫자 키 1~9
 * (Space 를 연타하다 실수로 고르지 않도록, Space 로는 고를 수 없게 했습니다)
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {object | undefined} props.line 지금 대사
 * @param {string} props.shown 지금까지 찍힌 글자
 * @param {boolean} props.done 글자가 다 찍혔는지
 * @param {Array<object>} props.choices 지금 보이는 선택지 (없으면 빈 목록)
 * @param {(choice: object) => void} props.onChoose 선택지를 골랐을 때 할 일
 * @param {'inline' | 'above' | 'bar' | 'none'} [props.namePlate='inline'] 이름을 어디에 쓸지 (site.js 의 layout.namePlate)
 * @param {React.ReactNode} [props.tools] 대사 창 맨 위 띠 오른쪽에 둘 작은 버튼 (기록·자동·빨리감기)
 */
export default function TextWindow({ line, shown, done, choices, onChoose, namePlate = 'inline', tools }) {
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
        e.preventDefault(); // Space 로는 고르지 않습니다 (연타하다 실수로 고르는 것 방지)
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
      extra={tools}
      className={`vn-text ${narration ? 'is-narration' : ''}`}
      style={color ? { '--speaker': color } : undefined}
    >
      <div className="vn-text__inner">
        {namePlate === 'inline' && name && <p className="vn-text__name">【{name}】</p>}
        {namePlate === 'above' && name && <p className="vn-text__name vn-text__name--above">{name}</p>}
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
