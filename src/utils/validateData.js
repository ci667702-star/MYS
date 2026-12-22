import { characters } from '../data/characters.js';
import { backgrounds } from '../data/backgrounds.js';
import { scenes, storyStart } from '../data/story.js';
import { endings } from '../data/endings.js';
import { bottles, bottleAuthors } from '../data/memories.js';
import { relationship } from '../data/relationship.js';
import { themes } from '../data/theme.js';

/**
 * 작업 중(npm run dev)일 때만 도는 오타 검사기입니다.
 * data 파일에 없는 장면·캐릭터·배경·엔딩·테마 이름을 잘못 적으면,
 * 브라우저에서 F12 를 눌렀을 때 나오는 Console 칸에 [데이터 검사] 로 알려 줍니다.
 * 이때도 화면은 멈추지 않고, 대신할 그림이나 기본값으로 보여 줍니다.
 *
 * @returns {string[]} 찾은 문제 목록
 */
export function validateData() {
  const problems = [];
  const warn = (msg) => problems.push(msg);
  const checkChar = (id, where) => {
    if (id && !characters[id]) warn(`${where}: 캐릭터 '${id}' 가 characters.js 에 없습니다.`);
  };
  const checkBg = (id, where) => {
    if (id && !backgrounds[id]) warn(`${where}: 배경 '${id}' 가 backgrounds.js 에 없습니다.`);
  };
  const checkTarget = (target, where) => {
    const list = typeof target === 'string' ? [{ scene: target }] : Array.isArray(target) ? target : target ? [target] : [];
    list.forEach((r) => {
      const route = typeof r === 'string' ? { scene: r } : r;
      if (route.scene && !scenes[route.scene]) warn(`${where}: 장면 '${route.scene}' 이 story.js 에 없습니다.`);
      if (route.ending && route.ending !== 'auto' && !endings[route.ending]) warn(`${where}: 엔딩 '${route.ending}' 이 endings.js 에 없습니다.`);
    });
  };
  const checkLines = (lines = [], where) => {
    lines.forEach((line, i) => {
      const at = `${where} lines[${i}]`;
      checkChar(line.speaker, at);
      checkBg(line.background, at);
      [line.enter].flat().filter(Boolean).forEach((e) => checkChar(typeof e === 'string' ? e : e.id, at));
      [line.exit].flat().filter(Boolean).forEach((id) => checkChar(id, at));
      if (typeof line.theme === 'string' && !themes[line.theme]) warn(`${at}: 테마 '${line.theme}' 가 theme.js 에 없습니다.`);
      if (line.speaker && line.expression) {
        const st = characters[line.speaker]?.standing || {};
        if (!(line.expression in st)) warn(`${at}: '${line.speaker}' 에게 '${line.expression}' 표정이 없습니다.`);
      }
    });
  };

  if (!scenes[storyStart]) warn(`story.js: 시작 장면 '${storyStart}' 이 없습니다.`);

  Object.entries(scenes).forEach(([id, scene]) => {
    const where = `story.js > ${id}`;
    checkBg(scene.background, where);
    if (typeof scene.theme === 'string' && !themes[scene.theme]) warn(`${where}: 테마 '${scene.theme}' 가 theme.js 에 없습니다.`);
    (scene.characters || []).forEach((c) => checkChar(c.id, where));
    checkLines(scene.lines, where);
    checkTarget(scene.next, `${where}.next`);
    if (scene.ending && scene.ending !== 'auto' && !endings[scene.ending]) warn(`${where}: 엔딩 '${scene.ending}' 이 없습니다.`);
    (scene.choices || []).forEach((c, i) => {
      checkTarget(c.next, `${where}.choices[${i}]`);
      if (c.ending && c.ending !== 'auto' && !endings[c.ending]) warn(`${where}.choices[${i}]: 엔딩 '${c.ending}' 이 없습니다.`);
    });
    if (!scene.choices && !scene.next && !scene.ending) {
      warn(`${where}: choices / next / ending 이 없어 이 장면에서 스토리가 끝납니다.`);
    }
  });

  const usesAuto = JSON.stringify(Object.values(scenes), (k, v) => (typeof v === 'function' ? undefined : v)).includes('"auto"');
  if (usesAuto && !Object.values(endings).some((e) => typeof e.condition !== 'function')) {
    warn("endings.js: ending: 'auto' 를 쓰는데 condition 없는 엔딩이 없습니다. 조건이 하나도 안 맞으면 엔딩 없이 끝납니다.");
  }
  Object.entries(endings).forEach(([id, ending]) => {
    checkBg(ending.background, `endings.js > ${id}`);
    checkLines(ending.lines, `endings.js > ${id}`);
  });

  bottles.forEach((b, i) => {
    if (!bottleAuthors[b.author]) warn(`memories.js bottles[${i}]: 작성자 '${b.author}' 가 bottleAuthors 에 없습니다.`);
  });

  (relationship.pair || []).forEach((id) => checkChar(id, 'relationship.js pair'));
  Object.keys(relationship.pets || {}).forEach((id) => checkChar(id, 'relationship.js pets'));
  (relationship.meet || []).flat().forEach((l) => l && checkChar(l.speaker, 'relationship.js meet'));
  (relationship.windows || []).forEach((w) => {
    if (!['about', 'thoughts', 'episodes'].includes(w.id)) warn(`relationship.js windows: '${w.id}' 라는 창은 없습니다. ('about', 'thoughts', 'episodes' 중 하나)`);
  });

  if (problems.length) {
    console.groupCollapsed(`%c[데이터 검사] 확인할 항목 ${problems.length}개`, 'color:#5fe0cf');
    problems.forEach((p) => console.warn(p));
    console.groupEnd();
  }
  return problems;
}
