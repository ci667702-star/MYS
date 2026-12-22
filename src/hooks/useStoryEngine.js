import { useCallback, useMemo, useReducer } from 'react';
import { characters } from '../data/characters.js';
import { endings } from '../data/endings.js';

/**
 * ==================================================================
 *  스토리 엔진
 * ==================================================================
 *  story.js / endings.js 의 데이터를 읽어 "지금 화면에 무엇이 보여야 하는지"를
 *  계산합니다. UI 컴포넌트는 이 엔진의 state 만 보고 그림을 그립니다.
 *
 *  - 장면(scene) / 대사(line) / 선택지(choice)는 모두 id 로 연결됩니다.
 *  - 무대(stage) 위 캐릭터, 배경, CG, 변수, 대사 기록(backlog)을 관리합니다.
 *  - 장면이 끝나면 choices → ending → next 순서로 다음 행동을 결정합니다.
 * ==================================================================
 */

/** 위치 이름 목록 (CSS 의 .stage-slot--{position} 과 짝을 이룹니다) */
export const STAGE_POSITIONS = ['far-left', 'left', 'center', 'right', 'far-right'];

const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/**
 * 조건 함수(if)를 안전하게 실행합니다. 데이터에 실수가 있어도 화면이 멈추지 않도록
 * 에러가 나면 false 로 취급합니다.
 *
 * @param {((vars: object) => boolean) | undefined} condition 데이터에 적힌 if 함수
 * @param {object} variables 현재 변수
 * @returns {boolean}
 */
export function checkCondition(condition, variables) {
  if (typeof condition !== 'function') return true;
  try {
    return Boolean(condition(variables));
  } catch (err) {
    console.warn('[story] 조건(if) 실행 중 오류가 났습니다. false 로 처리합니다.', err);
    return false;
  }
}

/**
 * next / 선택지 next 의 값(문자열 또는 조건 분기 배열)을 실제 목적지로 바꿉니다.
 *
 * @param {string | Array<object> | object | undefined} target 데이터에 적힌 이동 정보
 * @param {object} variables 현재 변수
 * @returns {{ scene?: string, ending?: string } | null} 목적지. 없으면 null
 */
export function resolveTarget(target, variables) {
  if (!target) return null;
  if (typeof target === 'string') return { scene: target };
  for (const route of toArray(target)) {
    if (!route) continue;
    if (typeof route === 'string') return { scene: route };
    if (checkCondition(route.if, variables)) {
      if (route.ending) return { ending: route.ending };
      if (route.scene || route.goto) return { scene: route.scene || route.goto };
    }
  }
  return null;
}

/**
 * 엔딩 id 를 확정합니다. 'auto' 면 endings.js 를 위에서부터 보며 condition 이
 * 처음으로 맞는 엔딩을 고릅니다 (condition 이 없는 엔딩은 '그 외 전부').
 *
 * @param {string} id 데이터에 적힌 엔딩 id 또는 'auto'
 * @param {object} variables 현재 변수
 * @returns {string | null} 엔딩 id. 맞는 엔딩이 하나도 없으면 null
 */
export function resolveEnding(id, variables) {
  if (id !== 'auto') return id;
  const hit = Object.entries(endings).find(([, e]) => typeof e.condition !== 'function' || checkCondition(e.condition, variables));
  if (!hit) console.warn("[story] ending: 'auto' 에 맞는 엔딩이 없습니다. endings.js 에 condition 없는 엔딩을 하나 두세요.");
  return hit ? hit[0] : null;
}

/** 엔딩 결과 state 를 만듭니다. */
function toEnding(state, id) {
  const resolved = resolveEnding(id, state.variables);
  return { ...state, phase: 'end', result: resolved ? { type: 'ending', id: resolved } : { type: 'finished' } };
}

/**
 * 선택지의 add / set 을 변수에 적용합니다.
 *
 * @param {object} variables 현재 변수
 * @param {{ add?: object, set?: object }} source add / set 을 가진 객체 (선택지 또는 대사)
 * @returns {object} 새 변수 객체
 */
export function applyVariables(variables, source) {
  if (!source || (!source.add && !source.set)) return variables;
  const next = { ...variables };
  Object.entries(source.add || {}).forEach(([k, v]) => {
    next[k] = (Number(next[k]) || 0) + Number(v);
  });
  Object.entries(source.set || {}).forEach(([k, v]) => {
    next[k] = v;
  });
  return next;
}

/** 등장 위치가 지정되지 않았을 때 비어 있는 자리를 고릅니다. */
function pickFreePosition(stage) {
  const used = new Set(Object.values(stage).map((c) => c.position));
  return ['center', 'right', 'left', 'far-right', 'far-left'].find((p) => !used.has(p)) || 'center';
}

/** 캐릭터 하나를 무대에 올립니다. */
function addToStage(stage, entry, orderSeed) {
  if (!entry?.id) return stage;
  const def = characters[entry.id];
  const prev = stage[entry.id];
  return {
    ...stage,
    [entry.id]: {
      position: entry.position || prev?.position || pickFreePosition(stage),
      expression: entry.expression || prev?.expression || def?.defaultExpression || 'default',
      order: prev?.order ?? orderSeed,
    },
  };
}

/** 장면 시작 시 characters 배열로 무대를 새로 꾸밉니다. */
function buildStage(list) {
  return toArray(list).reduce((stage, entry, i) => addToStage(stage, entry, i), {});
}

/** 대사에 이름표로 쓸 이름을 계산합니다. */
export function getSpeakerName(line, narratorLabel = '', unknownLabel = '???') {
  if (!line) return '';
  if (line.name) return line.name;
  if (!line.speaker) return narratorLabel;
  return characters[line.speaker]?.name ?? unknownLabel;
}

/**
 * 대사 하나가 화면에 나타날 때 생기는 변화(등장, 퇴장, 표정, 배경…)를 state 에 반영합니다.
 */
function applyLine(state, line) {
  if (!line) return state;
  let stage = { ...state.stage };
  let seed = state.orderSeed;

  toArray(line.exit).forEach((id) => {
    delete stage[id];
  });
  toArray(line.enter).forEach((entry) => {
    stage = addToStage(stage, typeof entry === 'string' ? { id: entry } : entry, seed++);
  });
  toArray(line.move).forEach((m) => {
    if (m?.id && stage[m.id]) stage[m.id] = { ...stage[m.id], position: m.position || stage[m.id].position };
  });
  Object.entries(line.expressions || {}).forEach(([id, expression]) => {
    if (stage[id]) stage[id] = { ...stage[id], expression };
  });
  if (line.speaker && line.expression && stage[line.speaker]) {
    stage[line.speaker] = { ...stage[line.speaker], expression: line.expression };
  }

  const hasText = typeof line.text === 'string' && line.text.length > 0;

  return {
    ...state,
    stage,
    orderSeed: seed,
    background: line.background || state.background,
    theme: line.theme || state.theme,
    cg: 'cg' in line ? line.cg : state.cg,
    bgm: 'bgm' in line ? line.bgm : state.bgm,
    sfx: line.sfx ? { path: line.sfx, key: state.tick + 1 } : state.sfx,
    effect: line.effect ? { type: line.effect, key: state.tick + 1 } : state.effect,
    variables: applyVariables(state.variables, line),
    speaker: line.speaker || null,
    tick: state.tick + 1,
    history: hasText
      ? [...state.history, { speaker: line.speaker || null, name: line.name, text: line.text }]
      : state.history,
  };
}

/** 장면에 들어갑니다. 대사가 없으면 바로 장면 끝 처리로 넘어갑니다. */
function enterScene(state, sceneId, scenes, depth = 0) {
  const scene = scenes[sceneId];
  if (!scene) {
    console.warn(`[story] '${sceneId}' 장면을 찾을 수 없습니다. 스토리를 종료합니다.`);
    return { ...state, phase: 'end', result: { type: 'missing', id: sceneId } };
  }
  let next = {
    ...state,
    sceneId,
    lineIndex: 0,
    phase: 'line',
    cg: null,
    background: scene.background || state.background,
    theme: scene.theme || state.theme,
    bgm: 'bgm' in scene ? scene.bgm : state.bgm,
    stage: scene.characters ? buildStage(scene.characters) : state.stage,
  };
  const lines = scene.lines || [];
  if (lines.length === 0) return finishScene(next, scenes, depth);
  next = applyLine(next, lines[0]);
  // 텍스트가 없는 연출 전용 대사(예: { background: 'x' })는 자동으로 넘김
  if (!lines[0].text) return advanceLine(next, scenes, depth);
  return next;
}

/** 장면의 마지막 대사 이후: 선택지 / 엔딩 / 다음 장면 중 하나로. */
function finishScene(state, scenes, depth = 0) {
  if (depth > 50) {
    console.warn('[story] 대사 없는 장면이 무한히 이어집니다. next 설정을 확인하세요.');
    return { ...state, phase: 'end', result: { type: 'finished' } };
  }
  const scene = scenes[state.sceneId] || {};
  const visible = toArray(scene.choices).filter((c) => checkCondition(c.if, state.variables));
  if (visible.length > 0) return { ...state, phase: 'choices' };

  if (scene.ending) return toEnding(state, scene.ending);

  const target = resolveTarget(scene.next, state.variables);
  if (target?.ending) return toEnding(state, target.ending);
  if (target?.scene) return enterScene(state, target.scene, scenes, depth + 1);

  return { ...state, phase: 'end', result: { type: 'finished' } };
}

/** 다음 대사로. */
function advanceLine(state, scenes, depth = 0) {
  const lines = scenes[state.sceneId]?.lines || [];
  const nextIndex = state.lineIndex + 1;
  if (nextIndex >= lines.length) return finishScene(state, scenes, depth);
  const next = applyLine({ ...state, lineIndex: nextIndex }, lines[nextIndex]);
  if (!lines[nextIndex].text) return advanceLine(next, scenes, depth);
  return next;
}

function createInitialState({ scenes, start, initialVariables }) {
  const base = {
    sceneId: null,
    lineIndex: 0,
    phase: 'line',
    stage: {},
    orderSeed: 0,
    background: null,
    theme: null,
    cg: null,
    bgm: undefined,
    sfx: null,
    effect: null,
    speaker: null,
    variables: { ...(initialVariables || {}) },
    history: [],
    result: null,
    tick: 0,
  };
  return enterScene(base, start, scenes);
}

function reducer(state, action) {
  const { scenes } = action;
  switch (action.type) {
    case 'advance':
      if (state.phase !== 'line') return state;
      return advanceLine(state, scenes);

    case 'choose': {
      if (state.phase !== 'choices') return state;
      const choice = action.choice;
      const variables = applyVariables(state.variables, choice);
      const withChoice = {
        ...state,
        variables,
        history: [...state.history, { choice: true, text: choice.text }],
      };
      if (choice.ending) return toEnding(withChoice, choice.ending);
      const target = resolveTarget(choice.next, variables);
      if (target?.ending) return toEnding(withChoice, target.ending);
      if (target?.scene) return enterScene(withChoice, target.scene, scenes);
      return { ...withChoice, phase: 'end', result: { type: 'finished' } };
    }

    case 'restart':
      return createInitialState(action.config);

    default:
      return state;
  }
}

/**
 * 스토리 진행 Hook.
 *
 * @param {object} config
 * @param {Record<string, object>} config.scenes 장면 객체 (story.js 의 scenes 형식)
 * @param {string} config.start 시작 장면 id
 * @param {object} [config.initialVariables] 변수 초기값
 * @returns {{
 *   state: object,
 *   scene: object | undefined,
 *   line: object | undefined,
 *   choices: Array<object>,
 *   advance: () => void,
 *   choose: (choice: object) => void,
 *   restart: () => void,
 * }}
 *
 * @example
 * const engine = useStoryEngine({ scenes, start: storyStart, initialVariables });
 * engine.line?.text      // 지금 대사
 * engine.advance()       // 다음 대사
 * engine.choose(choice)  // 선택지 고르기
 */
export function useStoryEngine(config) {
  const [state, dispatch] = useReducer(reducer, config, createInitialState);
  const { scenes } = config;

  const scene = scenes[state.sceneId];
  const line = scene?.lines?.[state.lineIndex];

  const choices = useMemo(
    () =>
      state.phase === 'choices'
        ? toArray(scene?.choices).filter((c) => checkCondition(c.if, state.variables))
        : [],
    [state.phase, scene, state.variables],
  );

  const advance = useCallback(() => dispatch({ type: 'advance', scenes }), [scenes]);
  const choose = useCallback((choice) => dispatch({ type: 'choose', choice, scenes }), [scenes]);
  const restart = useCallback(() => dispatch({ type: 'restart', scenes, config }), [scenes, config]);

  return { state, scene, line, choices, advance, choose, restart };
}
