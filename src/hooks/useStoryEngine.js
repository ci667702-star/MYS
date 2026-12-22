import { useCallback, useMemo, useReducer } from 'react';
import { characters } from '../data/characters.js';
import { endings } from '../data/endings.js';

/*
 * ==================================================================
 *  이야기 진행기
 * ==================================================================
 *  story.js 와 endings.js 에 적은 내용을 한 줄씩 읽으면서
 *  "지금 화면에 무엇이 보여야 하는지"를 정하는 부분입니다. 고칠 필요가 없습니다.
 *
 *  - 장면, 대사, 선택지는 이름표로 서로 이어집니다.
 *  - 무대에 선 캐릭터, 배경, 이벤트 그림, 기억해 둔 숫자, 지난 대사 기록을 들고 있습니다.
 *  - 장면의 대사가 끝나면 선택지 → 엔딩 → 다음 장면 순서로 확인해서 다음에 할 일을 정합니다.
 * ==================================================================
 */

/** 캐릭터가 설 수 있는 자리 이름 (왼쪽부터) */
export const STAGE_POSITIONS = ['far-left', 'left', 'center', 'right', 'far-right'];

const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/**
 * data 파일에 적은 조건(if)이 맞는지 확인합니다.
 * 조건을 잘못 적었더라도 화면이 멈추지 않도록, 문제가 생기면 "안 맞음"으로 칩니다.
 *
 * @param {((vars: object) => boolean) | undefined} condition 적어 둔 조건. 없으면 늘 맞음
 * @param {object} variables 지금 기억하고 있는 숫자들
 * @returns {boolean} 조건이 맞으면 true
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
 * next 에 적은 것(장면 이름표 하나, 또는 조건별 목록)을 보고 실제로 갈 곳을 정합니다.
 *
 * @param {string | Array<object> | object | undefined} target data 파일에 적은 next
 * @param {object} variables 지금 기억하고 있는 숫자들
 * @returns {{ scene?: string, ending?: string } | null} 갈 장면이나 엔딩. 갈 곳이 없으면 null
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
 * 어느 엔딩으로 갈지 정합니다. 'auto' 라고 적혀 있으면 endings.js 를 위에서부터 보면서
 * condition 이 처음 맞는 엔딩을 고릅니다. (condition 이 없는 엔딩은 "나머지 전부")
 *
 * @param {string} id data 파일에 적은 엔딩 이름표, 또는 'auto'
 * @param {object} variables 지금 기억하고 있는 숫자들
 * @returns {string | null} 갈 엔딩의 이름표. 맞는 엔딩이 하나도 없으면 null
 */
export function resolveEnding(id, variables) {
  if (id !== 'auto') return id;
  const hit = Object.entries(endings).find(([, e]) => typeof e.condition !== 'function' || checkCondition(e.condition, variables));
  if (!hit) console.warn("[story] ending: 'auto' 에 맞는 엔딩이 없습니다. endings.js 에 condition 없는 엔딩을 하나 두세요.");
  return hit ? hit[0] : null;
}

/** "이야기가 끝났고, 이 엔딩으로 간다"는 상태를 만듭니다. */
function toEnding(state, id) {
  const resolved = resolveEnding(id, state.variables);
  return { ...state, phase: 'end', result: resolved ? { type: 'ending', id: resolved } : { type: 'finished' } };
}

/**
 * 선택지나 대사에 적은 add(더하기)와 set(정하기)을 기억해 둔 숫자에 반영합니다.
 *
 * @param {object} variables 지금 기억하고 있는 숫자들
 * @param {{ add?: object, set?: object }} source add, set 이 적힌 선택지나 대사
 * @returns {object} 바뀐 뒤의 숫자들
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

/** 캐릭터가 설 자리를 안 적었을 때, 비어 있는 자리를 골라 줍니다. */
function pickFreePosition(stage) {
  const used = new Set(Object.values(stage).map((c) => c.position));
  return ['center', 'right', 'left', 'far-right', 'far-left'].find((p) => !used.has(p)) || 'center';
}

/** 캐릭터 한 명을 화면에 세웁니다. */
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

/** 장면이 시작될 때, 장면에 적은 characters 대로 캐릭터를 새로 세웁니다. */
function buildStage(list) {
  return toArray(list).reduce((stage, entry, i) => addToStage(stage, entry, i), {});
}

/** 대사 창 이름표에 쓸 이름을 정합니다. (name 을 적었으면 그것, 아니면 캐릭터 이름) */
export function getSpeakerName(line, narratorLabel = '', unknownLabel = '???') {
  if (!line) return '';
  if (line.name) return line.name;
  if (!line.speaker) return narratorLabel;
  return characters[line.speaker]?.name ?? unknownLabel;
}

/**
 * 대사 한 줄이 나올 때 함께 일어나는 일(캐릭터 등장·퇴장, 표정, 배경, 소리 등)을 반영합니다.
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

/** 새 장면을 시작합니다. 대사가 하나도 없으면 바로 "장면이 끝났을 때"로 넘어갑니다. */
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
  // 글자(text) 없이 배경만 바꾸는 줄 같은 것은 기다리지 않고 바로 다음 줄로 넘어갑니다
  if (!lines[0].text) return advanceLine(next, scenes, depth);
  return next;
}

/** 장면의 마지막 대사가 끝났을 때: 선택지를 보여 주거나, 엔딩이나 다음 장면으로 갑니다. */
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

/** 다음 대사로 넘어갑니다. */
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
 * 이야기 진행기를 화면에서 쓸 수 있게 해 주는 부분입니다.
 *
 * @param {object} config
 * @param {Record<string, object>} config.scenes 장면들 (story.js 의 scenes 와 같은 모양)
 * @param {string} config.start 시작할 장면의 이름표
 * @param {object} [config.initialVariables] 기억할 숫자들의 처음 값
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
 * engine.line?.text      // 지금 보이는 대사
 * engine.advance()       // 다음 대사로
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
