import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { characters } from '../../data/characters.js';
import { backgrounds } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import { site } from '../../data/site.js';
import { useStoryEngine } from '../../hooks/useStoryEngine.js';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import { playBgm, playSfx } from '../../utils/audio.js';
import { preloadImages } from '../../utils/assets.js';
import OceanBackground from '../effects/OceanBackground.jsx';
import ScreenEffect from '../effects/ScreenEffect.jsx';
import Stage from '../character/Stage.jsx';
import DialogueBox from './DialogueBox.jsx';
import ChoiceList from './ChoiceList.jsx';
import BacklogPanel from './BacklogPanel.jsx';
import CGLayer from './CGLayer.jsx';

/**
 * 비주얼 노벨 화면 전체(배경 + 캐릭터 + CG + 대화창 + 선택지 + 로그)를 조립한 컴포넌트.
 * 스토리 화면과 엔딩 화면이 똑같이 이 컴포넌트를 씁니다.
 *
 * 조작: 클릭 / Space / Enter = 다음, 마우스 휠 위로 = 로그, L = 로그, A = 자동 진행
 *
 * @param {object} props
 * @param {Record<string, object>} props.scenes 장면 데이터 (story.js 형식)
 * @param {string} props.start 시작 장면 id
 * @param {object} [props.initialVariables] 변수 초기값
 * @param {(result: { type: string, id?: string }, variables: object) => void} [props.onEnd]
 *        스토리가 끝났을 때 호출 (엔딩 도달 / 끝)
 * @param {React.ReactNode} [props.toolbarExtra] 툴바 왼쪽에 추가할 버튼
 * @param {string} [props.className]
 */
export default function VisualNovelPlayer({ scenes, start, initialVariables, onEnd, toolbarExtra = null, className = '' }) {
  const config = useMemo(() => ({ scenes, start, initialVariables }), [scenes, start, initialVariables]);
  const { state, line, choices, advance, choose } = useStoryEngine(config);
  const [auto, setAuto] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const charCount = useRef(0);

  const blip = line?.speaker ? characters[line.speaker]?.voiceBlip : null;
  const { shown, done, complete } = useTypewriter(line?.text || '', {
    resetKey: state.tick,
    onChar: blip
      ? () => {
          charCount.current += 1;
          if (charCount.current % 3 === 0) playSfx(blip, 0.25);
        }
      : undefined,
  });

  /** 클릭했을 때: 타이핑 중이면 전부 표시, 다 찍혔으면 다음 대사 */
  const proceed = useCallback(() => {
    if (logOpen || state.phase !== 'line') return;
    if (!done) complete();
    else advance();
  }, [logOpen, state.phase, done, complete, advance]);

  // 키보드 조작
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat && e.key !== 'Control') return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        proceed();
      } else if (e.key.toLowerCase() === 'l') setLogOpen((v) => !v);
      else if (e.key.toLowerCase() === 'a') setAuto((v) => !v);
      else if (e.key === 'Escape') setLogOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [proceed]);

  // 자동 진행
  useEffect(() => {
    if (!auto || !done || logOpen || state.phase !== 'line') return undefined;
    const len = Array.from(line?.text || '').length;
    const t = setTimeout(advance, settings.auto.baseDelay + len * settings.auto.perCharDelay);
    return () => clearTimeout(t);
  }, [auto, done, logOpen, state.phase, state.tick, line, advance]);

  // 사운드: 장면/대사의 bgm 이 있으면 우선, 없으면 배경에 지정된 bgm
  const bgm = state.bgm !== undefined ? state.bgm : backgrounds[state.background]?.bgm;
  useEffect(() => playBgm(bgm), [bgm]);
  useEffect(() => {
    if (state.sfx) playSfx(state.sfx.path);
  }, [state.sfx]);

  // 다음에 쓸 이미지 미리 불러오기
  useEffect(() => {
    const scene = scenes[state.sceneId];
    if (!scene) return;
    const ids = new Set(Object.keys(state.stage));
    (scene.lines || []).forEach((l) => {
      if (l.speaker) ids.add(l.speaker);
      [l.enter].flat().filter(Boolean).forEach((e) => ids.add(typeof e === 'string' ? e : e.id));
    });
    const paths = [...ids].flatMap((id) => Object.values(characters[id]?.standing || {}));
    (scene.lines || []).forEach((l) => l.cg && paths.push(l.cg));
    preloadImages(paths);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.sceneId, scenes]);

  // 끝났을 때 알리기
  const endedRef = useRef(false);
  useEffect(() => {
    if (state.phase === 'end' && state.result && !endedRef.current) {
      endedRef.current = true;
      onEnd?.(state.result, state.variables);
    }
  }, [state.phase, state.result, state.variables, onEnd]);

  const shakeKey = state.effect?.type === 'shake' ? state.effect.key : 0;

  return (
    <div
      className={`vn ${className}`}
      onClick={proceed}
      onWheel={(e) => {
        if (e.deltaY < 0 && !logOpen && state.history.length) setLogOpen(true);
      }}
    >
      <div key={shakeKey} className={`vn__world ${shakeKey ? 'fx-shake' : ''}`}>
        <OceanBackground id={state.background} />
        <Stage stage={state.stage} speaker={state.phase === 'line' ? state.speaker : null} />
        <CGLayer cg={state.cg} />
      </div>

      <ScreenEffect effect={state.effect} />

      <div className={`vn__ui ${state.phase === 'choices' ? 'is-choosing' : ''}`}>
        <ChoiceList choices={choices} onChoose={choose} />
        <DialogueBox line={line} shown={shown} done={done} hidden={state.phase === 'end'} />

        <div className="vn__toolbar" onClick={(e) => e.stopPropagation()}>
          {toolbarExtra}
          <button type="button" className="ui-text-button" onClick={() => setLogOpen(true)}>
            {site.ui.log}
          </button>
          <button
            type="button"
            className={`ui-text-button ${auto ? 'is-on' : ''}`}
            aria-pressed={auto}
            onClick={() => setAuto((v) => !v)}
          >
            {site.ui.auto}
          </button>
        </div>
      </div>

      <BacklogPanel open={logOpen} history={state.history} onClose={() => setLogOpen(false)} />
    </div>
  );
}
